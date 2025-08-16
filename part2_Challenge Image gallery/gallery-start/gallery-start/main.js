// Description: The main JavaScript file for the image gallery example.
// Author: Olivier Blot-Fouche
// Date: 12 August 2025
// File: main.js

// Get references to important HTML elements
// big main image
const displayedImage = document.querySelector('.displayed-img');
// thumbnail bar
const thumbBar = document.querySelector('.thumb-bar');
// darken/lighten button
const btn = document.querySelector('button');
// overlay div
const overlay = document.querySelector('.overlay');

/* Declaring the array of image filenames */
const imageFilenames = [
  'pic1.jpg',
  'pic2.jpg',
  'pic3.jpg',
  'pic4.jpg',
  'pic5.jpg'
];
/* Declaring the alternative text for each image file */

/* Looping through images */

const newImage = document.createElement('img');
newImage.setAttribute('src', xxx);
newImage.setAttribute('alt', xxx);
thumbBar.appendChild(newImage);

/* Wiring up the Darken/Lighten button */
