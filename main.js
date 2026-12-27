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
const versionLabel = document.getElementById("version_label");
const recordButton = document.getElementById("record_button");
const game_over = document.getElementById("game_over");
const current_score = document.getElementById("current_score");
const console_text = document.getElementById("console_text");
const music_icon = document.getElementById("music_icon");
const autoplayer = document.getElementById("autoplayer");
const touchLayout = window.matchMedia("(any-pointer: coarse), (max-width: 760px)");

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

// Portrait composition: keep the front edge just below the visible screen,
// aim the far edge one-third down, and widen only as needed for the outer lanes.
let portraitFramingActive = false;
function framePortraitCamera(aspect) {
  const elevation = Math.min(23, Math.max(11, 17 + (0.58 - aspect) * 15));
  const distance = 18 + Math.max(0, aspect - 0.58) * 5;
  const frontAngle = Math.atan2(elevation, distance - 15);
  const farAngle = Math.atan2(elevation, distance + 15);

  // The actual 16 x 30 floor extends from z=-15 to z=15. Position its
  // front edge 2.5% below the screen so there is no sky beneath it.
  const pitchFor = tanHalfFov => frontAngle - Math.atan(tanHalfFov * 1.05);
  const farScreenY = tanHalfFov =>
    0.5 - Math.tan(pitchFor(tanHalfFov) - farAngle) / (2 * tanHalfFov);

  // Find the narrowest field of view that keeps the far edge near the
  // laptop composition (one-third down) and the entire player cube
  // visible at the outermost lane, including a 10% horizontal margin.
  let low = 0.05;
  let high = 4;
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2;
    if (farScreenY(mid) < 0.33) low = mid;
    else high = mid;
  }
  const preferredFov = high;

  function outerLaneFits(tanHalfFov) {
    const pitch = pitchFor(tanHalfFov);
    // z=10.5, y=1 is the closest top corner of the 1-unit player cube
    // when it is on x=+/-6. Its x extent is 6.5 units.
    const depth = Math.sin(pitch) * (elevation - 1) +
      Math.cos(pitch) * (distance - 10.5);
    return 6.5 / (depth * tanHalfFov * aspect) <= 0.90;
  }

  low = preferredFov;
  high = 4;
  if (!outerLaneFits(low)) {
    for (let i = 0; i < 24; i++) {
      const mid = (low + high) / 2;
      if (outerLaneFits(mid)) high = mid;
      else low = mid;
    }
  } else {
    high = low;
  }

  const pitch = pitchFor(high);
  camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(high));
  camera.zoom = 1;
  camera.position.set(0, elevation, distance);
  controls.target.set(0, 0, distance - elevation / Math.tan(pitch));
  controls.update();
}

// Size the play area when the screen size or orientation changes.
function resizeGame() {
  const width = Math.max(1, gameView.clientWidth);
  const height = Math.max(1, gameView.clientHeight);
  camera.aspect = width / height;
  controls.enabled = !touchLayout.matches;

  if (touchLayout.matches && camera.aspect < 1) {
    framePortraitCamera(camera.aspect);
    portraitFramingActive = true;
  } else {
    // Restore the original camera pose on returning from portrait.
    if (portraitFramingActive) {
      camera.position.set(0, 6.6, 23);
      controls.target.set(0, 0, 0);
      controls.update();
      portraitFramingActive = false;
    }
    camera.fov = 40;
    const referenceAspect = touchLayout.matches ? 16 / 9 : 4 / 3;
    camera.zoom = Math.min(1, camera.aspect / referenceAspect);
  }
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}
resizeGame();
window.addEventListener("resize", resizeGame);
touchLayout.addEventListener("change", resizeGame);
if (window.ResizeObserver) new ResizeObserver(resizeGame).observe(gameView);


//
////Creating 3D objects
//

//Create player plane
const G_grass_plane = new THREE.PlaneGeometry( 16, 30 );
const M_grass_plane = new THREE.MeshBasicMaterial( {color: "#B6FE80", side: THREE.DoubleSide} );
const SM_grass_plane = new THREE.Mesh( G_grass_plane, M_grass_plane );
SM_grass_plane.rotation.x = -1.5708;
scene.add( SM_grass_plane );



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
  console.log("Spawned wall: " + wall_model.name);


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
let wall_checkpoint = 6;
let wall_spawn_rate = .15; // higher # makes next wall spawn earlier
let wall_timer = 6;
let total_walls = 0;
let score = 0;
let wall_speed = .03;
let current_safe_position;
let position_decision = true;




//Animate function
function animate() {

  if (!gameStarted) return;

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
  if (time > wall_timer && all_walls.length > 0) {
    wall_checkpoint -= wall_spawn_rate;
    wall_timer =  wall_timer + wall_checkpoint;
    spawnWall();
    if (position_decision == false) {
      position_decision = true;
    }
   }


  //if there is a wall spawned...
  if (wallArray.length > 0) {

    //break;
    total_walls++;
    wall_speed = wall_speed + .000005 * delta * 60;

    //current_safe_position = wallCollision(wallArray[0]);
    // console.log(current_safe_position);
    if (position_decision == true) {
      current_safe_position = wallCollision(wallArray[0]);
      console.log(current_safe_position);
      position_decision = false;
    }

    //move all walls this rate
    for (let i = 0; i < wallArray.length; i++) {
      wallArray[i].position.z += wall_speed * delta * 60;
    }

    if (wallArray[0].position.z > 10 && wallArray[0].position.z < 11.5) {
      console.log("wall color" + wallArray[0].material.name);
      console.log("player color" + sm_player.material.name);

      //safe_position = wallCollision(wallArray[0]);
      if (sm_player.position.x != wallCollision(wallArray[0]) || sm_player.material.name != wallArray[0].material.name){
        game_over.style.backgroundColor = wallArray[0].material.name;
        if (playing_audio == true) 
        {
          death_sfx.play();
        } 
        game_over.hidden = false;
        $("#game_over").fadeIn("slow");
        //game_over.style.display = "block";
        game_over.innerHTML = "GAME OVER!";
        //game_over.style.color = sm_player.material.name;
        gameOver = true;
        stopRecording();
        game_over.innerHTML += `<p id="final_score"></p>`;
        document.getElementById("final_score").textContent = "Final score: " + score;
        if (spoken_color != "-999") {
          game_over.innerHTML += `<p id="death_note"></p>`;
          document.getElementById("death_note").textContent = spoken_color;
        }
        game_over.innerHTML += `<button id="replay" type="button" style="display:none">Play Again?</button>`;
        //replay.style.borderColor = sm_player.material.name;
        $("#replay").fadeIn("3000");
        document.getElementById("replay").onclick = function() {
          window.location.reload();
        };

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
      score++;
      if (playing_audio == true) 
      {
        score_sfx.play();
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


  renderer.render( scene, camera );

}
renderer.setAnimationLoop( animate );






function gameOverFunction() {
  // Pause the animation loop)
  clearInterval(gameLoopInterval); // Assuming you use setInterval
  // Display the game over screen
  showGameOverScreen();
}







// Shared inputs: keyboard, voice, and tap controls all update the same player.
function movePlayer(direction) {
  if (!gameStarted || gameOver) return;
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
  if (!gameStarted || gameOver || !event.isPrimary || event.button !== 0 ||
      event.target.closest("button") ||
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

// Play still checks microphone permission before starting. During gameplay,
// only the recording button (or Space) starts a single recognition session.
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const SpeechGrammarList = window.SpeechGrammarList || window.webkitSpeechGrammarList;
const SPEECH_PAUSE_MS = 300;
let recognition;
let listening = false;
let openingPending = false;
let recordingRequested = false;
let resultTimer = null;
let silenceTimer = null;

function setRecordingIndicator(active) {
  recordButton.style.setProperty("--ring-color", sm_player.material.name);
  recordButton.classList.toggle("listening", active);
  recordButton.setAttribute("aria-pressed", String(active));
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
  playButton.blur();
  clock.start();
}

function startRecognition() {
  if (!recognition || listening || gameOver) return;
  listening = true;
  try {
    recognition.start();
  } catch (error) {
    listening = false;
    recordingRequested = false;
    setRecordingIndicator(false);
    console.log("Could not start speech recognition:", error);
    if (openingPending) {
      openingFailed("Could not start the microphone. Check microphone permissions and tap Play to retry.");
    }
  }
}

function requestRecording() {
  if (!gameStarted || gameOver || !recognition || listening ||
      recordingRequested || resultTimer !== null) return;
  recordingRequested = true;
  startRecognition();
}

function stopRecording() {
  clearTimeout(resultTimer);
  clearTimeout(silenceTimer);
  resultTimer = null;
  silenceTimer = null;
  recordingRequested = false;
  setRecordingIndicator(false);
  if (listening && recognition) {
    try { recognition.abort(); } catch (error) {
      console.log("Could not stop speech recognition:", error);
    }
  }
}

if (SpeechRecognition) {
  try {
    recognition = new SpeechRecognition();
    if (SpeechGrammarList) {
      try {
        const list = new SpeechGrammarList();
        list.addFromString(`#JSGF V1.0; grammar colors; public <color> = ${colors.join(" | ")};`, 1);
        recognition.grammars = list;
      } catch (error) {
        console.info("Speech grammar unavailable:", error);
      }
    }
    recognition.continuous = false;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      if (openingPending) {
        startGame();
        // The opening permission check must not leave the microphone listening.
        recognition.abort();
      } else if (recordingRequested && gameStarted && !gameOver) {
        setRecordingIndicator(true);
      }
    };

    recognition.onresult = (event) => {
      if (!recordingRequested || !gameStarted || gameOver) return;
      const result = event.results[event.results.length - 1];
      if (!result) return;
      const color = result[0].transcript.toLowerCase().trim();
      clearTimeout(resultTimer);
      resultTimer = setTimeout(() => {
        resultTimer = null;
        if (!gameStarted || gameOver) return;
        spoken_color = '🎙️ Your last words were: "' + color + '" ... 🪦';
        selectColor(color);
      }, SPEECH_PAUSE_MS);
    };

    recognition.onspeechend = () => {
      if (!recordingRequested) return;
      clearTimeout(silenceTimer);
      silenceTimer = setTimeout(() => {
        silenceTimer = null;
        if (listening && recordingRequested) {
          try { recognition.stop(); } catch (error) {
            console.log("Could not finish speech recognition:", error);
          }
        }
      }, SPEECH_PAUSE_MS);
    };

    recognition.onspeechstart = () => {
      clearTimeout(silenceTimer);
      silenceTimer = null;
    };

    recognition.onaudioend = () => setRecordingIndicator(false);

    recognition.onend = () => {
      listening = false;
      recordingRequested = false;
      clearTimeout(silenceTimer);
      silenceTimer = null;
      setRecordingIndicator(false);
      if (openingPending) {
        openingFailed("Microphone access did not start. Check permissions and tap Play to retry.");
      }
    };

    recognition.onerror = (event) => {
      console.log("Error occurred in recognition:", event.error);
      recordingRequested = false;
      clearTimeout(silenceTimer);
      silenceTimer = null;
      setRecordingIndicator(false);
      if (openingPending) {
        openingFailed("Microphone access is required. Allow microphone access in your browser and tap Play to retry.");
      }
    };
  } catch (error) {
    recognition = undefined;
  }
}

recordButton.addEventListener("click", requestRecording);

document.addEventListener("keydown", (event) => {
  if (event.code === "Space" && gameStarted && !gameOver) {
    event.preventDefault();
    if (!event.repeat) requestRecording();
    return;
  }
  // Leave native button keyboard activation intact on the opening/game-over screens.
  if (event.target instanceof HTMLButtonElement) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") event.preventDefault();
});

playButton.addEventListener("click", () => {
  if (gameStarted || openingPending || listening) return;
  if (!recognition) {
    openingFailed("Speech recognition is not available in this browser. Open Coloral in a browser that supports speech recognition and try again.");
    return;
  }
  openingPending = true;
  playButton.disabled = true;
  startRecognition();
});

//Audio config
const audio_listener = new THREE.AudioListener();
camera.add( audio_listener );

// create a global audio source
const sound = new THREE.Audio( audio_listener );

// load a sound and set it as the Audio object's buffer
const audioLoader = new THREE.AudioLoader();



music_icon.addEventListener("mouseover", function() {
  music_icon.style.cursor = "pointer";
});

music_icon.addEventListener("mouseout", function() {
  music_icon.style.cursor = "default";
});





//Audio handler
let playing_audio = false;
let first_audio_click = false;
const score_sfx = new Audio('audio/23. OK_Button_Variation.wav');
const death_sfx = new Audio('audio/Reject Sound.wav');
music_icon.addEventListener('click', function() {

  if (playing_audio == false) 
  {
    music_icon.innerHTML = "🔊";
    autoplayer.muted = false;
    playing_audio = true;
    music_icon.setAttribute("aria-pressed", "true");
    audio_listener.context.resume().catch(console.warn);
  } 
  else if (playing_audio == true) 
  {
    music_icon.innerHTML = "🔇";
    autoplayer.muted = true;
    playing_audio = false;
    music_icon.setAttribute("aria-pressed", "false");
  }


  
  if (first_audio_click == false) {
    first_audio_click = true;

    if (first_audio_click == true) {
      audioLoader.load( 'audio/You Know Me - Jeremy Black.mp3', function( buffer ) {
      sound.setBuffer( buffer );
      sound.setLoop( true );
      sound.setVolume(playing_audio ? 0.5 : 0);
      sound.play();
    });
    }
  } 


  if (playing_audio == true) 
  {
    sound.setVolume(.5);
  } 
  else if (playing_audio == false) 
  {
    console.log("SET VOLUME: 0");
    sound.setVolume(0); 
  }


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




