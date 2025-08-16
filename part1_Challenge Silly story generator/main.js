//1. COMPLETE VARIABLE AND FUNCTION DEFINITIONS//

// Get reference to the custom name text input field
const customName = document.getElementById('customname');
// Get reference to the "Generate random story" button
const randomize = document.querySelector('.randomize');
// Get reference to the <p> element where the story will be displayed
const story = document.querySelector('.story');
// Function that picks and returns a random value from an array
function randomValueFromArray(array){
  const random = Math.floor(Math.random()*array.length);
  return array[random];
} 
// Default story template with placeholders (:insertx:, :inserty:, :insertz:)  
const storyText = "It was 94 degrees fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.";

const insertX = ["Willy the Goblin", "Big Daddy", "Father Christmas"];
const insertY = ["the soup kitchen", "Disneyland", "the White House"];
const insertZ = ["spontaneously combusted", "melted into a puddle on the sidewalk", "turned into a slug and crawled away"];
randomize.addEventListener('click', result);
// 2. EVENT LISTENER AND PARTIAL FUNCTION DEFINITION //

// When the "randomize" button is clicked, run the result() function
randomize.addEventListener('click', result);
// Function that builds and displays a new random story
function result() { 
  // If the user has typed a custom name, store it in 'name'
  if(customName.value !== '') {
    const name = customName.value;

  }
  // If the UK radio button is selected, store converted values
  if(document.getElementById("uk").checked) {
    // Convert the weight from pounds to stone and temperature from Fahrenheit to Celsius
    const weight = Math.round(300*0.0714286) + " stone";
    const temperature =  Math.round(94-32) * 5/9 + " centigrade";
    // Replace the placeholders in the story text with the converted values
    newStory = newStory.replace(/300 pounds/g, weight);
    newStory = newStory.replace(/94 degrees fahrenheit/g, temperature);    

  }}

  story.textContent = ;
  story.style.visibility = 'visible';