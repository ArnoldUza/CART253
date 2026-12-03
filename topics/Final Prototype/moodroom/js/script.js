/**
 * Moodroom
 * Arnold I Uzabakiriho
 * 
 * A music player where every song gets its own moving background.
 */

"use strict";

// The JSON data
let playlistData = undefined;
let artData = undefined;

//whatever the current background is: a colour and an array of circles
const scene = {
    background: undefined,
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

/**
 * Load the JSON data
 */
function preload() {
  playlistData = loadJSON("assets/data/playlist.json");
  artData = loadJSON("assets/data/art.json");
}

/**
 * Creates the canvas
*/
async function setup() {
    createCanvas(960, 600);

     // Double-check whether your folder is "assets/data/" or "assets/json/"!
  playlistData = await loadJSON("assets/data/playlist.json");
  artData = await loadJSON("assets/data/art.json");

    // Load every song from playlist.json into the songs array
  for (let songData of playlistData.songs) {
    addSong(songData.title, songData.artist, songData.file);
  }
    rollScene();
}


/**
 * Draws the background
*/
function draw() {
    background(30);
    drawArt();
}

/**
 * Makes a song object and adds it to the songs array
 */
function addSong(title, artist, path) {
  songs.push({
    title: title,
    artist: artist,
    sound: loadSound(path)
  });
}

/**
 * Plays the song at this index (if it has loaded)
 */
function playSong(index) {
  const song = songs[index];
  if (!song.sound.isLoaded()) {
    return;
  }

  // Stop whatever was playing
  if (current >= 0) {
    songs[current].sound.stop();
  }

  current = index;
  song.sound.play();
  playing = true;

  // New song = new random background
  rollScene();
}


/**
 * Picks a random palette from art.json and makes random circles
 */
function rollScene() {
  const palette = random(artData.palettes);

  scene.background = color(palette.background);

  // Turn the palette's hex strings into p5 colours
  scene.colors = [];
  for (let hex of palette.colors) {
    scene.colors.push(color(hex));
  }

  // Make the circles (they stay where they are)
  scene.circles = [];
  for (let i = 0; i < 15; i++) {
    scene.circles.push({
      x: random(width),
      y: random(height),
      size: random(40, 200)
    });
  }
}


/**
 * Draws the circles
 */
function drawArt() {
  noStroke();
  for (let i = 0; i < scene.circles.length; i++) {
    const circ = scene.circles[i];
    const c = scene.colors[i % scene.colors.length];

    fill(red(c), green(c), blue(c), 150);
    circle(circ.x, circ.y, circ.size);
  }
}
