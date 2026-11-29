/*
Ashika Negi, Kristina Solloway, Lerik Hickman
Purpose: Handle all logic to facilitate a visual novel
    and associated features
Last updated by: Lerik Hickman
Date: 11/22/2026
*/

// Big ugly beast (simulated JSON data)
const DATA = '{' +
    '"nodes": [' +
    '' +
    ']' +
'}';

// Global constants
const TOTAL_ACHIEVEMENTS = 5;

// Global variables (mostly for getting HTML elements)
let inventory = [];
let completedAcheivements = [];
let currentNode = {};
let storyIndex = 0;

// User Input Module - Kristina
let characterName = "";


// This function is called once the file loads. Anything that needs
//     to run before the user interacts with the site gets put here
function main()
{
    currentNode = getNode("N1");
    if (currentNode == "")
    {
        alert("ERROR: Story could not be loaded.");
    }
    else
    {
        currentNode.expandNode();
    }
}

/*
Story Module: Holds classes. functions, and event handlers for
    main story content and website functionality.
*/
/*
Story class: Manages story object data
Params:
name: Short string to identify the node. Lead with N# for readability
content: Array of strings for story content. Array in case too much
    to fit on one page
pointers: Array of StoryNodes that this object leads to
special: String corresponding to type of special action. Null if none
image: !!!Not yet implemented!!! String location of image


GET DATA USING METHODS NOT VARIABLE ACCESSES

Methods:
getName() Returns the name of the node
getContent() Returns array of strings of story content
getSpecial() Rturns name of special event this node requires
getImage() !!!NOT YET IMPLEMENTED!!! Returns location of image as string
expandNode() Moves node from a small lower section to the main section
clear() Deletes self from HTML
*/
class StoryNode
{
    // Initializes/constructs the instance's variables
    constructor(name, content, pointers, special)
    {
        // Sets object variables equal to the arguments
        this.name = name; // Name of the node
        this.content = content; // Story text content
        this.pointers = [getNode(pointers[0], getNode(pointers[1]))]; // Array of StoryNodes this node leads to
        this.special = special; // String name of special action
        //this.image = image; placeholder for when we add images
    }

    // Gets the name of the node
    getName()
    {
        return this.name;
    }
    
    // Gets the story content array of the node
    getContent()
    {
        return this.content;
    }

    // Gets the nodes this node leads to
    getPointers()
    {
        return this.pointers;
    }

    // Gets the string of a special functionality of the node
    getSpecial()
    {
        return this.special;
    }

    // Gets the path to the image for the node
    getImage()
    {
        //return this.image;
    }

    // Controls logic for transfering the node from a small selection option to
    //      the main active node
    expandNode()
    {
        // Adds self to activeNode

        // Adds self.image to html

        // Calls update story
    }

    // Removes self from HTML elemnts
    clearNode()
    {
        // If active, remove from main slot

        // Else, remove all content from small selection options
    }
}


// Updates main node to clicked node
function switchNode()
{
    // gets current active node
    // compares clicked node with pointers
    // delete main and non-clicked node
    // expand clicked node
    // checks for special events. check null first since most nodes don't have a special event
}


// Updates story text
function updateStory()
{
    let content = activeNode.getContent();
    // input validation
    if (storyIndex === content.length)
    {
        // Hide continue button
        return;
    }

    // Set innerHTML to content[++i]
    if (storyIndex === content.length - 1)
    {
        // Hide continue button
        return;
    }
}


// Creates StoryNodes from JSON
function getNode(targetNode)
{
    let node = {}; // returns the node
    // Get array of JSON arrays that hold the data for individual nodes
    let data = JSON.parse(DATA);

    // Bail out for no selected node. Used for ending nodes
    if (targetNode === "")
    {
        return;
    }

    // Seach for the desired node and return it if found
    for (let i = 0; i < data.nodes.length; i++)
    {
        if (data.nodes[i][0] === targetNode)
        {
            node = new StoryNode(data.nodes[i][1], data.nodes[i][2],
                data.nodes[i][3], data.nodes[i][4]);
            return node;
        }
    }
    
    // If no node is found, return null
    return "";
    
}


// Remember delayed event and play a sound here

// Item Module: manages each item
/*
Item Class: contains data of itmes
:Params:
name: String name of the item
image: String of location of the small icon for the item

Methods:
getName() Returns name of the item
getImage() Returns the string of the location fo the image
addToInventory() Adds item to HMTL, sets is_equipped to true, and add
    to inventory
removeFromInventory() Deletes self from HTML
*/
class item
{
    constructor(name, image)
    {
        this.name = name;
        this.image = image;
        this.is_equipped = false;
    }
}

// Achievement Module: Tracks achievements
/*
Item Class: contains data and methods of achievements
:Params:
name: String name of the achievement
image: String of location of the small icon for the achievement

Methods:
getName() Returns name of the achievement
getImage() Returns the string of the location fo the achievement
complete() Adds achievement to HMTL, sets is_completed to true,
    and add to completed_achievements
*/
class achievements
{
    constructor(name, image)
    {
        this.name = name;
        this.image = image;
        this.is_equipped = false;
    }
}

// Log Module: Adds content to history log
function updateLog(content)
{
    // Add content to log
}


// ===================================
// USER INPUT MODULE - KRISTINA
// ===================================

// Get references to the HTML elements
const nameInput = document.getElementById("character-name");
const beginButton = document.getElementById("begin-adventure");
const welcomeOverlay = document.getElementById("welcome-overlay");
const nameError = document.getElementById("name-error");

// Listen for the player to click Begin Adventure
beginButton.addEventListener("click", function() {
    // Get the name entered by the player
    characterName = nameInput.value.trim();
    // Require at least one letter or number in the character name
    const namePattern = /[a-zA-Z0-9]/;

    // Check whether the name is empty
    if (characterName === "") {
        nameError.textContent = "Please enter a character name.";
        return;
    }

    // Check that the name contains at least one letter or number
    if (!namePattern.test(characterName)) {
        nameError.textContent = "Your name must contain at least one letter or number.";
        return;
    }

    // Clear any previous error message
    nameError.textContent = "";

    console.log("Welcome, " + characterName + "!");

    // Hide the welcome overlay after successful validation
    welcomeOverlay.style.display = "none";
});

// Allow the player to press Enter to begin
nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        beginButton.click();
    }
});

// ===================================
// PROGRESS BAR MODULE - KRISTINA
// ===================================

// Get references to the HTML elements
const progressBar = document.getElementById("story-progress");
const progressPercentage = document.getElementById("progress-percentage");

// Track the player's progress
let storyProgress = 0;

// Update the progress bar and percentage
function updateProgress() {
    progressBar.value = storyProgress;
    progressPercentage.textContent = storyProgress + "%";
}

// Advance the player's progress by one stage
function advanceProgress() {
    storyProgress = Math.min(storyProgress + 25, 100);
    updateProgress();
}



main()