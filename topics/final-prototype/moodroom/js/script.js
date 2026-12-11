/**
 * Moodroom
 * Arnold I Uzabakiriho
 * 
 * A music player. Each song gets a random background (circles or waves)
 * with colours picked from art.json based on the song's mood.
 *
 * Attribution:
 * - Structure follows the CART 253 examples (states, JSON, sound)
 * - Made with help from an AI assistant (mostly for debugging and for explaining the deeper parts)
 * - Libraries: p5.js and p5.sound.js (https://p5js.org)
 */

"use strict";

// The JSON data
let playlistData = undefined;
let artData = undefined;

//whatever the current background is: a colour and an array of circles
const scene = {
    background: undefined,
    style: "orbs",
    colors: [],
    circles: []
}

// "title" or "player"
let state = "title";

// One object per song
const songs = [];

// Which song is current (-1 = none) and is it playing?
let current = -1;
let playing = false;
// Seconds the current song has been playing
let songTime = 0;




/**
 * Creates the canvas
*/
async function setup() {
    const canvas = createCanvas(960, 600);
    // Dropping a file on the canvas 
    canvas.drop(gotFile);



    playlistData = await loadJSON("assets/data/playlist.json");
    artData = await loadJSON("assets/data/art.json");
     rollScene(random(Object.keys(artData.moods)));

    const first = playlistData.songs[0];
    await addSong(0, first.title, first.artist, first.mood, first.file);

    // charging the other in the background
    for (let i = 1; i < playlistData.songs.length; i++) {
      const songData = playlistData.songs[i];
      addSong(i, songData.title, songData.artist, songData.mood, songData.file);
    }
    
}


/**
 * Draws the background
*/
function draw() {
    if (!scene.background) {
    return;
  }

  background(scene.background);

  
  drawArt();

  if (state === "title") {
    drawTitle();
  } else if (state === "player") {
    drawList();
    checkSongEnded();
  } 
}

/**
 * Makes a song object and adds it to the songs array
 */
async function addSong(index, title, artist, mood, path) {
  songs[index] = {
    title: title,
    artist: artist,
    mood: mood,
    sound: null
  };
  songs[index].sound = await loadSound(path);
}

/**
 * Plays the song at this index (if it has loaded)
 */
function playSong(index) {
  const song = songs[index];
  if (!song || !song.sound) {
    return;
  }

  // Stop whatever was playing
  if (current >= 0) {
    songs[current].sound.stop();
  }

  current = index;
  song.sound.play();
  playing = true;
  songTime = 0;
  

  // New song = new random background
  rollScene(song.mood);
}


/**
 * Called when a file is dropped on the canvas
 */
function gotFile(file) {
  // Only after the player has started (the browser needs a click first)
  if (state !== "player") {
    return;
  }

  if (file.type === "audio") {
    // Using the file name without ".mp3" (or any ending) as the title
    const title = file.name.replace(/\.[^/.]+$/, "");
    const mood = random(Object.keys(artData.moods));
    // Adding it at the end of the list. file.data is the sound itself.
    addSong(songs.length, title, "Added by you", mood, file.data);
  }
}

/**
 * Play/Pause
 */
function togglePlay(){
  if(current < 0){
    playSong(0);
  } else if (playing){
    songs[current].sound.pause();
    playing = false;
  } else {
    songs[current].sound.play();
    playing = true;
  }
}

/**
 * Go to the next (step = 1) or previous (step = -1) song
 */
function changeSong(step){
  playSong((current + step + songs.length ) % songs.length);
}

/**
 * If the song finished by itself, go to the next one
 */
function checkSongEnded() {
  if (!playing) {
    return;
  }

  // Count seconds only while playing (pausing stops the count)
  songTime += deltaTime / 1000;

  const length = songs[current].sound.duration();
  if (length > 0 && songTime >= length) {
    changeSong(1);
  }
}


/**
 * Picks a random palette from art.json and makes random circles
 */
function rollScene(mood) {
  const palette = random(artData.moods[mood].palettes);

  scene.background = color(palette.background);
   scene.style = random(["orbs", "waves"]);

  // Turn the palette's hex strings into p5 colours
  scene.colors = [];
  for (let hex of palette.colors) {
    scene.colors.push(color(hex));
  }

  // Make the circles
  scene.circles = [];
    for (let i = 0; i < 15; i++) {
    scene.circles.push({
      x: random(width),
      y: random(height),
      size: random(40, 200),
      speedX: random(-1, 1),
      speedY: random(-1, 1)
    });
  }
}

/**
 * Draws whichever art style was picked
 */
function drawArt() {
  if (scene.style === "waves") {
    drawWaves();
  } else {
    drawOrbs();
  }
}

/**
 * Draws the circles
 */
function drawOrbs() {
  noStroke();
  for (let i = 0; i < scene.circles.length; i++) {
    const circ = scene.circles[i];
    const c = scene.colors[i % scene.colors.length];

    // Move
    circ.x += circ.speedX;
    circ.y += circ.speedY;

    // Wrap around the edges
    if (circ.x < 0) circ.x = width;
    if (circ.x > width) circ.x = 0;
    if (circ.y < 0) circ.y = height;
    if (circ.y > height) circ.y = 0;

    fill(red(c), green(c), blue(c), 150);
    circle(circ.x, circ.y, circ.size);
  }
}

/**
 * Layers of colour waves 
 */
function drawWaves() {
  noStroke();
  for (let layer = 0; layer < 4; layer++) {
    const c = scene.colors[layer % scene.colors.length];
    fill(red(c), green(c), blue(c), 150);

    beginShape();
    for (let x = 0; x <= width; x += 10) {
      const y = height / 2 + layer * 40
        + sin(x * 0.01 + frameCount * 0.03 * (layer + 1)) * 40;
      vertex(x, y);
    }
    vertex(width, height);
    vertex(0, height);
    endShape(CLOSE);
  }
}



/**
 * The title screen
 */
function drawTitle() {
  push();
  noStroke();
  fill(0, 0, 0, 110);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);
  fill(255);
  textStyle(BOLD);
  textSize(72);
  text("MOODROOM", width / 2, height / 2 - 40);

  textStyle(NORMAL);
  textSize(16);
  text(allLoaded() ? "click to start" : "loading songs...", width / 2, height / 2 + 40);
  pop();
}


/**
 * Have all the songs finished loading?
 */
function allLoaded() {
  return songs.length > 0 && songs[0] && songs[0].sound !== null;
}

/**
 * Draws the song list
 */
function drawList() {
  push();
  noStroke();

  // Dark box behind the list
  fill(0, 0, 0, 140);
  rect(40, 40, 400, 540, 12);

   textAlign(LEFT, TOP);

  for (let i = 0; i < songs.length; i++) {
    const y = 65 + i * 48;

    // Highlight the current song
    fill(i === current ? "#FFD166" : 255);
    textStyle(BOLD);
    textSize(15);
    text(songs[i].title, 65, y);

    fill(190);
    textStyle(NORMAL);
    textSize(12);
    text(songs[i].artist, 65, y + 18);

  }

  // Small hint at the bottom
  fill(160);
  textSize(11);
  text(playing ? "SPACE to pause • ARROWS for prev/next" : "PAUSED • SPACE to resume", 65, 545);
  text("drop an audio file here to add it", 65, 560);


  pop();
}



/**
 * Gets the audio going and moves to the player
 */
function startPlayer() {
  userStartAudio();
  state = "player";
  playSong(0);
}

/**
 * Click: start or pick a song from the list
 */
function mousePressed() {
  if (state === "title" && allLoaded()) {
    startPlayer();
    return;
  }

  if (state === "player") {
    for (let i = 0; i < songs.length; i++) {
      const y = 65 + i * 48;
      if (mouseX >= 40 && mouseX <= 440 && mouseY >= y && mouseY <= y + 40) {
        playSong(i);
      }
    }
  }
}

/**
 * Spacebar: pause or resume
 */
function keyPressed() {
  if (state !== "player") {
    return;
  }

  if (key === " ") {
    togglePlay();
  } else if (key === "ArrowRight") {
    changeSong(1);
  } else if (key === "ArrowLeft") {
    changeSong(-1);
  } else {
    return;
  }

  return false;
}
