# Reflective Journal

I don't journal often but I will say that my reintegration into coding is definitely going to be arduous but fun I think. There are a lot of things I forgot from my CEGEP days and the main thing I'm tryng to do with this is relearn some things and see what it is that I actually like. I just made the markdown on VS itself so I'm not sure if there's anything that actually surprised me. I hope that anybody who sees my work from here on out understands the concepts I want to convey and the novelty of it all. I'm actually aspiring to improve my creativity with the art I can make in this course and all the techniques I can learn.


## Instructions Prototypes

Working through these three prototypes was my first real hands-on look at how much a p5 sketch can change just by nudging arguments. The face prototype felt the most intuitive — placing ellipses and triangles at coordinates is basically just eyeballing a drawing. The color field prototype surprised me the most: switching to colorMode(HSB) instead of RGB made random color generation actually look intentional instead of muddy, because you're only randomizing hue while keeping saturation and brightness controlled.

The rotated grid was the hardest to wrap my head around — combining translate(), rotate(), and noise() inside push()/pop() took a few tries before I understood why skipping push()/pop() made every later shape rotate too. Once it clicked, though, it was the most fun to tweak, since tiny changes to the noise scale completely changed the pattern.

If someone looked at these three, I'd want them to notice how different the same handful of functions (ellipse, rect, random, rotate) can look depending on what you feed them. The grid prototype is the one I'd want to develop further — animating the noise offset over time instead of drawing it static seems like a natural next step.

![screenshot](topics/Instructions/prototype-3-glitchgrid/Screenshot 2026-09-24 224220.png)



## Variables Prototype

Working on these prototypes showed me how much a p5 sketch changes when you replace static numbers with variables that shift over time. 

In Prototype 1 (Movement & Math), I liked seeing how basic addition moves a shape across the screen, while a little bit of randomness adds a cool, shaky jitter effect. It was an easy way to understand how to control motion using logic.

Prototype 2 (Growth & Interactivity) focused on user control. Locking the shape to mouseX and mouseY lets the user guide the sketch, while using an if-statement to multiply the scale direction by -1 created a smooth, automated breathing effect that keeps the box pulsing within clean boundaries.

For Prototype 3 (Atmosphere & Color), I wanted to focus on mood. I created shooting stars streaking across a black canvas. Figuring out how to track their independent speeds and reset them to random starting points when they left the canvas boundaries taught me how to loop automated cycles cleanly. 

Overall, I wanted these three projects to show a clear progression from pure math, to user interaction, and finally to an automated scene.


![screenshot](./topics/Variables/variables-prototype-1/jitteryBall.png)


## Conditionals Prototype

Working on these three prototypes showed me how conditionals can add decision-making, personality, and random surprise to a script instead of just running down a predictable path.

In Prototype 1 (The Crossroads), I liked seeing how an if-statement can intercept an object and force it to make a choice. Splitting a ball's horizontal vector into an automated 50/50 vertical path at the exact center lines showed me how branching paths completely change layout dynamics.

Prototype 2 (The Shy Shape) made code feel more human. Using dist() to check if the user's cursor got too close allowed me to give an object a basic survival instinct. Flipping its color property to an alert state and triggering evasive vector movements when a proximity threshold is crossed made a basic shape feel alive.

For Prototype 3 (The Lottery Field), I explored pure chance. Setting up a conditional structure that checks for a narrow, fractional decimal roll (< 0.5%) created a great feeling of rarity. The canvas remains completely dark for long frames until an unpredictable winning hit triggers an instant full-screen yellow flash.



![screenshot](./topics/Conditionals/conditionals-prototype-1/Crossroads.png)

## Events Prototype

Working on this assignment showed me how connecting a program to human inputs changes the whole feel of a project. I used a One Piece theme across all three prototypes to keep things unified, but each one forced me to tackle a completely different type of event handling.

Prototype 1 was where I spent the most energy, and it came with a few major roadblocks. I built a grid setup where Luffy stretches his arm tile-by-tile using arrow keys to reach the Thousand Sunny. My first big headache was that the ship wouldn't disappear when touched. I had fallen into an async/await trap inside my loading logic, my maxStretch limit was too short, and an outdated event.keyCode bug froze the controls. I fixed it by cleaning up the functions, expanding his reach, and using a dist() calculation to check for overlapping boxes. I also used an !isPlaying() check to stop the "Gum-Gum" sound effect from glitching when keys were spammed.

Prototypes 2 and 3 let me experiment with mouse velocity and hold durations. Prototype 2 tracks mouse movement speed; shaking the cursor rapidly swaps Luffy into his Gear Second pose while the sky turns red. Prototype 3 (Conqueror's Haki) brought its own unique loading bug. The screen got stuck on "Loading..." because I accidentally deleted the image of Luffy standing. I then added a boundary check (if (shockwaveSize < canvasWidth)) so the expanding Haki GIF stops growing perfectly at the edge of the 640px canvas. Managing these visual states and sound fixes made the final loops feel incredibly interactive and snappy.

![screenshot](./topics/Events/events-protoype-1/luffyStretch.png)


## Functions Prototype

Working through these three projects showed me how much cleaner a program becomes when you replace messy, repeating code blocks with single custom functions. 

In Prototype 1 (Many Buttons), I used parameters to draw three completely different interactive buttons using just one main function block. It was surprising to see how changing simple arguments in the draw loop could instantly adjust the layout, colors, and mouse-hover states of individual elements without rewriting the shape logic over and over.

Prototype 2 (Moving Stars) was the hardest to wrap my head around at first because of variable scope and return values. Building a custom function that packages position and speed data into a single object, then uses the `return` keyword to send that package back to setup, took some practice. Once it clicked, it felt like a superpower for generating automated elements quickly.

For Prototype 3 (Cleaning Up Shapes), I practiced pure refactoring. I took a messy script that manually drew circles the long way and condensed it down into a single, modular target-drawing tool. It showed a clear progression in how I organize my thoughts and code.

Ultimately, I hope anyone looking at these three files notices how much more organized my work is becoming. I want to use these techniques to improve my creativity and build more complex, interactive art in this course without my code turning into a giant, unreadable mess.

![screenshot](./topics/functions/functions-prototype-1/buttons.png)

## Arrays Prototype

This week, I built interactive prototypes to explore how arrays manage independent data objects dynamically. I was amazed by the efficiency of using an array combined with objects. Instead of creating dozens of manual variables for every single shape like in past tasks, a single `for` loop allowed me to instantly scale my simulation from 5 to 40 falling meteors by changing just one number (`totalMeteors = 40`).


The hardest part was managing object property scope under `"use strict";`. Inside my `resetMeteor(m)` function, I initially forgot to add the `m.` prefix to properties like speed and size, which crashed the program with reference errors. Fixing this taught me how critical strict object references are. I also had to fix the falling movement direction and correct my random width variables so objects stayed inside canvas boundaries.

I want to replace the simple shapes with custom image graphics and animated sprite sheets. While adding the p5.js Sound library introduced annoying browser audio permissions issues, getting the final audio to sync up perfectly with the explosions made the prototype feel complete.

![screenshot](./topics/arrays/Arrays-prototype-1/airplanes.png)

## Final Prototype: Journal Entry 1


My final project is called Moodroom. It's a small music player, a bit like Spotify. There's a list of songs on the screen, I click one, it plays, and the background changes to a random set of colors and circles. I wanted my songs and my colors to live in JSON files instead of being typed into the code, so I can change my playlist or add new colors without touching the program itself.

Right now the project loads playlist.json and art.json. The rollScene() function picks a random palette with random(), turns the hex colors into p5 colors with color(), and fills an array with 15 circles at random positions and sizes. Then drawArt() loops through that array to draw them. I liked seeing the same ideas from my arrays prototype (an array of objects and one for loop) become something I actually want to use.

The sound part taught me the most. Browsers block audio until the user clicks, so I made a title screen with a state variable and userStartAudio(). Loading the mp3s also takes time, so I changed setup() to an async function and used await with loadJSON() and loadSound(). I wait for the first song to load so the screen can say "click to start" quickly, and the other songs keep loading in the background.

For the song list, drawList() loops through the songs array and writes each title and artist, and the current song turns yellow. In mousePressed() I loop through the same rows to check if the mouse is inside one, which taught me that the drawing and the clicking have to use the same numbers. The space bar pauses and resumes. I also renamed my mp3 files to short lowercase names with dashes, because file names with spaces and accents are risky for paths.

Right now it still doesn't do everything I want. The circles don't move, even though my code header says "moving background". Songs don't go to the next one on their own, and there are no next and previous keys yet. I also want people to be able to drop in their own audio files. If I have time, I'd like to bring back some simple movement in the circles, maybe using more stuff from my earlier prototypes.

My biggest takeaway is that rebuilding something step by step teaches me far more than reading a finished file. I can now explain why each function is there and what would break without it.

![screenshot](./topics/final-prototype/moodroom.png)



## Final Prototype: Journal Entry 2

This week I spent mostly debugging Moodroom instead of adding new features. I improved upon some controls (next, previous, pause), moods, uploading your own audio files, adding a second art style, auto advance… I also debugged some stuff. I’m most satisfied with moods because previously any song could be any colour. 

Instead of choosing a random color from a huge list of colors now each song will have a mood (neon or calm) and art.json will contain lists of colors for each mood. Also instead of just having circles I also implemented waves and instead of just randomly choosing a color from all of the colors I will randomly choose to draw waves or circles. I also fixed up the playlist.json to include a mood for each of the songs and updated rollScene() to take the mood so that if you pick a calm song it won’t be bright neon colors. 

Other than that, I didn’t have to change anything in draw(). There were some smaller bugs which I was able to identify by looking at the error message: In addSong() the file path was wrong since the mood parameter wasn’t specified, and in art.json there was an unnecessary level which resulted in “palette.colors is not iterable” so I investigated a bit more into how to access the colors in the json file and made the appropriate changes. When I eventually removed the part responsible for the bass effect, I forgot to remove a corresponding draw call resulting in the screen being filled with a color only. I made sure to think more carefully about what exactly I’m removing when I remove code.

This made draw() crash every frame, so I could hear the music but not see anything. I checked the methods and found that the FFT only has analyze() and waveform(). I tried to calculate the bass, but it didn’t work well, so I decided to remove it. I prefer a smaller project that works over a fancy feature that doesn’t. The art still moves, but it doesn’t respond to the song. Auto-advance had a similar problem. isPlaying() wasn’t reliable in the new p5.sound, so the next song didn’t start. Now, I count the seconds myself with deltaTime and compare them to the song’s duration(). 

The count only goes up while playing, so pausing doesn’t skip to the next song. From a user experience view, I designed it to be easy. There’s a title screen so the browser allows sound, the current song is yellow in the list, and the keys work like a real music player. Dropped songs get a random mood since they don’t have one. I learned that code that works in one version of a library can fail in another, and the console error is very helpful. I also learned that a smaller working version is better than a bigger broken one. I still find async and await a bit confusing, and I want to understand why isPlaying() didn’t work.

![screenshot](./topics/final-prototype/moodroom2.png)