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
const altTexts = {
  'pic1.jpg':'Closeup of a human eye',
  'pic2.jpg':'Rock that looks like a wave',
  'pic3.jpg':'Purple and white pansies',
  'pic4.jpg':'Section of wall from a pharoah\'s tomb',
  'pic5.jpg':'Large moth on a leaf'
};
/* Looping through images */
for (const filename of imageFilenames) {
    const newImage = document.createElement('img');
    newImage.src = `images/${filename}`;
    newImage.alt = altTexts[filename];
    thumbBar.appendChild(newImage);
    // Add event listener to change displayed image on click
    newImage.addEventListener('click', () => {
        displayedImage.src = newImage.src;
        displayedImage.alt = newImage.alt;
    });
}
const newImage = document.createElement('img');
newImage.setAttribute('src', xxx);
newImage.setAttribute('alt', xxx);
thumbBar.appendChild(newImage);

/* Wiring up the Darken/Lighten button */
btn.addEventListener('click', () => {
    if (btn.getAttribute('class') === 'dark') {
        // Change to lighten mode
        btn.setAttribute('class', 'light');
        btn.textContent = 'Lighten';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    } else {
        // Change to darken mode
        btn.setAttribute('class', 'dark');
        btn.textContent = 'Darken';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
    }
});
