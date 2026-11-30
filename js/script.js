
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
    '["N1", "Once Upon a Peaceful Day", "[\'In a land that knew not of war for many ages, where the budding lillies grew under the protection of the noble oaks, a young lad with more grit than tact received a most forboading letter. \\"Up atop the highest stairs, I hold in chains your maiden fair. Be swift, oh knight, of squire old, lest tales of cowardace for you be told.\\"\', \'He whipped in a dash for his pack and a saddle, donning his armor in case of a battle. His sword in the noonday light did gleam, from the top of his swift gelding. This lad who held a title not, rode fast and far and cast his lot. His name was charName, though none knew it well, he knew exactly the place where aid must dwell.\', \'\']", "[\'N2\', \'N5\']", "[]", "images\\\\images\\\\Scene 1 Story Start.png"],\n' +
    '["N2", "The Hut of a Goblin Most Fowl", "[\'There was but one good location, he knew, that held the answers and hidden truth. A creature of wretched and diminitive growth, whose nose was as long as his stench was gross. He lived alone in hut so queer, not even the ignoble savages drew near. But on this fatefull day, to the horrid Boblin, charName, a vist would pay.\', \'Inside the hut, where the creature dwelled, stood creeking shelves with items occult being upheld. With a cracking bang and shouting shrill lept the horrid creature ill. His face was wrinkled and he smelled of rot, as he wore only rags held up by a knot. \\"What rude and viscious manners have your kind. I would kill you, if I but had the time.\\"\', \'The creature spoke through rotted fangs, with blood of venom coursing throught his veins. The hasty charName had not time, so he threatened the thing of feeble mind. \\"We need not fight for thee to know, that I would slay thee within thy home. thy havest but one option, so bend thy knee. The ought I seek thy will provide for me.\\"\']", "[\'N3\', \'N4\']", "[]", "images\\\\Scene 2.1 Explore Boblin the Goblins Hut.png"],\n' +
    '["N3", "A Tresure Most Rare", "[\'\\"Many a tale, surely you have spun, of the fancicul treasures you have come upon. While I believe in nary a word, give me your artifacts, or face my sword.\\" The creature cowered under thinning hair, clasped his hands and wailled in despair. \\"Have mercy, oh giant, you beast so fowl. I have not more than an adventurer\'s cowl.\\"\', \'\\"But if on your travels, a lock you do see, I have an old merchant\'s skeleton key. Be it a door or a lockbox, the key just hold, and all of the contents to you will unfold. Now leave me be, and get out of my sight. You have done much harm, not to mention of fright.\\"\', \'So he took the key and tied it to a string. And around his neck it laid with a gleem.\']", "[\'N8\', \'\']", "[]", "images\\\\Scene 3 Kill Boblin the Goblin.png"],\n' +
    '["N4", "A Soldier to Face Dispair", "[\'\\"I have need of an ally, in case an ambush be sprung. Thy have known only turmoil, and with thy aid, combat can be won.\\" The beedy eyes gazed up in awe, and yellow saliva slid down his jaw. Up from his rear he did bound, grabing a cap and to his hip a quiver he bound.\', \'\\"You trully are kind, oh sir of great renown, to offer me glory, and a friend be found. I will let you neither falter nor flounder, and any foes that we face I will scour.\\"\']", "[\'N8\', \'\']", "[]", "images\\\\Scene 4 Recruit Boblin the Goblin.png"],\n' +
    '["N5", "The Lair with Wizarads of Power", "[\'In the field of the castle, in the shadow of th keep, sat an old wizard\'s lair with little company to speak. The wizards did practice their acana occult, and refined many brews and threw magical bolts. In this clearing, charName did go, to find the old man covered in robes.\', \'Unlike the stories, which was all that charName could know, the old man had company, and his cheeks were aglow. Not with magic, or of ailing from old, but from joy and wonder, allied with the eyes of a doe. He was waving his hands with the company of a girl, whose face shone of beaty, and age did not know.\', \'After a time of glourious display, the two roared with laughter at the mesmerizing display. With a quest truly dire, and the need of haste, charName spoke loudly, letting not the silence go to waste. \\"Mighty wizard, and acolyte so pure, I am need of a potion, but not one that cures\\"\', \'\\"I must face by myself a battle, and tickery infused with ire. I know not what thy tinctures can grant me, but I pray thy have what I desire.\\" The jolly old man turned stiff like a stone, then cried out the pains of a nearby crow. \\"I have some indeed, young lad, very brave. But I fear I cannot guarantee, thy life it will save.\\"\', \'He dug in his robes, in his pockets well obscured, and returned with glass filled liquids of color absurd. The first swam with colors, some bold many bland. The other seemed to be held by not even a hand. \\"These are but all that I have where I stand, now go choose quickly, the battle is at hand.\\"\']", "[\'N6\', \'N7\']", "[]", "images\\\\Scene 5 Train with the Wizards.png"],\n' +
    '["N6", "The Potion of Flight", "[\'\\"To honor the lofty that considers my plight, would be an injustice of terrible might. But be certain, oh gracious master, that I wish to take flight.\\" With a flick of his wrist and a wave of the hand, the potion took flight to where charName did stand. With the aid of great magic, for a princess so fair. He took off with great haste, to that dread fiend\'s lair.\']", "[\'N8\', \'\']", "[]", "images\\\\Scene 6 Get Flying Potion.png"],\n' +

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
let wizardName = "";
let princessName = "";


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
    console.log(data)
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

/* ===================================
   ITEM MODULE - ASHIKA
   =================================== */

/*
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
        this.element = null;
    }

    get_name() {
        return this.name;
    }

    get_image() {
        return this.image;
    }

    add_to_inventory() {
        if (inventory.some(existing => existing.name === this.name)) {
            return false;
        }

        const list = document.getElementById("inventory-list");

        if (!list) {
            console.error("Inventory list not found.");
            return false;
        }

        const entry = document.createElement("div");
        entry.className = "inventory-item";

        if (this.image) {
            const icon = document.createElement("img");
            icon.src = this.image;
            icon.alt = "";
            icon.width = 40;
            icon.height = 40;
            entry.appendChild(icon);
        }

        const label = document.createElement("span");
        label.textContent = this.name;
        entry.appendChild(label);

        list.appendChild(entry);
        inventory.push(this);

        this.element = entry;
        this.is_equipped = true;

        show_game_alert("Collected: " + this.name);
        return true;
    }

    remove_from_inventory() {
        const index = inventory.indexOf(this);

        if (index === -1) {
            return false;
        }

        inventory.splice(index, 1);

        if (this.element) {
            this.element.remove();
            this.element = null;
        }

        this.is_equipped = false;
        return true;
    }
}


/*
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
        this.is_completed = false;
        this.element = null;
    }

    get_name() {
        return this.name;
    }

    get_image() {
        return this.image;
    }

    complete() {
        if (this.is_completed) {
            return false;
        }

        if (completed_acheivements.some(
            existing => existing.name === this.name
        )) {
            return false;
        }

        const list = document.getElementById("achievement-list");

        if (!list) {
            console.error("Achievement list not found.");
            return false;
        }

        const entry = document.createElement("div");
        entry.className = "achievement-item";

        if (this.image) {
            const icon = document.createElement("img");
            icon.src = this.image;
            icon.alt = "";
            icon.width = 40;
            icon.height = 40;
            entry.appendChild(icon);
        }

        const label = document.createElement("span");
        label.textContent = this.name;
        entry.appendChild(label);

        list.appendChild(entry);
        completed_acheivements.push(this);

        this.element = entry;
        this.is_completed = true;

        show_game_alert("Achievement unlocked: " + this.name);
        return true;
    }
}


// Log Module: Adds content to history log
function updateLog(content)
{
    // Add content to log
}


/* ===================================
   ALERTS MODULE - ASHIKA
   =================================== */

function show_game_alert(message) {
    const list = document.getElementById("alerts-list");

    if (!list) {
        console.error("Alerts list not found.");
        return;
    }

    const alert = document.createElement("p");
    alert.className = "game-alert";
    alert.textContent = message;

    list.appendChild(alert);

    // Keep only the five newest alerts.
    while (list.children.length > 5) {
        list.firstElementChild.remove();
    }
}


/* ===================================
   HISTORY DISPLAY - ASHIKA
   =================================== */

function add_history_entry(content) {
    const log = document.getElementById("history-log");

    if (!log) {
        console.error("History log not found.");
        return;
    }

    const entry = document.createElement("p");
    entry.textContent = content;

    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
}

function toggle_history() {
    const panel = document.getElementById("history-panel");
    const button = document.getElementById("toggle-history");

    if (!panel) {
        return;
    }

    panel.classList.toggle("is-collapsed");

    if (button) {
        const expanded = !panel.classList.contains("is-collapsed");
        button.setAttribute("aria-expanded", String(expanded));
    }
}

function set_history_overlay(isOpen) {
    const panel = document.getElementById("history-panel");

    if (panel) {
        panel.classList.toggle("is-overlay", Boolean(isOpen));
    }
}


/* ===================================
   QTE TIMER MODULE - ASHIKA
   =================================== */

let qteInterval = null;
let qteActive = false;
let qteTimeLeft = 0;
let qteTimeoutAction = null;
let qteChoiceAction = null;

// Starts a timed choice event.
function start_qte(seconds, onTimeout, onChoice) {
    stop_qte();

    const container = document.getElementById("qte-container");
    const timer = document.getElementById("qte-timer");

    if (!container || !timer) {
        console.error("QTE elements not found.");
        return false;
    }

    qteTimeLeft = Number.isFinite(Number(seconds))
        && Number(seconds) > 0
        ? Math.ceil(Number(seconds))
        : 10;

    qteTimeoutAction = onTimeout;
    qteChoiceAction = onChoice;
    qteActive = true;

    timer.textContent = qteTimeLeft;
    container.hidden = false;

    qteInterval = setInterval(function() {
        qteTimeLeft--;

        timer.textContent = qteTimeLeft;

        if (qteTimeLeft <= 0) {
            const timeoutAction = qteTimeoutAction;

            stop_qte();

            show_game_alert("Time is up!");
            add_history_entry("The timed choice expired.");

            // Lerik's story logic can provide the consequence.
            if (typeof timeoutAction === "function") {
                timeoutAction();
            }
        }
    }, 1000);

    return true;
}

// Stops the timer and hides the popup.
function stop_qte() {
    if (qteInterval !== null) {
        clearInterval(qteInterval);
        qteInterval = null;
    }

    qteActive = false;
    qteTimeoutAction = null;
    qteChoiceAction = null;

    const container = document.getElementById("qte-container");

    if (container) {
        container.hidden = true;
    }
}

// Handles a choice made before time runs out.
function choose_qte(choiceNumber) {
    if (!qteActive) {
        return false;
    }

    const choiceAction = qteChoiceAction;

    stop_qte();

    if (typeof choiceAction === "function") {
        choiceAction(choiceNumber);
    }

    return true;
}


/* ===================================
   EVENT LISTENERS - ASHIKA
   =================================== */

function initialize_ashika_modules() {
    const historyButton = document.getElementById("toggle-history");
    const historyPanel = document.getElementById("history-panel");

    if (historyButton && historyPanel) {
        historyButton.setAttribute("aria-expanded", "true");
        historyButton.addEventListener("click", toggle_history);
    }

    const choiceOne = document.getElementById("choice-one");
    const choiceTwo = document.getElementById("choice-two");

    if (choiceOne) {
        choiceOne.addEventListener("click", function() {
            choose_qte(1);
        });
    }

    if (choiceTwo) {
        choiceTwo.addEventListener("click", function() {
            choose_qte(2);
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initialize_ashika_modules
    );
} else {
    initialize_ashika_modules();
}


// ===================================
// USER INPUT MODULE - KRISTINA
// ===================================

// Get references to the HTML elements
const characterNameInput = document.getElementById("character-name");
const princessNameInput = document.getElementById("princess-name");
const wizardNameInput = document.getElementById("wizard-name");
const beginButton = document.getElementById("begin-adventure");
const welcomeOverlay = document.getElementById("welcome-overlay");
const nameError = document.getElementById("name-error");

// Listen for the player to click Begin Adventure
beginButton.addEventListener("click", function() {
    // Get the name entered by the player
    characterName = characterNameInput.value.trim();
    princessName = princessNameInput.value.trim();
    wizardName = wizardNameInput.value.trim();

    //Create array for the character names
    const characterNames = [characterName, princessName, wizardName];

    // Create array for the character roles
    const characterRoles = ["Adventurer", "Princess", "Wizard"];

     // Require at least one letter or number in the character name (validate before looping through the three names)
    const namePattern = /[a-zA-Z0-9]/;

    //loop through the array to 
    for (let i = 0; i < characterNames.length; i++) {

         // Check whether the name is empty
        if (characterNames[i] === "") {
        nameError.textContent = "Please enter a name for the " + characterRoles[i] + ".";
        return;
        }

      // Check that the name contains at least one letter or number
        if (!namePattern.test(characterNames[i])) {
        nameError.textContent = "The " + characterRoles[i]+"'s name must contain at least one letter or number.";
        return;
        }

}

   

   

  

    // Clear any previous error message
    nameError.textContent = "";

    console.log("Welcome, " + characterName + "!");

    // Hide the welcome overlay after successful validation
    welcomeOverlay.style.display = "none";
});

// Allow the player to press Enter to begin
welcomeOverlay.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        beginButton.click();
    }
});

// ===================================
// PROGRESS BAR MODULE - KRISTINA
// ===================================

// Get references to the HTML elements
const progressBar = document.getElementById("story-progress");
const progressFraction = document.getElementById("progress-fraction");
const progressMessage = document.getElementById("progress-message");


// Track the player's progress
let currentStage = 1;
const totalStages = 7;

// Update the progress bar and percentage
function updateProgress() {
    progressBar.value = currentStage;
    progressFraction.textContent = currentStage + "/" + totalStages;

     if (currentStage === totalStages) {
        progressMessage.textContent = characterName + ", your adventure is Complete!";

            } else {
                progressMessage.textContent = "";
            }
}

// Advance the player's progress by one stage
function advanceProgress() {
    currentStage = Math.min(currentStage + 1, totalStages);
    updateProgress();

   
}



main();
