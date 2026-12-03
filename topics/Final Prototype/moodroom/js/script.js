/**
 * Moodroom
 * Arnold I Uzabakiriho
 * 
 * A music player where every song gets its own moving background.
 */

"use strict";

// The JSON data
let playlistData = undefined;

/**
 * Load the JSON data
 */
function preload() {
  playlistData = loadJSON("assets/json/playlist.json");
}

/**
 * Creates the canvas
*/
function setup() {
    createCanvas(960, 600);
}


/**
 * Draws the background
*/
function draw() {
    background(30);
}