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
function setup() {
    createCanvas(960, 600);
    rollScene();
}


/**
 * Draws the background
*/
function draw() {
    background(30);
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
