// Name: Olivier Blot-Fouche
// File: main.js
// Date: 12 August 2025
// This file is part of the "Silly story generator" project.
// This project is a simple web application that generates a silly story based on user input

// 1. COMPLETE VARIABLE AND FUNCTION DEFINITIONS //

// Get reference to the custom name text input field
const customName = document.getElementById('customname');

// Get reference to the "Generate random story" button
const randomize = document.querySelector('.randomize');

// Get reference to the <p> element where the story will be displayed
const story = document.querySelector('.story');

// Function that picks and returns a random value from an array
function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

// 2. RAW TEXT STRINGS //

// Default story template with placeholders (:insertx:, :inserty:, :insertz:)
const storyText = "It was 94 degrees fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.";

// Arrays of possible values to replace placeholders in the story
const insertX = ["Willy the Goblin", "Big Daddy", "Father Christmas"];
const insertY = ["the soup kitchen", "Disneyland", "the White House"];
const insertZ = ["spontaneously combusted", "melted into a puddle on the sidewalk", "turned into a slug and crawled away"];

// 3. EVENT LISTENER AND FUNCTION DEFINITION //

// When the "randomize" button is clicked, run the result() function
randomize.addEventListener('click', result);

// 4. COMPLETE THE RESULT FUNCTION //

// Function that builds and displays a new random story
function result() {
  // Start with a copy of the base story
  let newStory = storyText;

  // Pick random values from the insert arrays
  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);

  // Replace placeholders with random values
  newStory = newStory.replace(/:insertx:/g, xItem);
  newStory = newStory.replace(/:inserty:/g, yItem);
  newStory = newStory.replace(/:insertz:/g, zItem);

  // If the user has typed a custom name, replace "Bob" with it
  if (customName.value !== '') {
    const name = customName.value;
    newStory = newStory.replace(/Bob/g, name);
  }

  // If the UK radio button is checked, convert units
  if (document.getElementById("uk").checked) {
    const weight = Math.round(300 * 0.0714286) + " stone"; // pounds → stones
    const temperature = Math.round((94 - 32) * 5 / 9) + " centigrade"; // °F → °C
    newStory = newStory.replace(/300 pounds/g, weight);
    newStory = newStory.replace(/94 degrees fahrenheit/g, temperature);
  }

  // Display the final story in the <p> element
  story.textContent = newStory;
  story.style.visibility = 'visible';
}
