/* ========================================
   Cinematic Scene Animation & Sound Management
   Development & Sound Design - Kristina
   Sound Effects - Freesound.org
   ======================================== */



// Tracks the currently playing scene sound
let currentSound = null; //Tracks the audio currently playing.
let soundTimer = null; //Tracks the timer waiting to start the audio.

/* ========================================
   ANIMATION REGISTRY
   ======================================== */
//Animations for Center Story Content
const animations = {
    "scene-1": animateScene1,
    "scene-2": animateScene2,
    "scene-3": animateScene3,
    "scene-4": animateScene4,
    "scene-5": animateScene5,
    "scene-6": animateScene6,
    "scene-7": animateScene7,
    "scene-8": animateScene8,
    "scene-9": animateScene9,
    "scene-10": animateScene10,
    "scene-11": animateScene11,
    "scene-12": animateScene12,
    "scene-13": animateScene13,
    "scene-14": animateScene14,
    "scene-15": animateScene15,
    "scene-16": animateScene16,
    "scene-17": animateScene17,
    "scene-18": animateScene18
}


/* ========================================
   ANIMATION CONTROLLER
   ======================================== */
//function dispatch
function playAnimation(sceneId) {

    clearAnimation();

    if (animations.hasOwnProperty(sceneId)) {
        animations[sceneId]();
    }
}

//cleanup function
function clearAnimation() {

    const container = document.getElementById("image-container");

    // Remove all previous scene animation classes
    for (const className of Array.from(container.classList)) {
        if (className.startsWith("scene-")) {
            container.classList.remove(className);
        }
    }

    const layers = document.getElementsByClassName("animation-layer");

    while (layers.length > 0) {
        layers[0].parentNode.removeChild(layers[0]);
    }

    // Cancel any pending sound timer
    clearTimeout(soundTimer);
    soundTimer = null;

    // Stop the previous scene's sound
    if (currentSound !== null) {
        currentSound.pause();
        currentSound.currentTime = 0;
        currentSound = null;
    }
}


//sound function
function playSound(filename) {
    // Retrieve the CSS scene delay and convert seconds to milliseconds
    const sceneDelay = parseFloat(getComputedStyle(document.documentElement)
    .getPropertyValue("--scene-delay")) * 1000;

    soundTimer = setTimeout(() => {
    currentSound = new Audio("sounds/" + filename);  //Creates a new audio object. Concatenates the folder path and filename.
    currentSound.volume = 0.5;  //Sets the volume to 50%.
    currentSound.play();  //Plays the new sound.
}, sceneDelay);
}


/* ========================================
   SCENE 1 - Opening Scene
   ======================================== */


   function animateScene1() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 1 Story Start.png";

    container.setAttribute("aria-label", "A woodland path crosses a stone bridge and leads toward a distant castle tower beside cascading waterfalls. A wooden sign points the adventurer toward the tower.");
    container.classList.add("scene-1");
    playSound("1 8 walking.wav");

}


/* ========================================
   SCENE 2 - BOBLIN'S HUT
   ======================================== */

function animateScene2() {

    const container = document.getElementById("image-container");
    const storyImage = document.getElementById("story-image");
    const assetPath = "images/animations/scene-2/";
    container.setAttribute("aria-label",
    "A friendly green goblin named Boblin peeks around a wooden door before welcoming you into his warmly lit hut."
);

    // Background layer
    storyImage.src = assetPath + "hut-background.png";
    storyImage.alt = "";

    // Character layer
    const boblin = document.createElement("img");
    boblin.id = "boblin";
    boblin.src = assetPath + "boblin.png";
    boblin.alt = "";
    boblin.className = "animation-layer";

    // Door layer
    const door = document.createElement("img");
    door.id = "hut-door";
    door.src = assetPath + "door.png";
    door.alt = "";
    door.className = "animation-layer";

    // Add layers to the container
    container.appendChild(boblin);
    container.appendChild(door);

    // Start the animation
    container.classList.add("scene-2");
    playSound("2 boblins door.mp3");
}


/* ========================================
   SCENE 3 - KILL BOBLIN
   ======================================== */

   function animateScene3() {
        const container = document.getElementById("image-container");

        const storyImage = document.getElementById("story-image");

        storyImage.src = "images/scenes/Scene 3 Kill Boblin the Goblin.png";

        container.setAttribute("aria-label", "Boblin recoils in fear inside his candlelit hut as the adventurer approaches with a drawn dagger.");

        container.classList.add("scene-3");
        playSound("3 Kill goblin.mp3");
   }


   /* ========================================
   SCENE 4 - RECRUIT BOBLIN
   ======================================== */

   function animateScene4() {
        const container = document.getElementById("image-container");
        
        const storyImage = document.getElementById("story-image");

        storyImage.src = "images/scenes/Scene 4 Recruit Boblin the Goblin.png";

        container.setAttribute("aria-label", "A smiling Boblin, wearing a backpack, shakes the adventurer's hand while winking and giving a thumbs-up, ready to join the adventure.");

        container.classList.add("scene-4");
        playSound("4 boblin agrees.wav");
   }


    /* ========================================
   SCENE 5 - TRAIN WITH THE WIZARD
   ======================================== */

   function animateScene5() {
        const container = document.getElementById("image-container");
        
        const storyImage = document.getElementById("story-image");

        storyImage.src = "images/scenes/Scene 5 Train with the Wizards.png";

        container.setAttribute("aria-label", "An elderly wizard conjures glowing blue magical energy above a crystal ball while a young sorceress watches with an open spellbook in an outdoor training courtyard.");

        container.classList.add("scene-5");
        playSound("5 magic.wav");
   }


    /* ========================================
   SCENE 6 - GET THE FLYING POTION
   ======================================== */


   function animateScene6() {

    const container = document.getElementById("image-container");
    const storyImage = document.getElementById("story-image");
    const assetPath = "images/animations/scene-6/";
    container.setAttribute("aria-label",
    "An elderly wizard levitates a glowing blue flying potion above a golden pedestal while a young sorceress watches."
);

    // Background layer
    storyImage.src = assetPath + "flying-potion-background.png";
    storyImage.alt = "";

    // Potion layer
    const potion = document.createElement("img");
    potion.id = "flying-potion";
    potion.src = assetPath + "flying-potion.png";
    potion.alt = "";
    potion.className = "animation-layer";

    // Add layers to the container
    container.appendChild(potion);

    // Start the animation
    container.classList.add("scene-6");
    playSound("6 7chemistry.wav");
}


    /* ========================================
   SCENE 7 - GET THE MIGHT POTION
   ======================================== */


   function animateScene7() {

    const container = document.getElementById("image-container");
    const storyImage = document.getElementById("story-image");
    const assetPath = "images/animations/scene-7/";
    container.setAttribute("aria-label",
    "An elderly wizard creates a fiery red Might Potion that trembles and radiates golden magical energy while a young sorceress watches."
);

    // Background layer
    storyImage.src = assetPath + "might-potion-background.png";
    storyImage.alt = "";

    // Potion layer
    const potion = document.createElement("img");
    potion.id = "might-potion";
    potion.src = assetPath + "might-potion.png";
    potion.alt = "";
    potion.className = "animation-layer";

    // Add layers to the container
    container.appendChild(potion);

    // Start the animation
    container.classList.add("scene-7");
    playSound("6 7chemistry.wav");
}


/* ========================================
   SCENE 8 - ARRIVE AT THE TOWER
   ======================================== */


   function animateScene8() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 8 Arrive at the Tower.png";

    container.setAttribute("aria-label", "A stone pathway leads toward an ominous castle tower surrounded by swirling purple magical energy beneath a sunset sky.");
    container.classList.add("scene-8");
    playSound("1 8 walking.wav");

}


/* ========================================
   SCENE 9 - TRAVERSE THE STAIRS AND FIGHT UNDEAD
   ======================================== */


   function animateScene9() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 9 Traverse the Stairs and Fight Undead.png";

    container.setAttribute("aria-label", "Skeletal warriors with glowing blue eyes descend a torchlit stone staircase, attacking the player with swords and shields.");
    container.classList.add("scene-9");
    playSound("9 swords.wav");

}


/* ========================================
   SCENE 10 - CLIMB THE TOWER THE OUTSIDE OF THE TOWER
   ======================================== */


   function animateScene10() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 10 Climb the Outside of the Tower.png";

    container.setAttribute("aria-label", "A rope and precarious stone ledges lead upward along the exterior of a castle tower overlooking a vast mountain valley at sunset.");
    container.classList.add("scene-10");
    playSound("10 climbing.wav");

}


/* ========================================
   SCENE 11 - FALL OF THE TOWER
   ======================================== */


   function animateScene11() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 11 Fall Off the Tower.png";

    container.setAttribute("aria-label", "The climbing rope breaks as the player plummets from the tower toward a river in the valley below.");
    container.classList.add("scene-11");
    setTimeout(() => {
        playSound("11 falling.m4a");
    }, 1500);

}


/* ========================================
   SCENE 12 - ARRIVE AT THE TOWER TOP
   ======================================== */


   function animateScene12() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 12 Arrive at the Top of the Tower.png";

    container.setAttribute("aria-label", "Inside the necromancer's chamber, the player approaches a glowing purple crystal ball radiating mysterious magical energy.");
    container.classList.add("scene-12");
    playSound("12 suspence.wav");

}


    /* ========================================
   SCENE 13 - FIGHT THE NECROMANCE
   ======================================== */


   function animateScene13() {

    const container = document.getElementById("image-container");
    const storyImage = document.getElementById("story-image");
    const assetPath = "images/animations/scene-13/";
    container.setAttribute("aria-label",
    "The hero battles a levitating necromancer as powerful bursts of purple magic erupt between them."
);

    // Background layer
    storyImage.src = assetPath + "necromancer-background.png";
    storyImage.alt = "";

    // Necromancer layer
    const necromancer = document.createElement("img");
    necromancer.id = "necromancer";
    necromancer.src = assetPath + "necromancer.png";
    necromancer.alt = "";
    necromancer.className = "animation-layer";

    // Hero layer
    const hero = document.createElement("img");
    hero.id = "hero";
    hero.src = assetPath + "hero.png";
    hero.alt = "";
    hero.className = "animation-layer";

    // Add layers to the container
    container.appendChild(necromancer);
    container.appendChild(hero);

    // Start the animation
    container.classList.add("scene-13");
    playSound("13 necromancer.wav");
}


/* ========================================
   SCENE 14 - DIE FIGHTING
   ======================================== */


   function animateScene14() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 14 Die Fighting.png";

    container.setAttribute("aria-label", "The defeated hero lies before the necromancer, looking toward his fallen sword as his vision fades to darkness.");
    container.classList.add("scene-14");
    playSound("14 man dying.wav");

}


/* ========================================
   SCENE 15 - FORGET THE PRINCESS, GET THE TREASURE
   ======================================== */


   function animateScene15() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 15 Forget the Princess, Get the Treasure.png";

    container.setAttribute("aria-label", "The victorious hero approaches a chest overflowing with gold and precious jewels, radiating brilliant golden beams of light.");
    container.classList.add("scene-15");
    playSound("15 17 gold coins.wav");

}


    /* ========================================
   SCENE 16 - RESCUE THE PRINCESS
   ======================================== */


   function animateScene16() {

    const container = document.getElementById("image-container");
    const storyImage = document.getElementById("story-image");
    const assetPath = "images/animations/scene-16/";
    container.setAttribute("aria-label",
    "The rescued princess smiles and reaches toward the hero's outstretched hand as the tower chamber gradually darkens."
);

    // Background layer
    storyImage.src = assetPath + "princess-background.png";
    storyImage.alt = "";

    // Princess layer
    const princess = document.createElement("img");
    princess.id = "princess";
    princess.src = assetPath + "princess.png";
    princess.alt = "";
    princess.className = "animation-layer";

    // Hero layer
    const hero = document.createElement("img");
    hero.id = "hero-hand";
    hero.src = assetPath + "hero-hand.png";
    hero.alt = "";
    hero.className = "animation-layer";

    // Add layers to the container
    container.appendChild(princess);
    container.appendChild(hero);

    // Start the animation
    container.classList.add("scene-16");
    playSound("16 princess.mp3");
}


/* ========================================
   SCENE 17 - TREASURE
   ======================================== */


   function animateScene17() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "images/scenes/Scene 17 Treasure.png";

    container.setAttribute("aria-label", "The hero holds a sparkling blue diamond beside an overflowing treasure chest filled with gold coins, crowns, and precious jewels.");
    container.classList.add("scene-17");
    playSound("15 17 gold coins.wav");

}


/* ========================================
   SCENE 18 - NO MAIDENS, NO TREASURE
   ======================================== */


   function animateScene18() {

    const container = document.getElementById("image-container");

    const storyImage = document.getElementById("story-image");

    storyImage.src = "	images/scenes/Scene 18 No Maidens, No Treasure.png";

    container.setAttribute("aria-label", "The hero discovers an empty treasure chest beside a sign reading no maidens, no treasure.");
    container.classList.add("scene-18");
    playSound("18 boo.wav");

}


/* ========================================
   CREDITS & ATTRIBUTIONS
   ========================================

    ARTWORK & ILLUSTRATIONS
    -----------------------
    AI-generated artwork: OpenAI ChatGPT
    Art direction: Kristina
    Image refinement and asset preparation: Kristina

    ANIMATION & SOUND DESIGN
    -----------------------
    Creative direction and implementation: Kristina
    CSS generation: OpenAI ChatGPT
    Sound selection and integration: Kristina

    SOUND EFFECTS & MUSIC
    ---------------------
    Audio assets sourced from Freesound.org.
    Files renamed and, where necessary, converted
    to browser-compatible audio formats.

    Scenes 1 & 8 - Walking
    Title: Walking on a trail
    Creator: Beethovenboy
    Source: https://freesound.org/s/678656/
    License: CC0 1.0

    Scenes 2 - Boblin's Door
    Title: Door_open_inside01.aiff
    Creator: MaxDemianAGL
    Source: https://freesound.org/s/183605/
    License: CC BY 3.0
    https://creativecommons.org/licenses/by/3.0/

    Scene 3 - Kill Boblin
    Title: Magic sound 01.wav
    Creator: DreStortion
    Source: https://freesound.org/s/534080/
    License: CC0 1.0

    Scene 4 - Recruit Boblin
    Title: Approving Voice Male
    Creator: drdock
    Source: https://freesound.org/s/665234/
    License: CC BY 4.0

    Scene 5 - Wizard Training
    Title: Magic Sound 01
    Creator: drestortion
    Source: https://freesound.org/s/534080/
    License: CC0 1.0

    Scenes 6 & 7 - Magic Potions
    Title: Chemistry Reaction 3 Big
    Creator: ogsoundfx
    Source: https://freesound.org/s/423005/
    License: CC BY 4.0

    Scene 9 - Sword Battle
    Title: Fight sword (scraping)
    Creator: xkeril
    Source: https://freesound.org/s/815764/
    License: CC0 1.0

    Scene 10 - Climb the Tower
    Title: Climbing a rock, shoes and hands
    Creator: YannSauvin
    Source: https://freesound.org/s/816743/
    License: CC0 1.0

    Scene 11 - Fall Off the Tower
    Title: Man Screaming Painfully
    Creator: 317music
    Source: https://freesound.org/s/856769/
    License: CC BY 4.0

    Scene 12 - Suspense
    Title: Suspense Sting Cellos
    Creator: qvantor
    Source: https://freesound.org/s/879275/
    License: CC0 1.0

    Scene 13 - Necromancer
    Title: Magic Source Rotating
    Creator: akkaittou
    Source: https://freesound.org/s/823205/
    License: CC BY-NC 4.0

    Scene 14 - Die Fighting
    Title: 00920 man dying 1.wav
    Creator: Robinhood76
    Source: https://freesound.org/s/68300/
    License: CC BY-NC 4.0

    Scenes 15 & 17 - Treasure
    Title: Coins_Pouring_05.wav
    Creator: LittleRobotSoundFactory
    Source: https://freesound.org/s/276236/
    License: CC BY 4.0

    Scene 16 - Rescue the Princess
    Title: Fairy Tale Loop
    Creator: SergeQuadrado
    Source: https://freesound.org/s/786247/
    License: CC BY-NC 4.0

    Scene 18 - No Maidens, No Treasure
    Title: 11575 male group booing.wav
    Creator: Robinhood76
    Source: https://freesound.org/s/687017/
    License: CC BY-NC 4.0

    CREATIVE COMMONS LICENSES
    ------------------------
    CC0 1.0:
    https://creativecommons.org/publicdomain/zero/1.0/

    CC BY 4.0:
    https://creativecommons.org/licenses/by/4.0/

    CC BY-NC 4.0:
    https://creativecommons.org/licenses/by-nc/4.0/

    ======================================== */