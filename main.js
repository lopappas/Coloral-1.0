import * as THREE from 'three'; //imports 3js
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'; //load fonts
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'; //load text geometry
import { CSS2DRenderer } from 'three/addons/renderers/CSS2DRenderer.js'; //CSS2D text import
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import $ from 'jquery';

//
////Initialization
//

//Scene setup
const scene = new THREE.Scene();
const gameView = document.getElementById("game_view");
const openingScreen = document.getElementById("opening_screen");
const playButton = document.getElementById("play_button");
const menuActions = document.getElementById("menu_actions");
const helpButton = document.getElementById("help_button");
const helpPanel = document.getElementById("help_panel");
const helpBack = document.getElementById("help_back");
const replayButton = document.getElementById("replay");
const mainMenuButton = document.getElementById("main_menu_button");
const finalScore = document.getElementById("final_score");
const deathNote = document.getElementById("death_note");
const versionLabel = document.getElementById("version_label");
const recordButton = document.getElementById("record_button");
const speechTranscript = document.getElementById("speech_transcript");
const runHint = document.getElementById("run_hint");
const movementHint = document.getElementById("movement_hint");
const moveLeftHint = document.getElementById("move_left_hint");
const moveRightHint = document.getElementById("move_right_hint");
const cameraTool = document.getElementById("camera_tool");
const cameraReadout = document.getElementById("camera_readout");
const cameraAdjustments = document.getElementById("camera_adjustments");
const cameraFovSlider = document.getElementById("camera_fov_slider");
const cameraFovValue = document.getElementById("camera_fov_value");
let cameraToolActive = false;
let cameraCustomized = false;
const game_over = document.getElementById("game_over");
const current_score = document.getElementById("current_score");
const console_text = document.getElementById("console_text");
const music_icon = document.getElementById("music_icon");
const autoplayer = document.getElementById("autoplayer");
const touchLayout = window.matchMedia("(any-pointer: coarse), (max-width: 760px)");

// Brief, non-interactive guidance at the beginning of each run.
let runHintTimer = null;
let firstWallHintShown = false;
function hideRunHint() {
  clearTimeout(runHintTimer);
  runHintTimer = null;
  runHint.hidden = true;
  runHint.textContent = "";
  movementHint.hidden = true;
}
function showMovementHint() {
  hideRunHint();
  moveLeftHint.textContent = touchLayout.matches ? "Tap to move" : "A / ← to move";
  moveRightHint.textContent = touchLayout.matches ? "Tap to move" : "D / → to move";
  movementHint.hidden = false;
  runHintTimer = setTimeout(hideRunHint, 3000);
}
function showRunHint(message) {
  hideRunHint();
  runHint.textContent = message;
  runHint.hidden = false;
  runHintTimer = setTimeout(hideRunHint, 3000);
}

let spoken_color = "-999";


let frames = 0, prevTime = performance.now();

//Speech recognition colors list
const colors = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "black",
  "white",
  "gray"
  // …
];

// Use an existing game color and a high-contrast black or white Play button.
const openingColor = getRandomElem(colors);
const lightOpeningColors = ["red", "orange", "yellow", "pink", "white", "gray"];
openingScreen.style.backgroundColor = openingColor;
playButton.style.backgroundColor = lightOpeningColors.includes(openingColor) ? "black" : "white";
playButton.style.color = lightOpeningColors.includes(openingColor) ? "white" : "black";
versionLabel.style.color = playButton.style.backgroundColor;
helpButton.style.backgroundColor = playButton.style.backgroundColor;
helpButton.style.color = playButton.style.color;

function setHelpVisible(visible) {
  helpPanel.hidden = !visible;
  menuActions.inert = visible;
  helpButton.setAttribute("aria-expanded", String(visible));
  if (visible) helpBack.focus();
  else helpButton.focus();
}
helpButton.addEventListener("click", () => setHelpVisible(true));
helpBack.addEventListener("click", () => setHelpVisible(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !helpPanel.hidden) setHelpVisible(false);
});

//Create all wall materials
let wall_material_list = [];
for (let i = 0; i< colors.length; i++) {
  wall_material_list.push(new THREE.MeshBasicMaterial( { color: colors[i], name: colors[i] } ) );
}

const color_materials = new Map([
  ['red', wall_material_list[0]],
  ['orange', wall_material_list[1]],
  ['yellow', wall_material_list[2]],
  ['green', wall_material_list[3]],
  ['blue', wall_material_list[4]],
  ['purple', wall_material_list[5]],
  ['pink', wall_material_list[6]],
  ['black', wall_material_list[7]],
  ['white', wall_material_list[8]],
  ['gray', wall_material_list[9]]
]);



//wallTypeArray = ["LLL_Wall","LL_Wall","L_Wall","Wall","R_Wall","RR_Wall","RRR_Wall"];
const wallMap = new Map([
  ['LLL_Wall', -6],
  ['LL_Wall', -4],
  ['L_Wall', -2],
  ['Wall', 0],
  ['R_Wall', 2],
  ['RR_Wall', 4],
  ['RRR_Wall', 6]
]);



const gltf_loader = new GLTFLoader(); //3D mesh loader

//Create all models
//var models;
const model_urls = Array.from(wallMap.keys());
const total_models = model_urls.length;
const all_walls = [];
let the_wall_model;

for (let i = 0; i<total_models; i++) {

  gltf_loader.load( 'objs/' + model_urls[i] + '.glb', function ( gltf ) {
      the_wall_model = gltf.scene.children[0]; 
      the_wall_model.position.set(0,1,-10);
      //randomWallColor (wall_model);
      //scene.add( the_wall_model);
      all_walls.push(the_wall_model);
    }
    , undefined, function ( error ) {
      console.log("fail!");
      console.error( error );
      console.log('objs/' + model_urls[i] + '.glb');

    } );

}

console.log("all walls array:");
console.log(all_walls);




////Create wall class

// class Wall {
//   constructor(name, safe, color) {

//     const selectWall = getRandomMapElement(wallMap);
//     const [key, value] = selectWall;
//     wall_type = `${key}`;
//     wall_safe = `${value}`;



//     this.name = wall_type;
//     this.safe = wall_safe;
//     this.color = wall_mat;
//   }

//   bark() {
//     console.log("Woof!");
//   }
// }




////Background: png
const texture_loader = new THREE.TextureLoader();
let background_texture = texture_loader.load( 'textures/pixel sky.jpg' );
background_texture.colorSpace = THREE.SRGBColorSpace;
scene.background = background_texture;



//Camera setups
const camera = new THREE.PerspectiveCamera( 40, window.innerWidth / window.innerHeight, .01, 1000 );
camera.position.x = 0;
camera.position.y = 6.6;
camera.position.z = 23;
camera.rotation.x = -16;
camera.rotation.x = 0;
camera.rotation.x = 0;



//Render setup
const renderer = new THREE.WebGLRenderer();
gameView.appendChild(renderer.domElement);



//Orbit controls
const controls = new OrbitControls( camera, renderer.domElement );
controls.update();

// Portrait baseline calibrated from the iPhone 15 Pro Max play-area
// screenshot (709 x 1216) and its previous projection in the camera tool.
const PORTRAIT_REFERENCE_ASPECT = 709 / 1216;
const PORTRAIT_REFERENCE_FOV = 76;
// The tuned iPhone view retained the existing vertical projection offset.
const PORTRAIT_REFERENCE_PLAYER_Y = 0.8061111333259299;

function framePortraitCamera(width, height) {
  const pitch = THREE.MathUtils.degToRad(-15.4);
  camera.position.set(0, 9, 24.5);
  camera.rotation.set(pitch, 0, 0);
  controls.target.set(0, 0, 24.5 - 9 / Math.tan(-pitch));

  // Preserve the iPhone's horizontal framing on other portrait screens,
  // fitting the outer lanes without changing the calibrated camera pose.
  const referenceHalfFov = THREE.MathUtils.degToRad(PORTRAIT_REFERENCE_FOV / 2);
  camera.fov = THREE.MathUtils.radToDeg(
    2 * Math.atan(Math.tan(referenceHalfFov) * PORTRAIT_REFERENCE_ASPECT / camera.aspect)
  );
  camera.zoom = 1;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);

  // Keep the cube at the iPhone baseline's vertical screen position.
  const playerY = (1 - new THREE.Vector3(0, 0.5, 10).project(camera).y) / 2;
  const offsetY = -(PORTRAIT_REFERENCE_PLAYER_Y - playerY) * height;
  camera.setViewOffset(width, height, 0, offsetY, width, height);

  // Keep the original far end at z=-15; extend only the foreground to +23.
  SM_grass_plane.scale.y = 38 / 30;
  SM_grass_plane.position.z = 4;
}

let portraitFramingActive = false;
function resizeGame() {
  const width = Math.max(1, gameView.clientWidth);
  const height = Math.max(1, gameView.clientHeight);
  camera.aspect = width / height;
  if (cameraCustomized) {
    // Preserve the edited pose and the proportional projection offset on resize.
    controls.enabled = false;
    const view = camera.view;
    if (view?.enabled) {
      camera.setViewOffset(width, height, view.offsetX * width / view.fullWidth,
        view.offsetY * height / view.fullHeight, width, height);
    }
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    return;
  }
  controls.enabled = !touchLayout.matches;
  camera.clearViewOffset();

  if (touchLayout.matches && camera.aspect < 1) {
    framePortraitCamera(width, height);
    portraitFramingActive = true;
  } else {
    if (portraitFramingActive) {
      camera.position.set(0, 6.6, 23);
      controls.target.set(0, 0, 0);
      controls.update();
      SM_grass_plane.scale.y = 1;
      SM_grass_plane.position.z = 0;
      portraitFramingActive = false;
    }
    camera.fov = 40;
    const referenceAspect = touchLayout.matches ? 16 / 9 : 4 / 3;
    camera.zoom = Math.min(1, camera.aspect / referenceAspect);
  }
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

//
////Creating 3D objects
//

//Create player plane
const G_grass_plane = new THREE.PlaneGeometry( 16, 30 );
const M_grass_plane = new THREE.MeshBasicMaterial( {color: "#B6FE80", side: THREE.DoubleSide} );
const SM_grass_plane = new THREE.Mesh( G_grass_plane, M_grass_plane );
SM_grass_plane.rotation.x = -1.5708;
scene.add( SM_grass_plane );
resizeGame();
window.addEventListener("resize", resizeGame);
touchLayout.addEventListener("change", resizeGame);
if (window.ResizeObserver) new ResizeObserver(resizeGame).observe(gameView);



//Create player
//let objColor = "pink"
const g_player = new THREE.BoxGeometry( 1, 1, 1 );
let m_red = color_materials.get("red");//new THREE.MeshBasicMaterial( { color: "red", name: "red" } );
m_red.name = "red";
//console.log("m_red");
//console.log(color_materials["red"]);
let sm_player =  new THREE.Mesh( g_player, m_red );
sm_player.position.set(0,.5,10);
scene.add( sm_player );







//helper function
function getRandomElem(arr) {
  
  if (arr.length === 0) {
    return undefined;
  }
  
  const randomIndex = Math.floor(Math.random() * arr.length);
  return arr[randomIndex];
  
}





function getRandomMapElement(map) {
  if (!map || map.size === 0) {
    return undefined; // Return undefined if the map is empty or invalid
  }

  const randomIndex = Math.floor(Math.random() * map.size);
  let currentIndex = 0;

  for (const entry of map) {
    if (currentIndex === randomIndex) {
      return entry; // Return the key-value pair as an array [key, value]
    }
    currentIndex++;
  }
}




////Create Wall
let wallArray = []; //use this for scene removal
//let wall_to_add = "";

function spawnWall() {


  let wall_model;
  wall_model = getRandomElem(all_walls).clone();
  wall_model.position.set(0,1,-10);
  wall_model.material = getRandomElem(wall_material_list);
  scene.add( wall_model);
  wallArray.push(wall_model);
  console.log("Spawned wall: " + wall_model.name + " | Wall color: " + wall_model.material.name);


}


function wallCollision(wall) {
  let safe_position;

  if (wall.name == "LLL_Wall") {
    safe_position = -6;
  }
  else if (wall.name == "LL_Wall") {
    safe_position = -4;
  }
  else if (wall.name == "L_Wall") {
    safe_position = -2;
  }
  else if (wall.name == "Wall") {
    safe_position = 0;
  }
  else if (wall.name == "R_Wall") {
    safe_position = 2;
  }
  else if (wall.name == "RR_Wall") {
    safe_position = 4;
  } else if (wall.name == "RRR_Wall") {
    safe_position = 6;
  }

  return safe_position;

}




//
////Animation controls
//
// loop that runs every frame to render scene and camera
let gameStarted = false;
let gameOver = false;
const clock = new THREE.Clock();
let time = 0; //in game time
let delta = 0;
let off = false;
// Wall difficulty uses world units per in-game second and actual spawn count.
const FIRST_WALL_DELAY = 3;
const INITIAL_SPAWN_INTERVAL = 10;
const SPAWN_INTERVAL_STEP = 0.1;
const SLOW_SPAWN_INTERVAL_THRESHOLD = 6;
const SLOW_SPAWN_INTERVAL_STEP = 0.06;
const MIN_SPAWN_INTERVAL = 5;
const INITIAL_WALL_SPEED = 2;
const WALL_SPEED_STEP = 0.01;
const MAX_WALL_SPEED = 4;
const FAST_SPAWN_INTERVAL_STEPS = Math.round((INITIAL_SPAWN_INTERVAL - SLOW_SPAWN_INTERVAL_THRESHOLD) / SPAWN_INTERVAL_STEP);
let wall_timer = FIRST_WALL_DELAY;
let total_walls = 0;
let score = 0;
let wall_speed = INITIAL_WALL_SPEED;
let current_safe_position;
let position_decision = true;




// The first wall starts at exactly the initial speed. Each subsequent
// spawn increases the shared movement speed and shortens the next interval.
function spawnNextWall(scheduledTime) {
  spawnWall();
  total_walls++;
  wall_speed = Math.min(MAX_WALL_SPEED, INITIAL_WALL_SPEED + (total_walls - 1) * WALL_SPEED_STEP);
  const intervalSteps = total_walls - 1;
  // Decrease by 0.1s until 6s, then by 0.06s until the 5s minimum.
  // Compute from the spawn count to avoid accumulating floating-point drift.
  const nextInterval = Math.max(MIN_SPAWN_INTERVAL,
    INITIAL_SPAWN_INTERVAL - Math.min(intervalSteps, FAST_SPAWN_INTERVAL_STEPS) * SPAWN_INTERVAL_STEP
    - Math.max(0, intervalSteps - FAST_SPAWN_INTERVAL_STEPS) * SLOW_SPAWN_INTERVAL_STEP);
  wall_timer = scheduledTime + nextInterval;
  position_decision = true;
}

function resetWallDifficulty() {
  wall_timer = FIRST_WALL_DELAY;
  wall_speed = INITIAL_WALL_SPEED;
  total_walls = 0;
  current_safe_position = undefined;
  position_decision = true;
}

// Cap only rendering. Keep simulation and collision checks on each browser
// animation callback, using the existing elapsed-time clock.
const RENDER_INTERVAL_MS = 1000 / 60;
const RENDER_TIMING_TOLERANCE_MS = 0.5;
let nextRenderAt = null;

function renderIfDue(timestamp) {
  // Resynchronize after a slow frame or pause; never render a burst to catch up.
  if (nextRenderAt === null || timestamp - nextRenderAt >= RENDER_INTERVAL_MS) {
    nextRenderAt = timestamp;
  }
  if (timestamp + RENDER_TIMING_TOLERANCE_MS < nextRenderAt) return;
  renderer.render(scene, camera);
  // Preserve the fractional timing remainder on 90/120/144 Hz displays.
  nextRenderAt += RENDER_INTERVAL_MS;
}

//Animate function
function animate(timestamp) {

  if (!gameStarted) {
    nextRenderAt = null;
    return;
  }

  if (gameOver == false) {
  // FPS
  
  // frames ++;
  // const timeFPS = performance.now();

  //   if ( timeFPS >= prevTime + 1000 ) {
    
  //     console.log("fps:");
  //     console.log( Math.round( ( frames * 1000 ) / ( timeFPS - prevTime ) ) );
      
  //     frames = 0;
  //     prevTime = timeFPS;
      
  //   }



  //Track time
  delta = Math.min(clock.getDelta(), 0.1);
  if (all_walls.length > 0) time += delta;
  

  //Create wall at specific time
  if (time >= wall_timer && all_walls.length > 0) {
    spawnNextWall(wall_timer);
    if (total_walls === 1 && !cameraToolActive && !firstWallHintShown) {
      firstWallHintShown = true;
      const color = wallArray[wallArray.length - 1].material.name;
      showRunHint('Tap red button, then say: "' + color[0].toUpperCase() + color.slice(1) + '"');
    }
  }


  //if there is a wall spawned...
  if (wallArray.length > 0) {

     //current_safe_position = wallCollision(wallArray[0]);
    // console.log(current_safe_position);
    if (position_decision == true) {
      current_safe_position = wallCollision(wallArray[0]);
      console.log(current_safe_position);
      position_decision = false;
    }

    //move all walls this rate
    for (let i = 0; i < wallArray.length; i++) {
      wallArray[i].position.z += wall_speed * delta;
    }

    if (!cameraToolActive && wallArray[0].position.z > 10 && wallArray[0].position.z < 11.5) {

      //safe_position = wallCollision(wallArray[0]);
      if (sm_player.position.x != wallCollision(wallArray[0]) || sm_player.material.name != wallArray[0].material.name){
        showGameOverScreen(wallArray[0].material.name);

        // const loader = new THREE.TextureLoader();
        // const texture = loader.load( 'public/textures/mosaic.png' );
        // texture.colorSpace = THREE.SRGBColorSpace;
        // cube.material = new THREE.MeshBasicMaterial({
        //   map: texture
        // });
      }

    }


    if (wallArray[0].position.z > 12) {
      
      console.log("Wall array length is: ")
      console.log(wallArray.length);
      scene.remove(wallArray[0]);
      wallArray.shift();  
      if (!cameraToolActive) {
        score++;
        if (playing_audio) playGameEffect(score_sfx);
      } 
      current_score.innerHTML = score;


      // console.log("Wall array length is: ")
      // console.log(wallArray.length);
    }

  
  }


  }

  //Dev mode printouts
  //console_text.innerHTML = sm_player.position.x;
  //console_text.innerHTML += " " + time;
  //console_text.innerHTML += " " + current_safe_position;
  current_score.innerHTML = score;


  renderIfDue(timestamp);

}
renderer.setAnimationLoop( animate );






function showGameOverScreen(wallColor) {
  hideRunHint();
  gameOver = true;
  gameView.inert = true;
  stopRecording();
  clearRecordHold();
  if (playing_audio) playGameEffect(death_sfx);

  game_over.style.backgroundColor = wallColor;
  finalScore.textContent = "Final score: " + score;
  deathNote.hidden = spoken_color === "-999";
  deathNote.textContent = deathNote.hidden ? "" : spoken_color;
  game_over.hidden = false;
  $("#game_over").stop(true, true).fadeIn("slow");
}

function resetRun() {
  hideRunHint();
  stopRecording();
  clearRecordHold();
  activeTap = null;
  suppressRecordClick = false;
  for (const wall of wallArray) scene.remove(wall);
  wallArray.length = 0;
  time = 0;
  delta = 0;
  resetWallDifficulty();
  score = 0;
  current_score.textContent = "0";
  spoken_color = "-999";
  showSpeechFeedback("", "");
  sm_player.position.set(0, 0.5, 10);
  sm_player.material = color_materials.get("red");
  recordButton.style.setProperty("--ring-color", "red");
  gameOver = false;
}

function hideGameOver() {
  $("#game_over").stop(true, true).hide();
  game_over.hidden = true;
}

replayButton.addEventListener("click", () => {
  if (!gameOver) return;
  resetRun();
  hideGameOver();
  // Restart in the current page; permission and audio are already set up.
  startGame();
});

mainMenuButton.addEventListener("click", () => {
  if (!gameOver) return;
  gameStarted = false;
  resetRun();
  hideGameOver();
  openingPending = false;
  openingScreen.hidden = false;
  speechTranscript.hidden = true;
  gameView.inert = true;
  playButton.disabled = false;
  clock.stop();
  if (sound?.isPlaying) sound.pause();
  playButton.focus();
});







// Shared inputs: keyboard, voice, and tap controls all update the same player.
function movePlayer(direction) {
  if (!gameStarted || gameOver || cameraToolActive) return;
  sm_player.position.x = Math.max(-6, Math.min(6, sm_player.position.x + direction));
}

function selectColor(color) {
  if (!gameStarted || gameOver || !color_materials.has(color)) return false;
  sm_player.material = color_materials.get(color);
  recordButton.style.setProperty("--ring-color", color);
  return true;
}

// The entire canvas is the tap surface. A swipe or UI button press is not a tap.
let activeTap = null;
gameView.addEventListener("pointerdown", (event) => {
  if (!gameStarted || gameOver || cameraToolActive || !event.isPrimary || event.button !== 0 ||
      event.target.closest("button, #camera_tool") ||
      (event.pointerType === "mouse" && !touchLayout.matches)) return;
  activeTap = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
gameView.addEventListener("pointercancel", () => { activeTap = null; });
gameView.addEventListener("pointerup", (event) => {
  if (!activeTap || activeTap.id !== event.pointerId) return;
  const tap = activeTap;
  activeTap = null;
  if (Math.hypot(event.clientX - tap.x, event.clientY - tap.y) > 12) return;
  const bounds = renderer.domElement.getBoundingClientRect();
  const direction = event.clientX < bounds.left + bounds.width / 2 ? -1 : 1;
  movePlayer(direction);
});

document.addEventListener("keyup", (event) => {
  const key = event.key.toLowerCase();
  if (key === "a" || key === "arrowleft") movePlayer(-1);
  else if (key === "d" || key === "arrowright") movePlayer(1);
});

// One microphone session per tap. Leave Safari's recognizer idle between taps.
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
// MDN-style recognition: reuse one recognizer without grammar or phrase biasing.

//uses color list
const grammar = `#JSGF V1.0; grammar colors; public <color> = ${colors.join(
  " | ",
)};`;
console.log("grammar (disabled for MDN-style recognition)");
console.log(grammar);

//Generate color text as a helper
let colorHTML = "";
colors.forEach((color, i) => {
  console.log(color, i);
  if (i != (colors.length) -1){
    colorHTML += `<span style="font-size: 1em;"> ${colors[i]}, </span>`;
  } else {
    colorHTML += `<span style="font-size: 1em;"> ${colors[i]} </span>`;
  }
  
  console.log(colorHTML);
});
console_text.innerHTML = "Colors:" + colorHTML;

const isAppleTouch = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const SPEECH_START_TIMEOUT = 4500;
// On every device allow recognition to finish naturally, as in the
// successful interim diagnostic test. Only stop a stuck recording after 10s.
const SPEECH_LISTEN_TIMEOUT = 10000;
const SPEECH_AUDIO_START_FALLBACK_MS = 750;
let activeSpeech = null;
let openingPending = false;
let sharedSpeechRecognition = null;
let speechFeedbackTimer = null;

function setRecordingIndicator(active) {
  recordButton.style.setProperty("--ring-color", sm_player.material.name);
  recordButton.classList.toggle("listening", active);
  recordButton.classList.toggle("natural-listening", active);
  recordButton.setAttribute("aria-pressed", String(active));
}

function setRecordingStarting(active) {
  recordButton.classList.toggle("starting", active);
  recordButton.setAttribute("aria-busy", String(active));
}

function openingFailed(message) {
  openingPending = false;
  playButton.disabled = false;
  window.alert(message);
}

function startGame() {
  gameStarted = true;
  openingPending = false;
  openingScreen.hidden = true;
  gameView.inert = false;
  if (!speechTranscript.hidden) showSpeechFeedback("Ready to record", "");
  playButton.blur();
  firstWallHintShown = false;
  showMovementHint();
  clock.start();
  startGameMusic();
}

// Match only explicitly listed aliases after normalizing the full transcript.
// Preserve the original transcript for feedback, the death message and logs.
const colorAliases = new Map([
  ["grey", "gray"],
  ["read", "red"],
  ["wait", "white"],
  ["why", "white"]
]);

function recognizedColor(result) {
  // Like the MDN demo, use the primary transcript.
  const normalized = result[0].transcript.toLowerCase()
    .replace(/[^a-z]+/g, " ").trim();
  const color = colorAliases.get(normalized) ?? normalized;
  return color_materials.has(color) ? color : null;
}

// The feedback animation is presentation-only; color commands still apply immediately.
function showSpeechFeedback(message, state) {
  clearTimeout(speechFeedbackTimer);
  speechFeedbackTimer = null;
  speechTranscript.textContent = message;
  speechTranscript.dataset.state = state;
}

function speechFailureMessage(error) {
  const messages = {
    "no-speech": "No speech detected — browser reported no-speech.",
    "aborted": "Recording cancelled.",
    "audio-capture": "Microphone audio could not be captured.",
    "not-allowed": "Microphone access denied or blocked.",
    "service-not-allowed": "Speech recognition service is not allowed.",
    "network": "Speech recognition network error.",
    "language-not-supported": "Recognition does not support English (US).",
    "bad-grammar": "Speech grammar was rejected.",
    "phrases-not-supported": "Speech recognition service rejected contextual phrases."
  };
  return messages[error] || ("Speech recognition error: " + error);
}

function showSpeechOutcome(session, abort) {
  if (session.feedback) return; // A captured result is already being displayed.
  const message = session.failure ||
    (session.noSpeech ? "No speech detected — browser reported no-speech." :
      session.speechDetected || session.undetermined ? "Indeterminate — speech could not be recognized." :
      session.audioStartedAt === null && session.captureEvidenceAt === null ?
        "No result — microphone capture was not confirmed." :
        "No result — recognition ended without returning text.");
  showSpeechFeedback(message, "error");
}

// Accept the first valid color immediately; later results can refine the
// transcript, but never issue another color change for this recording.
function applySpeechColor(session, color) {
  if (session.appliedColor || !color || !gameStarted || gameOver) return;
  if (selectColor(color)) {
    session.appliedColor = color;
    session.colorAppliedAt = performance.now();
    console.log("Player color: " + color);
  }
}

function reportFinalSpeech(session, color, confidence, isFinal) {
  const heard = (isFinal ? 'Heard: "' : 'Interim only: "') + session.commandTranscript + '"';
  let message = heard;
  if (session.appliedColor) {
    message += " · Color: " + session.appliedColor;
    if (color !== session.appliedColor) message += " · Transcript differs from applied color";
  } else {
    message += " · Not a supported color";
  }
  if (!color) console.log("Unknown word: " + session.transcript);
  if (!isFinal) message += " · No final transcript";
  if (Number.isFinite(confidence) && confidence > 0 && confidence <= 1) {
    message += " · Transcript confidence: " + Math.round(confidence * 100) + "%";
  }
  session.feedback = { message, state: session.appliedColor ? "success" : "error" };
}

// Log one recognition outcome for each recording, independently of color selection.
function logVoiceCommand(session, abort) {
  const outcome = session.commandTranscript ||
    (session.noSpeech && !session.speechDetected && !session.undetermined
      ? "no words said" : "Indeterminate");
  console.log("Voice command: " + outcome);
}

// Browser event timestamps are relative to the actual Record gesture.
// A capture duration is exact only when both audio events are available.
function logSpeechTiming(session) {
  const relative = timestamp => timestamp === null ? null : Math.round(timestamp - session.requestedAt);
  const measured = session.audioStartedAt !== null && session.audioEndedAt !== null;
  const estimatedStart = session.audioStartedAt ?? session.readyAt;
  const estimatedEnd = session.audioEndedAt ?? session.stopRequestedAt ?? session.finishedAt;
  console.log("Speech timing (ms):", {
    recognitionStartCallMs: relative(session.startCalledAt),
    serviceStartMs: relative(session.serviceStartedAt),
    microphoneStartupMs: relative(session.audioStartedAt),
    microphoneStartupEstimateMs: session.audioStartedAt === null ? relative(session.readyAt) : null,
    readySource: session.readySource,
    captureDurationMs: measured ? Math.max(0, Math.round(session.audioEndedAt - session.audioStartedAt)) : null,
    captureDurationEstimateMs: !measured && estimatedStart !== null ?
      Math.max(0, Math.round(estimatedEnd - estimatedStart)) : null,
    speechDetectedMs: relative(session.speechStartedAt),
    resultMs: relative(session.resultAt),
    colorAppliedMs: relative(session.colorAppliedAt),
    finalResultMs: relative(session.finalResultAt),
    appliedColor: session.appliedColor,
    audioEndMs: relative(session.audioEndedAt),
    stopRequestedMs: relative(session.stopRequestedAt),
    sessionEndMs: relative(session.finishedAt),
    browserError: session.browserError,
    outcome: session.commandTranscript || session.failure || (session.noSpeech ? "no-speech" : "no result")
  });
}

function finishSpeech(session, { abort = false } = {}) {
  if (activeSpeech !== session) return;
  activeSpeech = null;
  session.finishedAt = performance.now();
  clearTimeout(session.watchdog);
  clearTimeout(session.listenTimer);
  clearTimeout(session.audioStartFallback);
  setRecordingStarting(false);
  setRecordingIndicator(false);
  if (session.mode === "record") {
    setMusicDucked(false);
    // If the engine ended without a final transcript, retain the provisional
    // word and any color already applied. Log an unknown word only once.
    if (!session.feedback && session.commandTranscript) {
      reportFinalSpeech(session, session.latestColor, null, false);
      showSpeechFeedback(session.feedback.message, session.feedback.state);
    }
    logVoiceCommand(session, abort);
    logSpeechTiming(session);
    showSpeechOutcome(session, abort);
  }
  if (abort && session.recognition) {
    // Recover from forced cancellation or a broken session without letting
    // late events from it interfere with the next recording.
    if (sharedSpeechRecognition === session.recognition) sharedSpeechRecognition = null;
    try { session.recognition.abort(); } catch (error) {
      console.log("Could not stop speech recognition:", error);
    }
  }
  if (session.mode === "permission" && openingPending) {
    openingFailed("Microphone access did not start. Check permissions and tap Play to retry.");
  }
}

function armSpeechWatchdog(session, duration) {
  clearTimeout(session.watchdog);
  session.watchdog = setTimeout(() => {
    if (activeSpeech === session) {
      session.failure ||= session.ready || session.captureEvidenceAt !== null ? "Recognition timed out while processing." : "Microphone did not start in time.";
      finishSpeech(session, { abort: true });
    }
  }, duration);
}

// Stop gracefully so final recognition results, including an early manual
// stop, can still be processed. The watchdog handles missing browser events.
function endSpeechCapture(session) {
  if (activeSpeech !== session || session.stopping || session.audioEndedAt !== null) return;
  session.stopping = true;
  session.stopRequestedAt = performance.now();
  clearTimeout(session.audioStartFallback);
  clearTimeout(session.listenTimer);
  clearTimeout(session.watchdog);
  setRecordingStarting(false);
  setRecordingIndicator(false);
  if (!session.recognition || (!session.ready && session.captureEvidenceAt === null)) {
    session.failure = "Recording ended before the microphone was ready.";
    finishSpeech(session, { abort: true });
    return;
  }
  if (!session.feedback && session.mode === "record") showSpeechFeedback("Processing speech…", "processing");
  try {
    armSpeechWatchdog(session, 1500);
    session.recognition.stop();
  } catch (error) {
    session.failure = "Could not finish recording" + (error?.name ? " (" + error.name + ")" : "") + ".";
    finishSpeech(session, { abort: true });
  }
}

function beginSpeech(session) {
  if (activeSpeech !== session || gameOver) return;
  try {
    // Reuse a single-utterance recognizer, as in the successful interim test.
    if (!sharedSpeechRecognition) {
      sharedSpeechRecognition = new SpeechRecognition();
      sharedSpeechRecognition.continuous = false;
      sharedSpeechRecognition.lang = "en-US";
      sharedSpeechRecognition.maxAlternatives = 1;
    }
    const speech = sharedSpeechRecognition;
    speech.interimResults = session.mode === "record";
    session.recognition = speech;

    const current = () => activeSpeech === session;
    const markReady = (source) => {
      if (!current() || session.mode !== "record" || session.stopping || session.audioEndedAt !== null) return;
      const now = performance.now();
      if (source !== "service-start fallback") session.captureEvidenceAt ??= now;
      // If the true audio-start event arrives after a fallback, grant the full
      // recording window from that event, rather than from the estimate.
      const confirmedUpgrade = session.ready && source === "audiostart" && session.readySource !== "audiostart";
      if (session.ready && !confirmedUpgrade) {
        if (session.readySource === "service-start fallback" && source !== "service-start fallback") {
          session.readySource = source + " (after estimated start)";
          if (!session.feedback && !session.speechEnded) showSpeechFeedback("Listening…", "listening");
        }
        return;
      }
      session.ready = true;
      session.readyAt = now;
      session.readySource = source;
      clearTimeout(session.audioStartFallback);
      clearTimeout(session.watchdog);
      clearTimeout(session.listenTimer);
      setRecordingStarting(false);
      if (confirmedUpgrade) {
        // Restart the rings with the confirmed audio start.
        setRecordingIndicator(false);
        void recordButton.offsetWidth;
      }
      setRecordingIndicator(true);
      if (!session.feedback && !session.speechEnded) {
        showSpeechFeedback(source === "service-start fallback" ?
          "Listening… (audio start unconfirmed)" : "Listening…", "listening");
      }
      session.listenTimer = setTimeout(() => endSpeechCapture(session), SPEECH_LISTEN_TIMEOUT);
    };

    speech.onstart = () => {
      if (!current() || session.failure) return;
      if (session.mode === "permission") {
        startGame();
        // Non-iOS uses the existing permission check; stop before gameplay
        // starts recording. iOS requests permission separately on Play.
        armSpeechWatchdog(session, 1500);
        speech.abort();
      } else {
        session.serviceStartedAt ??= performance.now();
        // Prefer actual audio capture; only use service start as an estimate
        // for browsers that never dispatch audiostart or other capture events.
        if (!session.ready && session.audioEndedAt === null && !session.stopping) {
          if (!session.feedback && !session.speechEnded) showSpeechFeedback("Starting microphone… waiting for audio", "starting");
          clearTimeout(session.audioStartFallback);
          session.audioStartFallback = setTimeout(
            () => markReady("service-start fallback"), SPEECH_AUDIO_START_FALLBACK_MS
          );
        }
      }
    };
    speech.onaudiostart = () => {
      if (!current() || session.mode !== "record") return;
      session.audioStartedAt ??= performance.now();
      markReady("audiostart");
    };
    speech.onsoundstart = () => {
      if (current() && session.mode === "record") markReady("soundstart");
    };
    speech.onspeechstart = () => {
      if (current() && session.mode === "record") {
        session.speechStartedAt ??= performance.now();
        session.speechDetected = true;
        markReady("speechstart");
        if (!session.feedback && !session.stopping) showSpeechFeedback("Listening… speech detected", "listening");
      }
    };
    speech.onspeechend = () => {
      if (current() && session.mode === "record") {
        session.speechEnded = true;
        session.captureEvidenceAt ??= performance.now();
        if (!session.feedback && !session.failure) showSpeechFeedback("Processing speech…", "processing");
        // Match MDN: request the result as soon as the utterance ends.
        endSpeechCapture(session);
      }
    };
    speech.onnomatch = () => {
      if (current() && session.mode === "record") {
        session.undetermined = true;
        if (!session.feedback) showSpeechFeedback("Indeterminate — speech could not be recognized.", "error");
      }
    };

    speech.onresult = (event) => {
      if (!current() || session.mode !== "record" || !gameStarted || gameOver) return;
      if (session.finalResultAt !== null) return;
      for (let i = event.resultIndex ?? 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (!result?.length) continue;
        const transcript = result[0].transcript.trim();
        session.resultAt ??= performance.now();
        session.captureEvidenceAt ??= session.resultAt;
        session.speechDetected = true;
        if (!transcript) {
          session.undetermined = true;
          continue;
        }
        session.commandTranscript = session.transcript = transcript;
        spoken_color = '🎙️ Your last words were: "' + transcript + '" ... 🪦';
        const color = recognizedColor(result);
        session.latestColor = color;
        applySpeechColor(session, color);
        if (result.isFinal === false) {
          showSpeechFeedback('Interim: "' + transcript + '"' +
            (session.appliedColor ? " · Color: " + session.appliedColor : "") +
            " · Awaiting final transcript", "listening");
          continue;
        }
        session.finalResultAt = performance.now();
        showSpeechFeedback('Evaluating: "' + transcript + '"', "evaluating");
        reportFinalSpeech(session, color, result[0].confidence, true);
        speechFeedbackTimer = setTimeout(() => {
          showSpeechFeedback(session.feedback.message, session.feedback.state);
        }, 250);
        break;
      }
    };

    speech.onaudioend = () => {
      if (current() && session.mode === "record" && session.audioEndedAt === null) {
        session.audioEndedAt = performance.now();
        session.captureEvidenceAt ??= session.audioEndedAt;
        clearTimeout(session.audioStartFallback);
        clearTimeout(session.listenTimer);
        setRecordingStarting(false);
        setRecordingIndicator(false);
        setMusicDucked(false);
        if (!session.feedback && !session.undetermined && !session.failure) showSpeechFeedback("Processing speech…", "processing");
        // Audio has already stopped. Give recognition the remaining window
        // plus its existing processing grace, without calling stop() again.
        const remaining = session.readyAt === null ? SPEECH_LISTEN_TIMEOUT :
          Math.max(0, SPEECH_LISTEN_TIMEOUT - (session.audioEndedAt - session.readyAt));
        armSpeechWatchdog(session, session.failure ? 1500 : remaining + 1500);
      }
    };
    speech.onend = () => finishSpeech(session);
    speech.onerror = (event) => {
      if (!current()) return;
      console.log("Error occurred in recognition:", event.error);
      session.browserError = event.error;
      if (event.error === "no-speech") session.noSpeech = true;
      else session.undetermined = true;
      session.failure = speechFailureMessage(event.error);
      // Wait for the browser's end event before reusing this recognizer.
      // Only a missing end event needs the forced-abort recovery path.
      session.stopping = true;
      clearTimeout(session.listenTimer);
      clearTimeout(session.audioStartFallback);
      setRecordingStarting(false);
      setRecordingIndicator(false);
      if (session.mode === "record") {
        setMusicDucked(false);
        showSpeechOutcome(session, true);
      }
      armSpeechWatchdog(session, 1500);
    };
    // This is the only call that opens the speech recognizer's microphone.
    session.startCalledAt = performance.now();
    speech.start();
  } catch (error) {
    console.log("Could not start speech recognition:", error);
    session.failure = "Could not start speech recognition" + (error?.name ? " (" + error.name + ")" : "") + ".";
    finishSpeech(session, { abort: true });
  }
}

function startSpeech(mode) {
  if (!SpeechRecognition || activeSpeech || gameOver) return;
  const session = { mode, recognition: null, transcript: "", commandTranscript: "", speechDetected: false, speechEnded: false, undetermined: false, noSpeech: false, ready: false, stopping: false, appliedColor: null, latestColor: null, colorAppliedAt: null, finalResultAt: null, feedback: null, failure: "", requestedAt: performance.now(), startCalledAt: null, serviceStartedAt: null, audioStartedAt: null, captureEvidenceAt: null, readyAt: null, readySource: null, speechStartedAt: null, resultAt: null, audioEndedAt: null, stopRequestedAt: null, finishedAt: null, browserError: null, audioStartFallback: null };
  activeSpeech = session;
  armSpeechWatchdog(session, SPEECH_START_TIMEOUT);
  if (mode === "record") {
    showSpeechFeedback("Starting microphone…", "starting");
    setRecordingStarting(true);
    setMusicDucked(true);
  }

  // Start directly within the button/key gesture, on iOS as well as desktop.
  beginSpeech(session);
}

function requestRecording() {
  if (!gameStarted || gameOver || cameraToolActive) return;
  if (activeSpeech?.mode === "record") {
    endSpeechCapture(activeSpeech);
    return;
  }
  if (activeSpeech) return;
  startSpeech("record");
}

function stopRecording() {
  if (activeSpeech) {
    activeSpeech.failure = "Recording cancelled.";
    finishSpeech(activeSpeech, { abort: true });
  }
  setRecordingStarting(false);
  setRecordingIndicator(false);
  setMusicDucked(false);
}

// Hidden camera editor. Walls restart, continue moving, and cannot end
// the game or earn points during editing. Existing score is preserved.
function updateCameraReadout() {
  const pos = camera.position;
  const rot = camera.rotation;
  const angle = axis => THREE.MathUtils.radToDeg(rot[axis]).toFixed(1);
  // Display the effective vertical FOV, including the responsive zoom.
  const fov = camera.getEffectiveFOV().toFixed(1);
  cameraReadout.textContent =
    `Position  X ${pos.x.toFixed(2)}  Y ${pos.y.toFixed(2)}  Z ${pos.z.toFixed(2)}\n` +
    `Angle °   X ${angle("x")}  Y ${angle("y")}  Z ${angle("z")}\n` +
    `FOV       ${fov}°`;
  cameraFovSlider.value = fov;
  cameraFovValue.textContent = fov + "°";
}

function resetCameraWalls() {
  for (const wall of wallArray) scene.remove(wall);
  wallArray.length = 0;
  time = 0;
  resetWallDifficulty();
  // The editor retains its instant preview wall; subsequent walls use
  // the same difficulty progression as normal gameplay.
  if (all_walls.length) spawnNextWall(0);
  clock.start();
}

function openCameraTool() {
  if (!gameStarted || gameOver || cameraToolActive) return;
  hideRunHint();
  stopRecording();
  cameraToolActive = true;
  cameraCustomized = true;
  controls.enabled = false;
  activeTap = null;
  resetCameraWalls();
  cameraTool.hidden = false;
  cameraTool.classList.add("editing");
  cameraAdjustments.hidden = false;
  updateCameraReadout();
}

cameraAdjustments.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || !cameraToolActive) return;
  if (button.id === "camera_done") {
    cameraToolActive = false;
    cameraAdjustments.hidden = true;
    cameraTool.classList.remove("editing");
    updateCameraReadout();
    recordButton.focus({ preventScroll: true });
    return;
  }
  const { cameraKind, cameraAxis, cameraDelta } = button.dataset;
  if (!["x", "y", "z"].includes(cameraAxis)) return;
  const change = Number(cameraDelta);
  if (cameraKind === "position") camera.position[cameraAxis] += change;
  else if (cameraKind === "rotation") camera.rotation[cameraAxis] += THREE.MathUtils.degToRad(change);
  camera.updateMatrixWorld(true);
  updateCameraReadout();
});

cameraFovSlider.addEventListener("input", () => {
  if (!cameraToolActive) return;
  const fov = Number(cameraFovSlider.value);
  if (!Number.isFinite(fov) || fov < 10 || fov > 150) return;
  // Express the effective angle directly so the slider is WYSIWYG.
  camera.fov = fov;
  camera.zoom = 1;
  camera.updateProjectionMatrix();
  updateCameraReadout();
});

let recordHoldTimer = null;
let recordHoldPointer = null;
let suppressRecordClick = false;
function clearRecordHold() {
  clearTimeout(recordHoldTimer);
  recordHoldTimer = null;
  recordHoldPointer = null;
}

recordButton.addEventListener("pointerdown", event => {
  if (!gameStarted || gameOver || !event.isPrimary || event.button !== 0) return;
  clearRecordHold();
  suppressRecordClick = false;
  recordHoldPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  recordButton.setPointerCapture?.(event.pointerId);
  recordHoldTimer = setTimeout(() => {
    suppressRecordClick = true;
    clearRecordHold();
    openCameraTool();
  }, 1500);
});
recordButton.addEventListener("pointermove", event => {
  if (!recordHoldPointer || recordHoldPointer.id !== event.pointerId) return;
  if (Math.hypot(event.clientX - recordHoldPointer.x, event.clientY - recordHoldPointer.y) > 20) {
    suppressRecordClick = true;
    clearRecordHold();
  }
});
recordButton.addEventListener("pointerup", clearRecordHold);
recordButton.addEventListener("pointercancel", () => {
  suppressRecordClick = true;
  clearRecordHold();
});
recordButton.addEventListener("contextmenu", event => event.preventDefault());
recordButton.addEventListener("click", () => {
  if (suppressRecordClick) {
    suppressRecordClick = false;
    return;
  }
  requestRecording();
});

document.addEventListener("keydown", (event) => {
  if (event.code === "Space" && gameStarted && !gameOver) {
    event.preventDefault();
    if (!event.repeat) requestRecording();
    return;
  }
  if (event.target instanceof HTMLButtonElement) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") event.preventDefault();
});

async function startFromMenu(showAudioInfo = false) {
  if (gameStarted || openingPending || activeSpeech) return;
  speechTranscript.hidden = !showAudioInfo;
  showSpeechFeedback("", "");
  if (!SpeechRecognition) {
    openingFailed("Speech recognition is not available in this browser. Open Coloral in a browser that supports speech recognition and try again.");
    return;
  }
  openingPending = true;
  playButton.disabled = true;

  if (isAppleTouch && navigator.mediaDevices?.getUserMedia) {
    // Request actual microphone permission, without starting and immediately
    // aborting a speech recognition session on iOS. AudioSession is optional.
    try {
      if (navigator.audioSession) navigator.audioSession.type = "play-and-record";
    } catch (error) {
      console.info("Audio session configuration unavailable:", error);
    }
    prepareGameAudio();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      startGame();
    } catch (error) {
      console.log("Microphone permission failed:", error);
      openingFailed("Microphone access is required. Allow microphone access in your browser and tap Play to retry.");
    }
  } else {
    prepareGameAudio();
    startSpeech("permission");
  }
}

// A long press on Play reveals the otherwise hidden audio information.
// If the browser requires a fresh user gesture, start on release instead.
let playHoldTimer = null;
let playHoldPointer = null;
let playHoldReady = false;
let suppressPlayClick = false;
function clearPlayHold() {
  clearTimeout(playHoldTimer);
  playHoldTimer = null;
  playHoldPointer = null;
  playHoldReady = false;
}
playButton.addEventListener("pointerdown", event => {
  if (gameStarted || openingPending || !event.isPrimary || event.button !== 0) return;
  clearPlayHold();
  suppressPlayClick = false;
  playHoldPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  playButton.setPointerCapture?.(event.pointerId);
  playHoldTimer = setTimeout(() => {
    playHoldReady = true;
    const active = navigator.userActivation?.isActive;
    if (active === false || (active === undefined && event.pointerType === "touch")) return;
    suppressPlayClick = true;
    clearPlayHold();
    startFromMenu(true);
  }, 2000);
});
playButton.addEventListener("pointermove", event => {
  if (!playHoldPointer || playHoldPointer.id !== event.pointerId) return;
  if (Math.hypot(event.clientX - playHoldPointer.x, event.clientY - playHoldPointer.y) > 20) {
    suppressPlayClick = true;
    clearPlayHold();
  }
});
playButton.addEventListener("pointerup", event => {
  if (!playHoldPointer || playHoldPointer.id !== event.pointerId) return;
  const longPress = playHoldReady;
  clearPlayHold();
  if (longPress) {
    suppressPlayClick = true;
    startFromMenu(true);
  }
});
playButton.addEventListener("pointercancel", () => {
  suppressPlayClick = true;
  clearPlayHold();
});
playButton.addEventListener("contextmenu", event => event.preventDefault());
playButton.addEventListener("click", event => {
  if (suppressPlayClick && event?.detail !== 0) {
    suppressPlayClick = false;
    return;
  }
  suppressPlayClick = false;
  clearPlayHold();
  return startFromMenu(false);
});

//Audio config
// All existing playback uses the same Web Audio context to avoid the
// separate HTMLAudioElement audio-session conflict on iOS.
let audio_listener;
let sound;
let score_sfx;
let death_sfx;
let playing_audio = true;
let musicDucked = false;
const audioLoader = new THREE.AudioLoader();
const MUSIC_VOLUME = 0.5;
// Temporarily disable background music; keep score and death effects enabled.
const BACKGROUND_MUSIC_ENABLED = false;

function updateMusicVolume(duration = 0.18) {
  if (!BACKGROUND_MUSIC_ENABLED || !sound || !audio_listener) return;
  const gain = sound.gain.gain;
  const now = audio_listener.context.currentTime;
  const target = playing_audio && !musicDucked ? MUSIC_VOLUME : 0;
  try {
    if (typeof gain.cancelAndHoldAtTime === "function") gain.cancelAndHoldAtTime(now);
    else {
      const current = gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(current, now);
    }
    gain.linearRampToValueAtTime(target, now + duration);
  } catch (error) {
    sound.setVolume(target);
  }
}

function setMusicDucked(active) {
  musicDucked = active;
  updateMusicVolume(active ? 0.15 : 0.25);
}

function startGameMusic() {
  if (!BACKGROUND_MUSIC_ENABLED || !gameStarted || !sound || !sound.buffer || sound.isPlaying) return;
  try {
    sound.setVolume(playing_audio && !musicDucked ? MUSIC_VOLUME : 0);
    sound.play();
  } catch (error) {
    console.warn("Could not start music:", error);
  }
}

function prepareGameAudio() {
  // Called from Play or the audio toggle, which are browser user gestures.
  // The effects remain enabled; background music is temporarily disabled.
  try {
    if (!audio_listener) {
      audio_listener = new THREE.AudioListener();
      camera.add(audio_listener);
      score_sfx = new THREE.Audio(audio_listener);
      death_sfx = new THREE.Audio(audio_listener);
      if (BACKGROUND_MUSIC_ENABLED) {
        sound = new THREE.Audio(audio_listener);
        sound.setLoop(true);
        audioLoader.load('audio/You Know Me - Jeremy Black.mp3', buffer => {
          sound.setBuffer(buffer);
          startGameMusic();
        });
      }
      audioLoader.load('audio/23. OK_Button_Variation.wav', buffer => score_sfx.setBuffer(buffer));
      audioLoader.load('audio/Reject Sound.wav', buffer => death_sfx.setBuffer(buffer));
    }
    audio_listener.context.resume().then(startGameMusic).catch(console.warn);
  } catch (error) {
    console.warn("Game audio unavailable:", error);
  }
}

function playGameEffect(effect) {
  if (!playing_audio || !effect?.buffer) return;
  try {
    if (effect.isPlaying) effect.stop();
    effect.play();
  } catch (error) {
    console.warn("Could not play sound effect:", error);
  }
}

music_icon.addEventListener("click", () => {
  playing_audio = !playing_audio;
  music_icon.textContent = playing_audio ? "🔊" : "🔇";
  music_icon.setAttribute("aria-pressed", String(playing_audio));
  if (playing_audio) prepareGameAudio();
  updateMusicVolume();
});

//
////GUI code
//

//score & console
//let score = 0;

// console_text.innerHTML = sm_player.position.x














//
////backups
//


////Background: Equirectangular
// const equirectangular = new THREE.TextureLoader().load('textures/pixel sky.jpg');
// equirectangular.mapping = THREE.EquirectangularReflectionMapping;
// equirectangular.colorSpace = THREE.SRGBColorSpace;
// scene.background = equirectangular;




//Load 3d model
// gltf_loader.load( 'objs/LLL_Wall.glb', function ( gltf ) {
//   console.log(gltf.scene.children);
//   scene.add( gltf.scene.children[0]);

// }, undefined, function ( error ) {

//   console.error( error );

// } );






// //orig AUDIO
// const stream = '/audio/lux_hotel.mp3'
// const audioLoader = new THREE.AudioLoader();
// const listener = new THREE.AudioListener();
// const audio = new THREE.Audio(listener);
// audioLoader.load(stream, function(buffer) {
//     audio.setBuffer(buffer);
//     audio.setLoop(true);
//     audio.play();
// });




