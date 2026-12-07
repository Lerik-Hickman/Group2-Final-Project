/*
Ashika Negi, Kristina Solloway, Lerik Hickman
Purpose: Handle all logic to facilitate a visual novel
    and associated features
Last updated by: Lerik Hickman
Date: 11/29/2026
*/

// Big ugly beast (simulated JSON data)
const DATA = '{\n' +
    '"nodes": [\n' + // number, name, content, pointers, special, image, animation, achievement
    '["N1", "Once Upon a Peaceful Day", [\"In a land that knew not of war for many ages, where the budding lillies grew under the protection of the noble oaks, a young lad with more grit than tact received a most forboading letter. \\"Up atop the highest stairs, I hold in chains your maiden fair. Be swift, oh knight, of squire old, lest tales of cowardace for you be told.\\"\", \"He whipped in a dash for his pack and a saddle, donning his armor in case of a battle. His sword in the noonday light did gleam, from the top of his swift gelding. This lad who held a title not, rode fast and far and cast his lot. His name was charName, though none knew it well, he knew exactly the place where aid must dwell.\"], [\"N2\", \"N5\"], "", "images\\\\scenes\\\\Scene 1 Story Start.png", "scene-1", ""],\n' +
    '["N2", "The Hut of a Goblin Most Fowl", [\"There was but one good location, he knew, that held the answers and hidden truth. A creature of wretched and diminitive growth, whose nose was as long as his stench was gross. He lived alone in hut so queer, not even the ignoble savages drew near. But on this fatefull day, to the horrid Boblin, charName, a vist would pay.\", \"Inside the hut, where the creature dwelled, stood creeking shelves with items occult being upheld. With a cracking bang and shouting shrill lept the horrid creature ill. His face was wrinkled and he smelled of rot, as he wore only rags held up by a knot. \\"What rude and viscious manners have your kind. I would kill you, if I but had the time.\\"\", \"The creature spoke through rotted fangs, with blood of venom coursing throught his veins. The hasty charName had not time, so he threatened the thing of feeble mind. \\"We need not fight for thee to know, that I would slay thee within thy home. thy havest but one option, so bend thy knee. The ought I seek thy will provide for me.\\"\"], [\"N3\", \"N4\"], "", "images\\\\scenes\\\\Scene 2 Explore Boblin the Goblins Hut.png", "scene-2", ""],\n' +
    '["N3", "A Tresure Most Rare", [\"\\"Many a tale, surely you have spun, of the fancicul treasures you have come upon. While I believe in nary a word, give me your artifacts, or face my sword.\\" The creature cowered under thinning hair, clasped his hands and wailled in despair. \\"Have mercy, oh giant, you beast so fowl. I have not more than an adventurer\'s cowl.\\"\", \"\\"But if on your travels, a lock you do see, I have an old merchant\'s skeleton key. Be it a door or a lockbox, the key just hold, and all of the contents to you will unfold. Now leave me be, and get out of my sight. You have done much harm, not to mention of fright.\\"\", \"So he took the key and tied it to a string. And around his neck it laid with a gleem.\"], [\"N8\", \"\"], {\"addItem\": [\"skeleton_key\", \"images\\\\items\\\\skeleton_key.png\"]}, \"images\\\\scenes\\\\Scene 3 Kill Boblin the Goblin.png\", \"scene-3\", ""],\n' +
    '["N4", "A Soldier to Face Dispair", [\"\\"I have need of an ally, in case an ambush be sprung. Thy have known only turmoil, and with thy aid, combat can be won.\\" The beedy eyes gazed up in awe, and yellow saliva slid down his jaw. Up from his rear he did bound, grabing a cap and to his hip a quiver he bound.\", \"\\"You trully are kind, oh sir of great renown, to offer me glory, and a friend be found. I will let you neither falter nor flounder, and any foes that we face I will scour.\\"\"], [\"N8\", \"\"], {\"addItem\": [\"boblin\", \"images\\\\items\\\\boblin.png\"]}, "images\\\\scenes\\\\Scene 4 Recruit Boblin the Goblin.png", "scene-4", ""],\n' +
    '["N5", "The Lair with Wizarads of Power", [\"In the field of the castle, in the shadow of th keep, sat an old wizard\'s lair with little company to speak. The wizards did practice their acana occult, and refined many brews and threw magical bolts. In this clearing, charName did go, to find the old man covered in robes.\", \"Unlike the stories, which was all that charName could know, the old man had company, and his cheeks were aglow. Not with magic, or of ailing from old, but from joy and wonder, allied with the eyes of a doe. He was waving his hands with the company of a girl, whose face shone of beaty, and age did not know.\", \"After a time of glourious display, the two roared with laughter at the mesmerizing display. With a quest truly dire, and the need of haste, charName spoke loudly, letting not the silence go to waste. \\"Mighty wizard, and acolyte so pure, I am need of a potion, but not one that cures\\"\", \"\\"I must face by myself a battle, and tickery infused with ire. I know not what thy tinctures can grant me, but I pray thy have what I desire.\\" The jolly old man turned stiff like a stone, then cried out the pains of a nearby crow. \\"I have some indeed, young lad, very brave. But I fear I cannot guarantee, thy life it will save.\\"\", \"He dug in his robes, in his pockets well obscured, and returned with glass filled liquids of color absurd. The first swam with colors, some bold many bland. The other seemed to be held by not even a hand. \\"These are but all that I have where I stand, now go choose quickly, the battle is at hand.\\"\"], [\"N6\", \"N7\"], "", "images\\\\scenes\\\\Scene 5 Train with the Wizards.png", "scene-5", ""],\n' +
    '["N6", "The Potion of Flight", [\"\\"To honor the lofty that considers my plight, would be an injustice of terrible might. But be certain, oh gracious master, that I wish to take flight.\\" With a flick of his wrist and a wave of the hand, the potion took flight to where charName did stand. With the aid of great magic, for a princess so fair. He took off with great haste, to that dread fiend\'s lair.\"], [\"N8\", \"\"], {\"addItem\": [\"flight_potion\", \"images\\\\items\\\\flight_potion.png\"]}, "images\\\\scenes\\\\Scene 6 Get Flying Potion.png", "scene-6", ""],\n' +
    '["N7", "The Potion of Might", [\"\\"I thank thee for thy kindness, and thank thee for might. I must choose the one with colors that change in my sight.\\" The old man grinned, then bent with a bow. \\"A noble choice, young lad. Go, save that princess. Be glad.\\" charName knew not how the wizard knew of the princess, nor how he could think of being glad, but he accepted the potion, and left to the path.\"], [\"N8\", \"\"], {\"addItem\": [\"might_potion\", \"images\\\\items\\\\might_potion.png\"]}, "images\\\\scenes\\\\Scene 7 Get Might Potion.png", "scene-7", ""],\n' +
    '["N8", "To the Tower", [\"At the foot of a hill, with mauve clouds in the sky, stood tall a stone castle, three castles in height. Across a great bridge, with braziers alight, echo wails of the dead, and snarls of spite. Behind those great walls of a stalwart stone make, hid a maiden with blonde hair, and the eyes of a lake.\", \"A man of mid wit, and does not death wish, would never enter such a bastian of terrible befit. But for a lass so pure, a brave man must reach that top door. The only query remaining, is the path to which his future is containing\"], [\"N9\", \"N10\"], "", "images\\\\scenes\\\\Scene 8 Arrive at the Tower.png", "scene-8", ""],\n' +
    '["N9", "Fight Through the Garrison", [\"With a crash like a storm and a flash of a blade, charName did cut through the wretched fray. Though on the stairs of a tower so high, charName faced an ambush of foes so dire.\", \"With corpses now live surounding on all sides, he had but a moment to find a way out alive.\"], [\"N12\", \"N14\"], {\"determineNode\": [[\"might_potion\", 0], [\"boblin\", 0]], \"addItemFlag\": [\"survivedSkeletons\", [\"boblin\", \"might_potion\"]]}, "images\\\\scenes\\\\Scene 9 Traverse the Stairs and Fight Undead.png", "scene-9", ""],\n' +
    '["N10", "Climb Up the Bulwarks", [[\"Up from the pebbles, and up from the dirt, charName did climb as though for sport. He rushed up the blocks and rushed to the heights, till his grip gave way, oh what a terrible sight. But with great luck his life was spared, when a firm rock, his key ensared. He grabed onto the rock and the key \'fore he fell. And up to that tower he went just as well.\"], [\"Approaching the crumbling structure of defense, it is clear that what is best is to avoid the suspense. A battle would aid not, nor a sword to the throat, thus it is ideal to ascend that which lays beyond the moat.\"]], [\"N12\", \"N11\"], {\"determineNode\": [\"flight_potion\", 0], \"determineContentByItem\": [[\"flight_potion\", 1]]}, "images\\\\scenes\\\\Scene 10 Climb the Outside of the Tower.png", "scene-10", ""],\n' +
    '["N11", "Fall Into Doom", [\"Up from the pebbles, and up from the dirt, charName did climb as though for sport. He rushed up the blocks and rushed to the heights, till his grip gave way, oh what a terrible sight. In no more than a second he was flat on the ground, wtih head no thicker than the band of a crown. His journey did end, in no grand display.\"], [\"\", \"\"], "", "images\\\\scenes\\\\Scene 11 Fall Off the Tower.png", "scene-11", "Die Falling"],\n' +
    '["N12", "Reach the Tower Top", [[\"After that challenge, which charName faced with much courage, he met face-to-face with the escence of scourge. His face was twisted like a wisened old oak, and his voice sound of grinding whenever he spoke. \\"Thee are too late, thee bratty young fool. For I need but thy soul to infuse in my tool.\\"\", \"\\"thee thought her life sacred, her essence so pure. But it can\'t hold a spell with a sterngth so poor. So give me thy life, thy wretched young lad, for here in my presence thy\'ll surely be had.\\" Behind the wretched old man, feet bound in chains and fetered of hands, was the maiden so fair, of whom must be saved, and chest bound in leather, with loot to be claimed.\"], [\"In his moment of need, he acted as lightning, and swung his blade with a power so frightening. If another soul had seen the sight, they narily could describe the feats of might.\", \"He crushed through the skulls of his undead foes, and cleft in twain their animated bones. The stairs did fracture and his overswing, and the walls were left with marks so harrowing.\"], [\"As the bones of his foes did rattle, he called for his ally for aid in battle. The two rugged heroes, one sickly, one fair, fought side by side in this deathly affair. As though a great flood, made all up of bone, did crash down upon that great ugly stone, the bodies once lifeless that gained life again, where returned to their order as though they were slain.\"]], [\"N13\", \"N15\"], {"determineContentByItem": [["might_potion", 1], ["boblin", 2], ["allEnd", 0]]}, "images\\\\scenes\\\\Scene 12 Arrive at the Top of the Tower.png", "scene-12", ""],\n' +
    '["N13", "Fight the Sorcerer", [[\"By the force of will so grand, charName took on the foe with sword in hand. \\"Oh, wretched fool, thee can\'t kill me,\\" said the vile, wretched man. With a flash of purple and a blinding light, thus off kicked that final fight.\"], [\"With strength unmatched and courage strong, charName did charge at the dreadful one. Magic was flung at charName with malice, but he deflected the blow without even wavering his balance. In not much time was the wizard dispatched, in a single blow his head was detached.\"], [\"With a shout of grain pain and the stench of burnt hair, charName\'s new ally was no longer there. In but a second, had the ally been slain, and in but a second the wizard was same. charName lept from his spot, and plunging his sword, carved into the heart and that ancient dark lord.\", \"Down with an anguished cry, and the fading of eyes, no mournful soul, at his death did cry.\"]], [\"N14\", \"N16\"], {\"determineNode\": [[\"might_potion\", 1], [\"boblin\", 1]], \"determineContentByItem\": [[\"might_potion\", 1], [\"boblin\", 2], [\"allStart\", 0]]}, "images\\\\scenes\\\\Scene 13 Fight the Necromancer.png", "scene-13", ""],\n' +
    '["N14", "Face Death", [[\"With a valiant effort, and a bloody display, charName did fight for ten men that day. But spear through the heart and a sword to the head, brought low that young man who lay pitifly dead. What happened to the maiden, not a soul did know. But land did rot, till the people were ate by crows.\"], [\"With a quick dash, the blast he nearly escaped, but he had not a leg, and he knew surely his fate. His rush for revenge and his haste for the flight, was the last mistake he made before losing his life.\"]], [\"\", \"\"], {\"determineContentByFlag\": [[\"survivedSkeletons\", false, 0], [\"survivedSorcerer\", false, 1]]}, "images\\\\scenes\\\\Scene 14 Die Fighting.png", "scene-14", "Die Fighting"],\n' +
    '["N15", "Succumb to Greed", [\"I came not for violence, so spare me the fight. I came only for treasure and riches delight. What you have in that chest would satisfy me. Then I would tell others, you had already been beat. I keep my gold, and you keep your life. Before the forces of the king amount a great fight\\"\", \"The brutal old mage, without guile or grit, steped to the side and threw not a fit. \\"Take, young knight, and be on your way. For a fight is the last thing I want on this day.\\"\"], [\"N17\", \"N18\"], {\"determineNode\": [[\"skeleton_key\", 0]]}, "images\\\\scenes\\\\Scene 15 Forget the Princess, Get the Treasure.png", "scene-15", "The Treasure of Ages"],\n' +
    '["N16", "Return with the Maiden", [\"Removing her feters and tending her wounds, charName did save that darling who swooned, \\"Oh great knight! Oh noble a Sir! Oh great power I surely observed. To what end and thee have tested thy fate? Surely it was for more than merely my sake.\\"\", \"\\"Oh precious maiden, if truth I do tell. I rescued thy life cause I fell under thy spell. For many a year I have seen thy beauty. Oh the anguish at thy taking is what this man did to me.\\"\", \"\\"You saved not my life, but if honor be kept. I will ensure that your house will be swept. And you stomach be full, if I do have my say. Only say the word, and I would wed you today\\"\", \"So off the two lovers did ride on that steed. Off to the home that held them indeed. From their life to their death never did their gaze wander, and after many childer their love did grow fonder.\", \"So fret not the fate and hasty young knight, for in battle he was tested, and rewarded that night.\"], [\"\", \"\"], "", "images\\\\scenes\\\\Scene 16 Rescue the Princess.png", "scene-16", "Save the Princess"],\n' +
    '["N17", "The Treasure of Ages", [\"charName took the great chest and took his skeleton key, and saw mountains of jewels accented by gold. It was not a day of heroic might, it was a day of greed and a cowardly night.\", \"He went home rich, and with mournful gaze, the princess was kept chained for all of her days.\"], [\"\", \"\"], "", "images\\\\scenes\\\\Scene 17 Treasure.png", "scene-17", "Treasure of the Ages"],\n' +
    '["N18", "Return Empty Handed", [\"With great greed and a hand full of crate, the young knight turned way from his fate. He abondoned the princess and went home with glee. Until, he had realized, he had not a key.\"], [\"\", \"\"], "", "images\\\\scenes\\\\Scene 18 No Maidens, No Treasure.png", "scene-18", "No Maidens, no Treasure"]\n' +
    '],\n' +
    '"items": [\n' + // name, image
    '["skeleton_key", "images\\\\items\\\\skeleton_key"],\n' +
    '["boblin", "images\\\\items\\\\boblin"],\n' +
    '["might_potion", "images\\\\items\\\\might_potion"],\n' +
    '["flight_potion", "images\\\\items\\\\flight_potion"]\n' +
    '],\n' +
    '"achievements": [\n' + // name, image
    '["Die Fighting", "images\\\\achievements\\\\die_fighting"],\n' +
    '["Die Falling", "images\\\\achievements\\\\die_falling"],\n' +
    '["Save the Princess", "images\\\\achievements\\\\save_princess"],\n' +
    '["The Treasure of Ages", "images\\\\achievements\\\\treasure_of_ages"],\n' +
    '["No Maidens, no Treasure", "images\\\\achievements\\\\no_maidens_no_treasure"]\n' +
    ']\n' +
'}';

// N10 has a QTE

// Global constants
const TOTAL_ACHIEVEMENTS = 5;
const STORY_PARAGRAPH = document.getElementById("story-paragraph");
const CHOICE_ONE = document.getElementById("choice-one");
const CHOICE_TWO = document.getElementById("choice-two");
const CONTINUE_BUTTON = document.getElementById("continue-button");
const STORY_IMAGE = document.getElementById("story-image");
const BUTTON_DIV = document.getElementById("choices")
const ALERT_LIST = document.getElementById("alerts-list");
const data = JSON.parse(DATA);


// Global variables
let inventory = [];
let completedAchievements = [];
let currentNode = {};
let createdNodes = [];
let createdItems = [];
let createdAchievements = [];
let isCompleted = false;
let storyFlags = [];


// User Input Module - Kristina
let characterName = "";
let wizardName = "";
let princessName = "";


// This function is called once the file loads. Anything that needs
//     to run before the user interacts with the site gets put here
function main()
{
    // Get cookie
    let saveCookie = document.cookie.split("; ");
    let cookieCurrentNode = "";
    let cookieAchievements = [];
    let cookieItems = [];
    for (let i = 0; i < saveCookie.length; i++)
    {
        console.log(saveCookie[i])
        console.log(saveCookie[i].startsWith("completedAchievements"));
        // if (saveCookie[i].startsWith("currentNode"))
        // {
        //     console.log(saveCookie[i].split("=")[1])
        //     cookieCurrentNode = saveCookie[i].split("=")[1];
        // }
        if (saveCookie[i].startsWith("completedAchievements")) // re-add else-if
        {
            try
            {
                let achievementCookie = saveCookie[i].split("=");
                console.log(achievementCookie)
                achievementCookie = achievementCookie[1].split(",");
                console.log(achievementCookie)
                for (let j = 0; j < achievementCookie.length; j++)
                {
                    console.log("achievement check: " + achievementCookie[j])
                    cookieAchievements.push(achievementCookie[j]);
                }
            }
            catch
            {
                console.log("No achievement cookies");
            }
        }
        else if (saveCookie[i].startsWith("items"))
        {
            try
            {
                let itemCookie = saveCookie[i].split("=");
                itemCookie = itemCookie[1].split(",");
                for (let j = 0; j < itemCookie.length; j++)
                {
                    cookieItems.push(itemCookie[j]);
                }
            }
            catch
            {
                console.log("No item cookies");
            }
        }
    }

    console.log(cookieAchievements)
    if (cookieCurrentNode)
    {
       currentNode = getNode(cookieCurrentNode);
    }
    else
    {
        // Sets current node to first node
        currentNode = getNode("N1");
        console.log(currentNode)
    }
    
    // Input validation
    if (currentNode == "")
    {
        alert("ERROR: Story could not be loaded.");
    }
    else
    {
        // Populate HMTL with first node
        currentNode.expandNode();
    }
    
    // Creates Items
    getItems(cookieItems);

    // Creates Achievements
    getAchievements(cookieAchievements);
}


// Creates StoryNodes from JSON
function getNode(targetNode)
{
    let node = {}; // returns the node
    // Get array of JSON arrays that hold the data for individual nodes
    let isCreated = false;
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
            // If the node already exists, return the existing node instead of making a new one
            for (let j = 0; j < createdNodes.length; j++)
            {
                if (createdNodes[j].number == targetNode)
                {
                    return createdNodes[j];
                }
            }
            node = new StoryNode(data.nodes[i][0], data.nodes[i][1], data.nodes[i][2],
            data.nodes[i][3], data.nodes[i][4], data.nodes[i][5], data.nodes[i][6], data.nodes[i][7]);
            createdNodes.push(node); 
            console.log(node)
            return node;
        }
    }
    
    // If no node is found, return
    return;   
}

function getItems(saveCookie)
{
    // If items aren't created, create them
    if (createdItems.length === 0)
    {
        // Get item JSON
        let items = data.items;
        // Construct items
        for (let i = 0; i < items.length; i++)
        {
            createdItems.push(new Item(items[i][0], items[i][1]))
        }
        console.log(createdItems)
    }

    // Set items according to cookie
    for (let i = 0; i < saveCookie.length; i++)
    {
        for (let j = 0; j < createdItems.length; j++)
        {
            if (createdItems[j].getName() === saveCookie[i])
            {
                createdItems[j].addToInventory();
            }
        }
    }
}

function getAchievements(saveCookie)
{
    console.log(saveCookie)
    // If achievements aren't created, create them
    if (createdAchievements.length === 0)
    {
        console.log("hello")
       // Get achievement JSON
        let achievements = data.achievements;
        // Construct achievements
        for (let i = 0; i < achievements.length; i++)
        {
            createdAchievements.push(new Achievement(achievements[i][0], achievements[i][1]));
        }
        console.log(createdAchievements)
    }

    // Set achievements according to cookie
    for (let i = 0; i < saveCookie.length; i++)
    {
        for (let j = 0; j < createdAchievements.length; j++)
        {
            console.log("Loop " + j + " save cookie " + saveCookie[i] + " created achievement " + createdAchievements[j].getName())
            if (createdAchievements[j].getName() === saveCookie[i])
            {
                createdAchievements[j].complete();
            }
        }
    }
}


// Saves before user leaves
window.addEventListener("pagehide", () => {saveGame()});

function saveGame()
{
    // Clear old cookie
    document.cookie = "currentNode=; completedAchievements=; items=; expires=Thu, 01 Jan 1970 00:00:00";
    let i

    // Get list of completed achievement names
    let achievements = "";
    for (i = 0; i < completedAchievements.length - 1; i++) // length - 1 because commas
    {
        achievements = achievements + completedAchievements[i].getName() + ",";
    }
    // Get final name without comma
    if (completedAchievements.length > 0)
    {
        achievements = achievements + completedAchievements[i].getName(); 
    }
    console.log("Achievement String: " + achievements) 

    // Get list of current items
    let items = "";
    for (i = 0; i < inventory.length - 1; i++) // length - 1 because commas
    {
        item = items + inventory[i].getName() + ",";
    }
    // Get final name without comma
    if (inventory.length > 0)
    {
        items = items + inventory[i].getName(); 
    }
    console.log("Items String: " + achievements) 

    // Save cookie
    document.cookie = "currentNode=" + currentNode.getNumber() + "; max-age=604800";
    document.cookie = "items=" + items + "; max-age=604800";
    document.cookie = "completedAchievements=" + achievements + "; max-age=604800"; // Saves for one week
    console.log(document.cookie);
}

/*
==============================================================
Story Module: Holds classes. functions, and event handlers for
    main story content and website functionality.
    - Lerik
==============================================================
*/
/*
Story class: Manages story object data
Params:
number: Short string formated as N# (e.g. N1)
name: Short string to identify the node. Lead with N# for readability
content: Array of strings for story content. Array in case too much
    to fit on one page
pointers: Array of StoryNodes that this object leads to
special: String corresponding to type of special action. Null if none
image: Static image for use in progression buttons
animation: Dictionary key to an animation from animations.js
storyIndex: Index of array of next item from content to diaplay


GET DATA USING METHODS NOT VARIABLE ACCESSES

Methods:
getName() Returns the name of the node
getContent() Returns array of strings of story content
getSpecial() Returns name of special event this node requires
getImage() Returns path of static image
getAnimation() Returns animation key
expandNode() Moves node from a small lower section to the main section
clear() Deletes self from HTML
specialAction() Performs a special action, if any
*/
class StoryNode
{
    // Initializes/constructs the instance's variables
    constructor(number, name, content, pointers, special, imagePath, animation, achievement)
    {
        // Sets object variables equal to the arguments
        this.number = number;
        this.name = name; // Name of the node
        this.content = content; // Story text content
        this.pointers = [getNode(pointers[0]), getNode(pointers[1])]; // Array of StoryNodes this node leads to
        this.special = special; // String name of special action
        this.image = imagePath;
        this.animation = animation;
        this.achievement = achievement;
        this.storyIndex = 0;
    }

    // Gets the number ID of the node
    getNumber()
    {
        return this.number;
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
        return this.image;
    }

    // Gets the key for the animation for the node
    getAnimation()
    {
        return this.animation;
    }

    // Controls logic for transfering the node from a small selection option to
    //      the main active node
    expandNode()
    {
        // Reset progression buttons
        BUTTON_DIV.style.gridTemplateColumns = "1fr 1fr";
        CHOICE_ONE.style.visibility = "hidden";
        CHOICE_TWO.style.visibility = "hidden";
        CHOICE_ONE.style.display = "block";
        CHOICE_TWO.style.display = "block";

        // checks for special events. Each node can have multiple
        console.log(this.special)
        if (this.special.determineNode)
        {
            this.determineNodeByItem(this.special.determineNode);
        }
        if (this.special.addItem)
        {
            this.addItem(this.special.addItem);
        }
        if (this.special.addItemFlag)
        {
            this.addItemFlag(this.special.addItemFlag);
        }
        if (this.special.determineContentByItem)
        {
            this.determineContentByItem(this.special.determineContentByItem);
        }
        else if (this.special.determineContentByFlag)
        {
            this.determineContentByFlag(this.special.determineContentByFlag);
        }

        // Adds self to currentNode
        currentNode = this; 

        // Reset story index
        this.storyIndex = 0;

        // Adds animation to html
        playAnimation(this.animation);

        // Update progress bar
        advanceProgress();

        // Calls update story
        this.updateStory();
    }


    // Updates story text
    updateStory()
    {
        // Resets story if story is completed
        if (isCompleted)
        {
            for (let i = 0; i < createdAchievements.length; i++)
            {
                reset();
                if (this.achievement === createdAchievements[i].getName())
                {
                    createdAchievements[i].complete();
                }
            }
            return;
        }
        // input validation
        if (this.storyIndex >= this.content.length)
        {
            CONTINUE_BUTTON.style.visibility = "hidden";
            return;
        }

        // Make button appear again if necessary
        if (this.content.length > 1 && this.storyIndex === 0)
        {
            CONTINUE_BUTTON.style.visibility = "visible";
        }

        // Set innerHTML to next block of story content
        console.log(this.content[this.storyIndex])
        STORY_PARAGRAPH.innerHTML = this.content[this.storyIndex].replace("charName", characterName);

        
       
        if (this.storyIndex === this.content.length - 1)
        {
            // Hide Button if no more story
            CONTINUE_BUTTON.style.visibility = "hidden";

            // Enable story progression buttons
            if (this.pointers[0] && this.pointers[1])
            {
                this.dualNodeDisplay();
            }
            else if (!this.pointers[0] && !this.pointers[1])
            {
                this.endNodeDisplay();
            }
            else
            {
                this.singleNodeDisplay();
            }
        }

        // Increment storyIndex to track progress
        this.storyIndex++;
    }


    // Format one option to be the prettiest princess at the ball
    singleNodeDisplay()
    {
        if (this.pointers[1]) // Check for unexpected data output
        {
            this.pointers[0] = this.pointers[1];
        }
        // Remove irrelivant node
        this.pointers[1] = "";

        // Format HTML
        CHOICE_TWO.style.display = "none";
        BUTTON_DIV.style.gridTemplateColumns = "1fr";
        try
        {
        CHOICE_ONE.innerHTML = this.pointers[0].getName();
        CHOICE_ONE.style.visibility = "visible";
        }
        catch
        {
            CHOICE_ONE.style.visibility = "hidden";
        }
    }


    // Formats display for two story options
    dualNodeDisplay()
    {
        CHOICE_ONE.innerHTML = this.pointers[0].getName();
        CHOICE_ONE.style.visibility = "visible";
        CHOICE_TWO.innerHTML = this.pointers[1].getName();
        CHOICE_TWO.style.visibility = "visible";
    }


    // Shows Reset Button
    endNodeDisplay()
    {
        // Hide story buttons
        CHOICE_ONE.style.visibility = "hidden";
        CHOICE_TWO.style.visibility = "hidden";

        // Show reset button
        CONTINUE_BUTTON.innerHTML = "Reset";
        CONTINUE_BUTTON.style.visibility = "visible";

        // Mark story completed
        isCompleted = true;
    }


    // Updates main node to clicked node
    switchNode(option) // Option is which button (left/right) caused the click
    {
        this.pointers[option].expandNode();
    }


    // Sets pointers based on if items are had, and only one should display
    determineNodeByItem(items)
    {
        console.log(items)
        let hasItem = false;
        for (let i = 0; i < items.length; i++)
        {
            if (this.checkItem(items[i][0]))
            {
                hasItem = true;
            }
        }
        console.log(hasItem)
        if (!hasItem) // If item doesn't exist, remove item-related node
        {
            console.log("item doesn't exist")
            this.pointers[items[0][1]] = "";
        }
        else if (items[0][1] === 1)
        {
            console.log(0)
            this.pointers[0] = "";
        }
        else
        {
            console.log(1)
            this.pointers[1] = "";
        }
    }

    // Checks which content should be cycled through using items
    determineContentByItem(items)
    {
        // Checks if the player has the item
        console.log("items: " + items)
        let hasItem = false;
        let hasAllEnd = false;
        let hasAllStart = false;
        let itemIndex = 0;
        let allEndIndex = 0;
        let allStartIndex = 0;
        let transfer = [];
        for (let i = 0; i < items.length; i++)
        {
            // Checks for item
            if (!hasItem && this.checkItem(items[i][0]))
            {
                hasItem = true;
                itemIndex = i;
            }
            // Checks for content for all versions
            if (items[i][0] === "allEnd")
            {
                hasAllEnd = true;
                allEndIndex = items[i][1];
            }
            if (items[i][0] === "allStart")
            {
                hasAllStart = true;
                allStartIndex = items[i][1];
            }
        }
        console.log(hasItem)
        console.log(transfer)
        // Checks for universal start content
        if (hasAllStart)
        {
            for (let i = 0; i < this.content[allStartIndex].length; i++)
            {
                transfer.push(this.content[allStartIndex][i]);
            }
        }
        // Determines text content
        if (hasItem)
        {
            console.log("content changed")
            for (let i = 0; i < this.content[itemIndex].length; i++)
            {
                for (let j = 0; j < this.content[itemIndex][i].length; j++)
                {
                    transfer.push(this.content[itemIndex][i][j]);
                }
            }
        }
        // Checks for universal end content
        if (hasAllEnd)
        {
            for (let i = 0; i < this.content[allEndIndex].length; i++)
            {
                for (let j = 0; j < this.content[allEndIndex][i].length; j++)
                {
                    transfer.push(this.content[allEndIndex][i][j]);
                }
            }
        }
        if (transfer.length > 0)
        {
            this.content = transfer;
            console.log(this.content)
        }
    }


    // Checks which content should be cycled through using flags
    determineContentByFlag(flags)
    {
        // Checks if the player has the item
        console.log("flags: " + flags)
        let processedFlags = [];
        let hasAllStart = false;
        let hasAllEnd = false;
        let allEndIndex = 0;
        let allStartIndex = 0;
        let transfer = [];
        // Process flags
        for (let i = 0; i < flags.length; i++)
        {
            console.log("i: " + i)
            // Search for the flag
            for (let j = 0; j < storyFlags.length; j++)
            {
                console.log("j: " + j + " flag name: " + flags[i][0] + " check name " + storyFlags[j].getName())
                if (flags[i][0] === storyFlags[j].getName())
                {
                    processedFlags.push([flags[i][0], (flags[i][1] === storyFlags[j].getIsComplete()), flags[i][2]]);
                }
            }
            // Checks for content for all versions
            if (flags[i][0] === "allEnd")
            {
                hasAllEnd = true;
                allEndIndex = i;
            }
            if (flags[i][0] === "allStart")
            {
                hasAllStart = true;
                allStartIndex = i;
            }
        }

        // Checks for universal start content
        if (hasAllStart)
        {
            for (let i = 0; i < this.content[allStartIndex].length; i++)
            {
                transfer.push(this.content[allStartIndex][i]);
            }
        }
        console.log(processedFlags.length)
        // Determines text content
        if (processedFlags.length > 0)
        {
            console.log("content changed")
            for (let i = 0; i < processedFlags.length; i += 2)
            {
                let flagIndex = processedFlags[i][2]
                console.log("Is flag true? " + processedFlags[i][1])
                if (processedFlags[i][1])    
                {
                    for (let contentIndex = 0; contentIndex < this.content[flagIndex].length; contentIndex++)
                    {
                        transfer.push(this.content[flagIndex][contentIndex]);
                    }
                }
            }
            
        }
        // Checks for universal end content
        if (hasAllEnd)
        {
            for (let i = 0; i < this.content[allEndIndex].length; i++)
            {
                transfer.push(this.content[allEndIndex][i]);
            }
        }
        
        console.log("tranfer: " + transfer)
        if (transfer.length > 0)
        {
            this.content = transfer;
            console.log(this.content)
        }
    }


    // Checks if item is in inventory
    checkItem(item)
    {
        let hasItem = false;
        for (let i = 0; i < inventory.length; i++)
        {
            console.log(inventory[i].getName())
            if (item === inventory[i].getName())
            {
                
                hasItem = true;
            }
        }
        return hasItem;
    }


    // Adds an item to the inventory
    addItem(item)
    {
        console.log(item[0])
        console.log(item[1])
        let newitem = new Item(item[0], item[1]);
        newitem.addToInventory();
    }


    // Adds a flag to the storyFlag array and checks for an associated item
    addItemFlag(flagInfo) // flagInfo is an array
    {
        let hasItem = false;
        for (let item = 0; item < flagInfo[1].length; item++)
        {
            if (this.checkItem(flagInfo[1][item]));
            {
                hasItem = true;
                break;
            }
        }
        storyFlags.push(new StoryFlag(flagInfo[0]));
        if (hasItem)
        {
            for (let i = 0; i < storyFlags.length; i++)
            {
                if (storyFlags[i].getName() === flagInfo[1])
                {
                    storyFlags[i].complete();
                }
            }
        }
    }
}



// Resets the story once the story is completed
function reset()
{
    // Clear existing data
    for (let i = 0; i < inventory.length; i++)
    {
        inventory[i].removeFromInventory();
    }
    createdNodes = [];
    storyFlags = [];

    // Reset completion tracker
    isCompleted = false;

    // Clear unwanted HTML elements
    CHOICE_ONE.style.visibility = "hidden";
    CHOICE_TWO.style.visibility = "hidden";

    // Reset HTML elements
    resetProgress();
    CONTINUE_BUTTON.innerHTML = "Continue";

    // Reset story
    currentNode = getNode("N1");
    currentNode.expandNode();
}


// Event Listeners for story progression
if (CHOICE_ONE)
{
    CHOICE_ONE.addEventListener("click", () => currentNode.switchNode(0))
}

if (CHOICE_TWO)
{
    CHOICE_TWO.addEventListener("click", () => currentNode.switchNode(1))
}

if (CONTINUE_BUTTON)
{
    CONTINUE_BUTTON.addEventListener("click", () => currentNode.updateStory());
}


/*
Methods:
getName() Returns name of the achievement
getIsComplete() Returns bool of if flag has been completed
complete() Adds achievement to HMTL, sets isCompleted to true,
    and add to completedAchievements
*/
class StoryFlag
{
    constructor(name)
    {
        this.name = name;
        this.isComplete = false;
    }

    getName() {
        return this.name;
    }

    getIsComplete()
    {
        return this.isComplete;
    }

    complete() {
        if (this.isComplete) {
            return;
        }
        this.isComplete = true;
    }
}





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
class Item
{
    constructor(name, image)
    {
        this.name = name;
        this.image = image;
        this.is_equipped = false;
        this.element = null;
    }

    getName() {
        return this.name;
    }

    getImage() {
        return this.image;
    }

    addToInventory() {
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

        showGameAlert("Collected: " + this.name);
        return true;
    }

    removeFromInventory() {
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
complete() Adds achievement to HMTL, sets isCompleted to true,
    and add to completedAchievements
*/
class Achievement
{
    constructor(name, image, isCompleted)
    {
        this.name = name;
        this.image = image;
        if (isCompleted) // Accounts for loading from original JSON or cookie - Lerik
        {
            this.isCompleted = isCompleted;
        }
        else
        {
            this.isCompleted = false;
        }
        this.element = null;
    }

    getName() {
        return this.name;
    }

    getImage() {
        return this.image;
    }

    complete() {
        if (this.isCompleted) {
            return false;
        }

        if (completedAchievements.some(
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
        completedAchievements.push(this);

        this.element = entry;
        this.isCompleted = true;

        showGameAlert("Achievement unlocked: " + this.name);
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

function showGameAlert(message) {
    

    if (!ALERT_LIST) {
        console.error("Alerts list not found.");
        return;
    }
    
    // Changed to keep only most recent alert - Lerik
    resetAlert();
    // Back to Ashika's work - Lerik
    const alert = document.createElement("p");
    alert.className = "game-alert";
    alert.textContent = message;

    ALERT_LIST.appendChild(alert);

    // Keep only the five newest alerts.
    // while (ALERT_LIST.children.length > 5) {
        //ALERT_LIST.firstElementChild.remove();
    //} // <- Comented out by Lerik
}

function resetAlert() // Lerik
{
    while (ALERT_LIST.children.length > 0)
    {
        ALERT_LIST.firstElementChild.remove();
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

            showGameAlert("Time is up!");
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


    if (CHOICE_ONE) {
        CHOICE_ONE.addEventListener("click", function() {
            choose_qte(1);
        });
    }

    if (CHOICE_TWO) {
        CHOICE_TWO.addEventListener("click", function() {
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

    // Starts main logic - Lerik
    main();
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
let currentStage = 0;
const totalStages = 8;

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

// Reset's progress bar - Lerik
function resetProgress()
{
    currentStage = 0;
    updateProgress();
}