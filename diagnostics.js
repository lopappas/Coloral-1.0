import * as THREE from 'three';

const COLORS = ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'black', 'white', 'gray'];
const MODES = {
  baseline: { name: 'Recognition only', help: 'One reusable recognizer, as in the MDN test. No timer, audio setup or sound effects.' },
  timer: { name: 'Recording timer', help: 'Same recognition, plus Coloral’s 2.5-second limit. Audio-start events set the timer; a 750 ms fallback covers missing events.' },
  permission: { name: 'Microphone setup', help: 'Prepare the microphone once. This reproduces the iPhone Play-button setup: play-and-record audio session, getUserMedia, then release the microphone. No sound or timer.' },
  effects: { name: 'Sound effects', help: 'Prepare Coloral’s Web Audio sound effects. Try recordings before and after playing the score or death sound; wait until the sound has finished. No timer or extra microphone setup.' },
  interim: { name: 'Immediate interim color', help: 'Single-utterance recognition with interim results enabled. The preview changes on the first valid color, even before a final result. Let recognition end naturally so we can compare both timings; there is a 10-second safety limit. No extra microphone or sound setup.' }
};
const modeParam = new URLSearchParams(location.search).get('mode');
const mode = Object.hasOwn(MODES, modeParam) ? modeParam : 'baseline';
const interimMode = mode === 'interim';
// Match Coloral 1.54 exactly in the new test, including its two aliases.
const aliases = new Map([['grey', 'gray'], ['read', 'red']]);
function testColor(text) {
  const normalized = text.toLowerCase().replace(/[^a-z]+/g, ' ').trim();
  const color = aliases.get(normalized) ?? normalized;
  return COLORS.includes(color) ? color : null;
}
const $ = id => document.getElementById(id);
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const key = 'coloral-speech-diagnostics-v1';
let saved;
try { saved = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch {}
const report = saved && Array.isArray(saved.attempts) && Array.isArray(saved.setup) ?
  saved : { attempts: [], setup: [] };
let recognizer, attempt, audio, prepared = mode === 'baseline' || mode === 'timer' || interimMode;
let setupBusy = false;
let currentPage = Date.now();
let lastEffect = 'none';
let effectPlaying = false;
const entries = [];
const status = (message, state = '') => { $('status').textContent = message; $('status').dataset.state = state; };
const save = () => { try { sessionStorage.setItem(key, JSON.stringify(report)); } catch {} };
function renderCounts() {
  $('counts').replaceChildren(...Object.entries(MODES).map(([id, value]) => {
    const row = document.createElement('tr');
    const attempts = report.attempts.filter(a => a.mode === id);
    for (const str of [value.name, ...['color', 'other-word', 'no-result', 'error'].map(type => attempts.filter(a => a.outcome === type).length)]) {
      const cell = document.createElement('td'); cell.textContent = str; row.append(cell);
    }
    return row;
  }));
}
function log(name, data = undefined, a = attempt) {
  const ms = a ? Math.round(performance.now() - a.startedAt) : null;
  const event = { ms, event: name, ...(data === undefined ? {} : { data }) };
  if (a) a.events.push(event);
  else { report.setup.push({ mode, page: currentPage, ...event }); save(); }
  entries.push((ms === null ? '' : '+' + ms + ' ms  ') + name + (data === undefined ? '' : '  ' + JSON.stringify(data)));
  $('events').textContent = entries.slice(-100).join('\n');
  $('events').scrollTop = $('events').scrollHeight;
}
function updateButtons() {
  $('record').disabled = !Recognition || !prepared || setupBusy || effectPlaying || !!attempt?.stopping;
  $('record').textContent = attempt ? (attempt.stopping ? 'Finishing…' : 'Stop') : 'Record';
  $('record').dataset.active = String(!!attempt);
  $('prepare').disabled = prepared || setupBusy || !!attempt;
  $('score').disabled = $('death').disabled = !prepared || !!attempt || effectPlaying;
  $('clear').disabled = !!attempt || setupBusy;
}
function armInterimWatchdog(a, duration) {
  if (!interimMode || !a) return;
  clearTimeout(a.watchdog);
  a.watchdog = setTimeout(() => {
    if (attempt !== a) return;
    a.error ||= 'recognition timeout';
    log('safety watchdog expired');
    const stuck = recognizer;
    recognizer = undefined;
    finish();
    if (stuck) {
      for (const name of ['start', 'audiostart', 'soundstart', 'speechstart', 'soundend', 'speechend', 'result', 'nomatch', 'audioend', 'error', 'end']) stuck['on' + name] = null;
      try { stuck.abort(); } catch {}
    }
  }, duration);
}
function stopCapture(reason) {
  if (!attempt || attempt.stopping) return;
  attempt.stopping = true;
  clearTimeout(attempt.timer); clearTimeout(attempt.fallback);
  log('stop requested', reason);
  if (!attempt.audioEnded) {
    status('Processing…');
    try { recognizer.stop(); } catch (e) { log('stop exception', e.name); }
  }
  if (interimMode) armInterimWatchdog(attempt, 1500);
  updateButtons();
}
function markTimerStart(source) {
  if ((mode !== 'timer' && !interimMode) || !attempt || attempt.stopping || attempt.audioEnded) return;
  const a = attempt;
  if (a.timerSource && !(source === 'audiostart' && a.timerSource !== 'audiostart')) return;
  clearTimeout(a.fallback); clearTimeout(a.timer);
  a.timerSource = source;
  if (interimMode) {
    log('10s safety timer started', source);
    a.timer = setTimeout(() => { if (attempt === a) stopCapture('10-second safety limit'); }, 10000);
    armInterimWatchdog(a, 11500);
  } else {
    log('2.5s timer started', source);
    a.timer = setTimeout(() => { if (attempt === a) stopCapture('2.5-second limit'); }, 2500);
  }
}
function finish() {
  const a = attempt;
  if (!a) return;
  clearTimeout(a.timer); clearTimeout(a.fallback); clearTimeout(a.watchdog);
  const primary = interimMode ? testColor(a.transcript || '') :
    a.transcript?.toLowerCase().replace(/[^a-z]+/g, ' ').trim().replace(/^grey$/, 'gray') || '';
  const outcome = a.error ? 'error' : !a.transcript ? 'no-result' : COLORS.includes(primary) ? 'color' : 'other-word';
  const audioStart = a.events.find(e => e.event === 'audiostart')?.ms;
  const audioEnd = a.events.find(e => e.event === 'audioend')?.ms;
  const record = {
    mode, page: currentPage, number: report.attempts.length + 1, durationMs: Math.round(performance.now() - a.startedAt),
    audioCaptureMs: audioStart != null && audioEnd != null ? audioEnd - audioStart : null,
    outcome, transcript: a.transcript || '', error: a.error || null,
    ...(mode === 'effects' ? { lastEffect: a.lastEffect } : {}),
    ...(interimMode ? {
      firstInterim: a.firstInterim || null,
      firstInterimColor: a.firstInterimColor || null,
      firstUsableColor: a.firstUsableColor || null,
      finalResult: a.finalResult || null,
      interimLeadMs: a.firstInterimColor && a.finalResult ? a.finalResult.ms - a.firstInterimColor.ms : null,
      interimAgreesWithFinal: a.firstInterimColor && a.finalResult ? a.firstInterimColor.color === a.finalResult.color : null
    } : {}),
    events: a.events
  };
  report.attempts.push(record); save(); attempt = null; renderCounts(); updateButtons();
  if (interimMode) {
    const final = record.finalResult;
    $('final-timing').textContent = final ?
      'Final: “' + final.text + '”' + (final.color ? ' → ' + final.color : ' (not a color)') + ' at ' + final.ms + ' ms' :
      'No final transcript returned.';
    $('comparison').textContent = record.interimLeadMs === null ? 'No comparable interim/final pair.' :
      'Valid interim arrived ' + record.interimLeadMs + ' ms before final · ' + (record.interimAgreesWithFinal ? 'Same color' : 'Different result');
    if (!record.firstUsableColor) $('preview-timing').textContent = 'No valid color received.';
    status(a.error ? 'Error: ' + a.error : final ? 'Final: “' + final.text + '”' :
      'No final result — recognition ended', outcome === 'color' ? 'success' : 'error');
  } else {
    status(a.error ? 'Error: ' + a.error : a.transcript ?
      'Heard: “' + a.transcript + '”' + (outcome === 'other-word' ? ' — not a game color' : '') :
      'No result — recognition ended without returning text', outcome === 'color' ? 'success' : 'error');
  }
}
function initializeRecognition() {
  if (recognizer) return;
  recognizer = new Recognition();
  recognizer.lang = 'en-US';
  recognizer.continuous = false;
  recognizer.interimResults = interimMode;
  recognizer.maxAlternatives = 1;
  recognizer.onstart = () => {
    if (!attempt) return;
    log('start');
    if (!attempt.audioStarted && !attempt.stopping) status('Listening… (waiting for audio-start event)', 'listening');
    if ((mode === 'timer' || interimMode) && !attempt.timerSource && !attempt.stopping && !attempt.audioEnded) {
      const a = attempt;
      a.fallback = setTimeout(() => { if (attempt === a) markTimerStart('service-start fallback'); }, 750);
    }
  };
  recognizer.onaudiostart = () => {
    if (!attempt) return;
    attempt.audioStarted = true;
    log('audiostart');
    if (!attempt.stopping) status('Listening…', 'listening');
    markTimerStart('audiostart');
  };
  recognizer.onsoundstart = () => { if (attempt) { log('soundstart'); markTimerStart('soundstart'); } };
  recognizer.onspeechstart = () => {
    if (!attempt) return;
    log('speechstart'); markTimerStart('speechstart');
    if (!attempt.stopping) status('Listening… speech detected', 'listening');
  };
  recognizer.onsoundend = () => { if (attempt) log('soundend'); };
  recognizer.onspeechend = () => { if (attempt) { log('speechend'); stopCapture('speech ended'); } };
  recognizer.onresult = e => {
    if (!attempt) return;
    const results = Array.from(e.results, result => ({ final: result.isFinal, text: result[0]?.transcript ?? '', confidence: result[0]?.confidence ?? null }));
    log('result', results);
    if (interimMode) {
      // Only new/changed results are inspected; do not reprocess earlier
      // segments. Apply the first usable color exactly once in the preview.
      const ms = attempt.events.at(-1).ms;
      for (const result of results.slice(e.resultIndex ?? 0)) {
        const text = result.text.trim();
        if (!text) continue;
        const color = testColor(text);
        const info = { ms, text, color, confidence: result.confidence, final: result.final };
        if (result.final) {
          attempt.finalResult ||= info;
          attempt.transcript = attempt.finalResult.text;
        } else {
          attempt.firstInterim ||= info;
          if (color) attempt.firstInterimColor ||= info;
        }
        if (color && !attempt.firstUsableColor) {
          attempt.firstUsableColor = info;
          $('preview-color').style.backgroundColor = color;
          $('preview-timing').textContent = (result.final ? 'Final' : 'Interim') +
            ': “' + text + '” → ' + color + ' at ' + ms + ' ms';
          log('preview color applied', info);
        }
        status((result.final ? 'Final: “' : 'Interim: “') + text + '”', color ? 'success' : 'listening');
      }
    } else {
      const text = results[0]?.text.trim();
      if (text) { attempt.transcript = text; status('Heard: “' + text + '”', 'success'); }
    }
  };
  recognizer.onnomatch = () => { if (attempt) { log('nomatch'); status('Speech not recognized', 'error'); } };
  recognizer.onaudioend = () => {
    if (!attempt) return;
    attempt.audioEnded = true; clearTimeout(attempt.timer); clearTimeout(attempt.fallback);
    log('audioend');
    if (!attempt.transcript && !attempt.error) status('Processing…');
  };
  recognizer.onerror = e => {
    if (!attempt) return;
    attempt.error = e.error || 'unknown error';
    attempt.stopping = true; clearTimeout(attempt.timer); clearTimeout(attempt.fallback);
    log('error', { code: e.error, message: e.message });
    status('Error: ' + attempt.error, 'error');
    updateButtons();
  };
  recognizer.onend = () => { if (attempt) { log('end'); finish(); } };
}
$('record').addEventListener('click', () => {
  if (attempt) { stopCapture('manual stop'); return; }
  if (!prepared) return;
  entries.length = 0;
  attempt = { startedAt: performance.now(), events: [], lastEffect, transcript: '', error: null, timerSource: null };
  if (interimMode) {
    $('preview-color').style.backgroundColor = '';
    $('preview-timing').textContent = 'Waiting for first valid color…';
    $('final-timing').textContent = 'Waiting for final transcript…';
    $('comparison').textContent = '';
    armInterimWatchdog(attempt, 4500);
  }
  status('Starting microphone…'); updateButtons(); log('record pressed');
  try { initializeRecognition(); log('start called'); recognizer.start(); }
  catch (e) { attempt.error = e.name || 'start failed'; log('start exception', e.message); finish(); }
});
async function preparePermission() {
  if (navigator.audioSession) {
    try { navigator.audioSession.type = 'play-and-record'; log('audioSession configured', navigator.audioSession.type); }
    catch (e) { log('audioSession configuration failed', e.name); }
  } else log('audioSession unavailable');
  log('getUserMedia requested');
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach(track => track.stop());
  log('microphone permission granted; tracks stopped');
}
async function prepareEffects() {
  // Same Three.js Web Audio objects and existing WAV effects as Coloral.
  const listener = new THREE.AudioListener();
  const camera = new THREE.PerspectiveCamera();
  camera.add(listener);
  const score = new THREE.Audio(listener);
  const death = new THREE.Audio(listener);
  const loader = new THREE.AudioLoader();
  const resume = listener.context.resume();
  const buffers = Promise.all([
    loader.loadAsync(import.meta.env.BASE_URL + 'audio/23. OK_Button_Variation.wav'),
    loader.loadAsync(import.meta.env.BASE_URL + 'audio/Reject Sound.wav')
  ]);
  const [, loaded] = await Promise.all([resume, buffers]);
  score.setBuffer(loaded[0]); death.setBuffer(loaded[1]);
  audio = { listener, camera, score, death };
  for (const [name, effect] of Object.entries({ score, death })) {
    const originalEnd = effect.onEnded.bind(effect);
    effect.onEnded = () => {
      originalEnd();
      effectPlaying = false; log("effect ended", name); updateButtons();
    };
  }
  log('Coloral Web Audio effects prepared', { context: listener.context.state });
}
$('prepare').addEventListener('click', async () => {
  if (setupBusy || prepared) return;
  setupBusy = true; updateButtons(); $('setup-status').textContent = 'Preparing…';
  try {
    if (mode === 'permission') await preparePermission();
    else await prepareEffects();
    prepared = true; $('setup-status').textContent = 'Ready to record.';
  } catch (e) {
    log('setup failed', { name: e.name, message: e.message });
    $('setup-status').textContent = 'Setup failed: ' + (e.message || e.name);
  } finally { setupBusy = false; updateButtons(); }
});
function playEffect(name) {
  if (!audio || attempt || effectPlaying) return;
  const effect = audio[name];
  effectPlaying = true; lastEffect = name;
  updateButtons(); log('effect played', name);
  try {
    effect.play();
  } catch (e) { effectPlaying = false; log('effect failed', e.message); updateButtons(); }
}
$('score').addEventListener('click', () => playEffect('score'));
$('death').addEventListener('click', () => playEffect('death'));
$('reset').addEventListener('click', () => {
  if (attempt) {
    attempt.error ||= 'session reset before end';
    log('manual session reset');
    finish();
    try { recognizer.abort(); } catch {}
  }
  location.reload();
});
$('clear').addEventListener('click', () => {
  report.attempts = []; report.setup = []; save(); renderCounts();
  entries.length = 0; $('events').textContent = 'Report cleared.'; $('report').hidden = true; $('copy-status').textContent = '';
});
$('copy').addEventListener('click', async () => {
  const data = JSON.stringify({ diagnostic: 'Coloral speech diagnostics v1', userAgent: navigator.userAgent,
    modes: Object.fromEntries(Object.entries(MODES).map(([k,v])=>[k,v.name])), ...report,
    ...(attempt ? { currentAttempt: { mode, page: currentPage, transcript: attempt.transcript, error: attempt.error, events: attempt.events } } : {}) }, null, 2);
  try { await navigator.clipboard.writeText(data); $('copy-status').textContent = 'Report copied. Paste it into the chat.'; }
  catch { $('report').hidden = false; $('report').value = data; $('report').focus(); $('report').select(); $('copy-status').textContent = 'Select and copy the report below, then paste it into the chat.'; }
});
for (const link of document.querySelectorAll('[data-mode]')) {
  if (link.dataset.mode === mode) link.setAttribute('aria-current', 'page');
  link.addEventListener('click', e => {
    if (attempt || setupBusy || effectPlaying) { e.preventDefault(); $('setup-status').textContent = 'Finish the current test first, then switch modes.'; }
  });
}
$('mode-title').textContent = MODES[mode].name;
$('mode-help').textContent = MODES[mode].help;
$('interim-preview').hidden = !interimMode;
if (!prepared) {
  $('setup-controls').hidden = false;
  $('prepare').textContent = mode === 'permission' ? 'Prepare microphone' : 'Prepare sound effects';
  if (mode === 'effects') $('score').hidden = $('death').hidden = false;
}
if (!Recognition) status('Speech recognition is not available in this browser.', 'error');
renderCounts(); updateButtons();
