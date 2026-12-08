/*
Ashika Negi, Kristina Solloway, Lerik Hickman
Purpose: Handle all logic to facilitate a visual novel
    and associated features
Last updated by: Lerik Hickman
Date: 11/29/2026
*/

// Big ugly beast (simulated JSON data)
const DATA =
'{\n' +
    '"nodes":\n' +
    '[\n' + // number, name, content, pointers, special, image, animation, achievement
        '{\n' +
            '"number": "N1",\n' +
            '"name": "Once Upon a Peaceful Day",\n' +
            '"content":\n' +
                '[\n' +
                    '"In a land that knew not of war for many ages, where the budding lilies grew under the protection of the noble oaks, a young lad with more grit than tact received a most foreboding letter. \\"Up atop the highest stairs, I hold in chains your maiden fair. Be swift, oh knight, of squire old, lest tales of cowardice for you be told.\\"",\n' +
                    '"He whipped into a dash for his pack and a saddle, donning his armor in case of a battle. His sword in the noonday light did gleam, from the backside of his swift gelding. This lad who held a title not, rode fast and far and cast his lot. His name was charName, though none knew it well, he knew exactly the place where aid must dwell."\n' +
                '],\n' +
            '"pointers": ["N2", "N5"],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 1 Story Start.png",\n' +
            '"animation": "scene-1",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N2",\n' +
            '"name": "The Hut of a Goblin Most Fowl",\n' +
            '"content":\n' +
                '[\n' +
                    '"There was but one good location, he knew, that held the answers and hidden truth. A creature of wretched and diminutive growth, whose nose was as long as his stench was gross. He lived alone in hut so queer, not even the ignoble savages drew near. But on this fateful day, to the horrid Boblin, charName, a visit would pay.",\n' +
                    '"Inside the hut, where the creature dwelled, stood creaking shelves with items occult being upheld. With a cracking bang and shouting shrill lept the horrid creature ill. His face was wrinkled and he smelled of rot, as he wore only rags held up by a knot. \\"What rude and vicious manners have your kind. I would kill you, if I but had the time.\\"",\n' +
                    '"The creature spoke through rotted fangs, with blood of venom coursing through his veins. The hasty charName had not time, so he threatened the thing of feeble mind. \\"We need not fight for thee to know, that I would slay thee within thy home. Thou hast but one option, so bend thy knee. The ought I seek, thy will provide for me.\\""\n' +
                '],\n' +
            '"pointers": ["N3", "N4"],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 2 Explore Boblin the Goblins Hut.png",\n' +
            '"animation": "scene-2",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N3",\n' +
            '"name": "A Tresure Most Rare",\n' +
            '"content":\n' +
                '[\n' +
                    '"\\"Many a tale, surely you have spun, of the fanciful treasures you have come upon. While I believe in nary a word, give me your artifacts, or face my sword.\\" The creature cowered under thinning hair, clasped his hands and wailed in despair. \\"Have mercy, oh giant, you beast so foul. I have not more than an adventurer\'s cowl.\\"",\n' +
                    '"\\"But if on your travels, a lock you do see, I have an old merchant\'s skeleton key. Be it a door or a lockbox, the key just hold, and all of the contents to you will unfold. Now leave me be, and get out of my sight. You have done much harm, not to mention of fright.\\"",\n' +
                    '"So he took the key and tied it to a string. And around his neck it layed with a gleam."\n' +
                '],\n' +
            '"pointers": ["N8", ""],\n' +
            '"special":\n' +
                '{\n' +
                    '"addItem":\n' +
                    '{\n' +
                        '"name": "Skeleton Key",\n' +
                        '"imagePath": "images/items/skeleton_key.png"\n' +
                    '}\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 3 Kill Boblin the Goblin.png",\n' +
            '"animation": "scene-3",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N4",\n' +
            '"name": "A Soldier to Face Dispair",\n' +
            '"content":\n' +
                '[\n' +
                    '"\\"I have need of an ally, in case an ambush be sprung. Thou hast known only turmoil, and with thy aid, combat can be won.\\" The beady eyes gazed up in awe, and yellow saliva slid down his jaw. Up from his rear he did bound, grabbing a cap and a quiver, which to his hip he bound.",\n' +
                    '"\\"You truly are kind, oh sir of great renown, to offer me glory and a friend be found. I will let you neither falter nor flounder, and any foes that we face I will scour.\\""\n' +
                '],\n' +
            '"pointers": ["N8", ""],\n' +
            '"special":\n' +
                '{\n' +
                    '"addItem":\n' +
                        '{\n' +
                            '"name": "Boblin",\n' +
                            '"imagePath": "images/items/boblin.png"\n' +
                        '}\n' +
                    '},\n' +
            '"imagePath": "images/scenes/Scene 4 Recruit Boblin the Goblin.png",\n' +
            '"animation": "scene-4",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N5",\n' +
            '"name": "The Lair with Wizards of Power",\n' +
            '"content":\n' +
                '[\n' +
                    '"In the field of the castle, in the shadow of the keep, sat an old wizard\'s lair, with little company to speak. The wizards did practice their acana occult, and refined many brews and threw magical bolts. Into this clearing, charName did go, to find the old man covered in robes.",\n' +
                    '"Unlike the stories, which were all that charName could know, the old man had company, and his cheeks were aglow. Not with magic, nor of ailing from old, but from joy and wonder, underneath the eyes of a doe. He was waving his hands in the company of a girl, whose face shone of beauty, and which age did not know.",\n' +
                    '"After a time of glorious display, the two roared with laughter as if children at play. With a quest truly dire, and in need of haste, charName spoke loudly, letting not the silence go to waste. \\"Mighty wizard, and acolyte so pure, I am in need of a potion, but not one that cures.\\"",\n' +
                    '"\\"I must face by myself a battle, and trickery infused with ire. I know not what thy tinctures can grant me, but I pray thou hast what I desire.\\" The jolly old man turned stiff like a stone, then cried out in pain, like that of a crow. \\"I have some indeed, young lad, very brave. But I fear I cannot guarantee, thy life it will save.\\"",\n' +
                    '"He dug in his robes, in his pockets well obscured, and returned with glaliquid filled flasks of color absurd. The first swam with colors, some bold, many bland. The other seemed to be held by not even a hand. \\"These are all that I have where I stand. Now go, choose quickly. The battle is at hand.\\""\n' +
                '],\n' +
            '"pointers": ["N6", "N7"],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 5 Train with the Wizards.png",\n' +
            '"animation": "scene-5",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N6",\n' +
            '"name": "The Potion of Flight",\n' +
            '"content":\n' +
                '[\n' +
                    '"\\"To not honor the lofty that considers my plight, would be an injustice of terrible might. But be certain, oh gracious master, that I wish to take flight.\\" With a flick of his wrist and a wave of his hand, the potion took flight to where charName did stand. With the aid of great magic, for a princess so fair, he took off with great haste, to that dread fiend\'s lair."\n' +
                '],\n' +
            '"pointers": ["N8", ""],\n' +
            '"special":\n' +
                '{\n' +
                    '"addItem":\n' +
                        '{\n' +
                            '"name": "Flight Potion",\n' +
                            '"imagePath": "images/items/flight_potion.png"\n' +
                        '}\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 6 Get Flying Potion.png",\n' +
            '"animation": "scene-6",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N7",\n' +
            '"name": "The Potion of Might",\n' +
            '"content":\n' +
                '[\n' +
                    '"\\"I thank thee for kindness, and thank thee for might. I must choose the one with colors that change in my sight.\\" The old man grinned, then bent in a bow. \\"A noble choice, young lad. Go, save that princess. Be glad.\\" charName knew not how the wizard knew of the princess, nor how he could think of being glad, but he accepted the potion, and left to the path."\n' +
                '],\n' +
            '"pointers": ["N8", ""],\n' +
            '"special":\n' +
                '{\n' +
                    '"addItem":\n' +
                        '{\n' +
                            '"name": "Might Potion",\n' +
                            '"imagePath": "images/items/might_potion.png"\n' +
                        '}\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 7 Get Might Potion.png",\n' +
            '"animation": "scene-7",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N8",\n' +
            '"name": "To the Tower",\n' +
            '"content":\n' +
                '[\n' +
                    '"At the foot of a hill, with mauve clouds in the sky, stood tall a stone castle, three castles in height. Across a great bridge, with braziers alight, echoed wails of the dead, and snarls of spite. Behind those great walls of stalwart stone make, hid a maiden with blonde hair and the eyes of a lake.",\n' +
                    '"A man of mid wit, and does not death wish, would never enter such a bastion of terrible befit. But for a lass so pure, a brave man must reach that topmost door. The only query remaining is the path to which his future is containing."\n' +
                '],\n' +
            '"pointers": ["N9", "N10"],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 8 Arrive at the Tower.png",\n' +
            '"animation": "scene-8",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N9",\n' +
            '"name": "Fight Through the Garrison",\n' +
            '"content":\n' +
                '[\n' +
                    '"With a crash like a storm and a flash of a blade, charName did cut through the wretched fray. Though on the stairs of a tower so high, charName faced an ambush of foes so dire. With corpses now live surrounding on all sides, he had but a moment to find a way out alive."\n' +
                '],\n' +
            '"pointers": ["N12", "N14"],\n' +
            '"special":\n' +
                '{\n' +
                    '"determineNode":\n' +
                        '[\n' +
                            '{\n' +
                                '"itemName": "Might Potion",\n' +
                                '"pointerIndex": 0\n' +
                            '},\n' +
                            '{\n' +
                                '"itemName": "Boblin",\n' +
                                '"pointerIndex": 0\n' +
                            '}\n' +
                        '],\n' +
                    '"addItemFlag":\n' +
                        '{\n' +
                            '"flagName": "survivedSkeletons",\n' +
                            '"items": ["Boblin", "Might Potion"]\n' +
                        '}\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 9 Traverse the Stairs and Fight Undead.png",\n' +
            '"animation": "scene-9",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N10",\n' +
            '"name": "Climb Up the Bulwarks",\n' +
            '"content":\n' +
            '[\n' +
                '[\n' +
                    '"Up from the pebbles and up from the dirt, charName did climb as though for sport. He rushed up the blocks and rushed to the heights, till his grip gave way. Oh what a terrible sight! But with great luck, his life could be spared if onto a rock, he could grab, if aware.",\n' +
                    '"In a mid fit, he tried to gain stock, he threw out his and and grabbed a: qte"\n' +
                '],\n' +
                '[\n' +
                    '"Approaching the crumbling structure of defense, it is clear that what is best is to avoid the suspense. A battle would aid not, nor a sword to the throat, thus it is ideal to ascend that which lies beyond the moat."\n' +
                ']\n' +
            '],\n' +
            '"pointers": ["N12", "N11"],\n' +
            '"special":\n' +
                '{\n' +
                    '"determineNode":\n' +
                        '[\n' +
                            '{\n' +
                                '"itemName": "Flight Potion",\n' +
                                '"pointerIndex": 0\n' +
                            '}\n' +
                        '],\n' +
                    '"determineContentByItem":\n' +
                        '[\n' +
                            '{\n' +
                                '"itemName": "Flight Potion",\n' +
                                '"contentIndex": 1\n' +
                            '}\n' +
                        '],\n' +
                    '"qte":\n' +
                        '{\n' +
                            '"Time": 10,\n' +
                            '"timeOutFunction": "fall",\n' +
                            '"successFunction": "climb",\n' +
                            '"buttonLeft": "Loose Rock",\n' +
                            '"buttonRight": "Sturdy Rock"\n' +
                        '}\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 10 Climb the Outside of the Tower.png",\n' +
            '"animation": "scene-10",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N11",\n' +
            '"name": "Fall Into Doom",\n' +
            '"content":\n' +
                '[\n' +
                    '"Down he did tumble, to suffering and plight. Down he did tumble, for the rest of his life. For all of his efforts and all of his might, what charName really needed that day, was the ability of flight."\n' +
                '],\n' +
            '"pointers": ["", ""],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 11 Fall Off the Tower.png",\n' +
            '"animation": "scene-11",\n' +
            '"achievement": "Die Falling"\n' +
            '},\n' +
        '{\n' +
            '"number": "N12",\n' +
            '"name": "Reach the Tower Top",\n' +
            '"content":\n' +
                '[\n' +
                    '[\n' +
                        '"After that challenge, which charName faced with much courage, he came face-to-face with the essence of scourge. His face was twisted like a wizened old oak, and his voice sound of grinding whenever he spoke. \\"Thou art too late, thou bratty young fool. For I need but thy soul to infuse into my tool.\\"",\n' +
                        '"\\"Thou thought her life sacred, her essence so pure. But it can\'t hold a spell with a strength so poor. So give me thy life, thy wretched young lad, for here in my presence thou shalt surely be had.\\" Behind the wretched old man, feet bound in chains and fettered of hands, was the maiden so fair, of whom must be saved, and a chest bound in leather, with loot to be claimed."\n' +
                    '],\n' +
                    '[\n' +
                        '"In his moment of need, he acted as lightning, and swung his blade with a power so frightening. If another soul had seen the sight, they narily could describe the feats of might. He crushed through the skulls of his undead foes, and cleft in twain their animated bones. The stairs did fracture at his overswing, and the walls were left with marks so harrowing."\n' +
                    '],\n' +
                    '[\n' +
                        '"As the bones of his foes did rattle, he called for his ally to aid him in battle. The two rugged heroes, one sickly, one fair, fought side by side in this deathly affair. As though a great flood, made all up of bone, did crash down upon that great ugly stone, the bodies once lifeless that gained life again, where returned to their order as though they were slain."\n' +
                    ']\n' +
                '],\n' +
            '"pointers": ["N13", "N15"],\n' +
            '"special":\n' +
                '{\n' +
                    '"determineContentByItemAndFlag":\n' +
                        '[\n' +
                            '{\n' +
                                '"flagName": "survivedSkeletons",\n' +
                                '"itemName": "Boblin",\n' +
                                '"flagTruthy": true,\n' +
                                '"contentIndex": 2\n' +
                            '},\n' +
                            '{\n' +
                                '"flagName": "survivedSkeletons",\n' +
                                '"itemName": "Might Potion",\n' +
                                '"flagTruthy": true,\n' +
                                '"contentIndex": 1\n' +
                            '},\n' +
                            '{\n' +
                                '"flagName": "allEnd",\n' +
                                '"itemName": "allEnd",\n' +
                                '"flagTruthy": true,\n' +
                                '"contentIndex": 0\n' +
                            '}\n' +
                        ']\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 12 Arrive at the Top of the Tower.png",\n' +
            '"animation": "scene-12",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N13",\n' +
            '"name": "Fight the Sorcerer",\n' +
            '"content":\n' +
                '[\n' +
                    '[\n' +
                        '"By the force of will so grand, charName took on the foe with sword in hand. \\"Oh, wretched fool, thee can\'t kill me,\\" said the vile, wretched man. With a flash of purple and a blinding light, thus off kicked that final fight."\n' +
                    '],\n' +
                    '[\n' +
                        '"With strength unmatched and courage strong, charName did charge at the dreadful one. Magic was flung at charName with malice, but he deflected the blow without even wavering his balance. In not much time was the wizard dispatched, in a single blow his head was detached."\n' +
                    '],\n' +
                    '[\n' +
                        '"With a shout of great pain and the stench of burnt hair, charName\'s new ally was no longer there. In but a second, had the ally been slain, and in but a second the wizard was slain. charName leapt from his spot, and plunging his sword, carved into the heart and that ancient dark lord.",\n' +
                        '"Down with an anguished cry, and the fading of eyes, no mournful soul, at his death did cry."\n' +
                    ']\n' +
                '],\n' +
            '"pointers": ["N14", "N16"],\n' +
            '"special":\n' +
                '{\n' +
                    '"determineNode":\n' +
                        '[\n' +
                            '{\n' +
                                '"itemName": "Might Potion",\n' +
                                '"pointerIndex": 1\n' +
                            '},\n' +
                            '{\n' +
                                '"itemName": "Boblin",\n' +
                                '"pointerIndex": 1\n' +
                            '}\n' +
                        '],\n' +
                    '"determineContentByItem":\n' +
                        '[\n' +
                            '{\n' +
                                '"itemName": "Might Potion",\n' +
                                '"contentIndex": 1\n' +
                            '},\n' +
                            '{\n' +
                                '"itemName": "Boblin",\n' +
                                '"contentIndex": 2\n' +
                            '},\n' +
                            '{\n' +
                                '"itemName": "allStart",\n' +
                                '"contentIndex": 0\n' +
                            '}\n' +
                        '],\n' +
                    '"addItemFlag":\n' +
                        '{\n' +
                            '"flagName": "survivedSorcerer",\n' +
                            '"items": ["Might Potion", "Boblin"]\n' +
                        '}\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 13 Fight the Necromancer.png",\n' +
            '"animation": "scene-13",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N14",\n' +
            '"name": "Face Death",\n' +
            '"content":\n' +
                '[\n' +
                    '[\n' +
                        '"With a valiant effort, and a bloody display, charName did fight for ten men that day. But spear through the heart and a sword to the head, brought low that young man who lay pitifully dead. What happened to the maiden, not a soul did know. But land did rot, till the people were ate by crows."\n' +
                    '],\n' +
                        '["With a quick dash, the blast he nearly escaped, but he had not a leg, and he knew surely his fate. His rush for revenge and his haste for the flight, was the last mistake he made before losing his life."\n' +
                    ']\n' +
                '],\n' +
            '"pointers": ["", ""],\n' +
            '"special":\n' +
                '{\n' +
                    '"determineContentByFlag":\n' +
                        '[\n' +
                            '{\n' +
                                '"flagName": "survivedSkeletons",\n' +
                                '"flagTruthy": false,\n' +
                                '"contentIndex": 0\n' +
                            '},\n' +
                            '{\n' +
                                '"flagName": "survivedSorcerer",\n' +
                                '"flagTruthy": false,\n' +
                                '"contentIndex": 1\n' +
                            '}\n' +
                        ']\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 14 Die Fighting.png",\n' +
            '"animation": "scene-14",\n' +
            '"achievement": "Die Fighting"\n' +
        '},\n' +
        '{\n' +
            '"number": "N15",\n' +
            '"name": "Succumb to Greed",\n' +
            '"content":\n' +
                '[\n' +
                    '"\\"I came not for violence, so spare me the fight. I came only for treasure and riches delight. What you have in that chest would satisfy me. Then I would tell others, you had already been beat. I keep my gold, and you keep your life. Before the forces of the king amount a great fight.\\"",\n' +
                    '"The brutal old mage, without guile or grit, stepped to the side and threw not a fit. \\"Take, young knight, and be on your way. For a fight is the last thing I want on this day.\\""\n' +
                '],\n' +
            '"pointers": ["N17", "N18"],\n' +
            '"special":\n' +
                '{\n' +
                    '"determineNode":\n' +
                        '[\n' +
                            '{\n' +
                                '"itemName": "Skeleton Key",\n' +
                                '"pointerIndex": 0\n' +
                            '}\n' +
                        ']\n' +
                '},\n' +
            '"imagePath": "images/scenes/Scene 15 Forget the Princess, Get the Treasure.png",\n' +
            '"animation": "scene-15",\n' +
            '"achievement": ""\n' +
        '},\n' +
        '{\n' +
            '"number": "N16",\n' +
            '"name": "Return with the Maiden",\n' +
            '"content":\n' +
                '[\n' +
                    '"Removing her fetters and tending her wounds, charName did save that darling who swooned, \\"Oh great knight! Oh noble a Sir! Oh great power I surely observed. To what end and thee have tested thy fate? Surely it was for more than merely my sake.\\"",\n' +
                    '"\\"Oh precious maiden, if truth I do tell. I rescued thy life cause I fell under thy spell. For many a year I have seen thy beauty. Oh the anguish at thy taking is what this man did to me.\\"",\n' +
                    '"\\"You saved not my life, but if honor be kept. I will ensure that your house will be swept. And your stomach be full, if I do have my say. Only say the word, and I would wed you today.\\"",\n' +
                    '"So off the two lovers did ride on that steed. Off to the home that held them indeed. From their life to their death never did their gaze wander, and after many children their love did grow fonder.",\n' +
                    '"So fret not the fate and hasty young knight, for in battle he was tested, and rewarded that night."\n' +
                '],\n' +
            '"pointers": ["", ""],\n' +
            '"special": {},' +
            '"imagePath": "images/scenes/Scene 16 Rescue the Princess.png",\n' +
            '"animation": "scene-16",\n' +
            '"achievement": "Save the Princess"\n' +
        '},\n' +
        '{\n' +
            '"number": "N17",\n' +
            '"name": "The Treasure of Ages",\n' +
            '"content":\n' +
                '[\n' +
                    '"charName used the key, and the great chest did open, and he saw mountains of jewels and coins of golden. It was not a day of heroic might, it was a day of greed and a cowardly night. He went home rich, and with mournful gaze, the princess was kept chained for all of her days."\n' +
                '],\n' +
            '"pointers": ["", ""],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 17 Treasure.png",\n' +
            '"animation": "scene-17",\n' +
            '"achievement": "The Treasure of Ages"\n' +
        '},\n' +
        '{\n' +
            '"number": "N18",\n' +
            '"name": "Return Empty Handed",\n' +
            '"content":\n' +
                '[\n' +
                    '"With great greed and a hand full of crate, the young knight turned way from his fate. He abandoned the princess and went home with glee. Until, he had realized, he had not a key."\n' +
                '],\n' +
            '"pointers": ["", ""],\n' +
            '"special": {},\n' +
            '"imagePath": "images/scenes/Scene 18 No Maidens, No Treasure.png",\n' +
            '"animation": "scene-18",\n' +
            '"achievement": "No Maidens, no Treasure"\n' +
        '}\n' +
    '],\n' +
    '"items":\n' +
    '[\n' + 
        '{\n' +
            '"itemName": "Skeleton Key",\n' +
            '"imagePath": "images/items/skeleton_key.png"\n' +
        '},\n' +
        '{\n' +
            '"itemName": "Boblin",\n' +
            '"imagePath": "images/items/boblin.png"\n' +
        '},\n' +
        '{\n' +
            '"itemName": "Might Potion",\n' +
            '"imagePath": "images/items/might_potion.png"\n' +
        '},\n' +
        '{\n' +
            '"itemName": "Flight Potion",\n' +
            '"imagePath": "images/items/flight_potion.png"\n' +
        '}\n' +
    '],\n' +
    '"achievements":\n' +
    '[\n' +
        '{\n' +
            '"achievementName": "Die Fighting",\n' +
            '"imagePath": "images/achievements/die_fighting.png"\n' +
        '},\n' +
        '{\n' +
            '"achievementName": "Die Falling",\n' +
            '"imagePath": "images/achievements/die_falling.png"\n' +
        '},\n' +
        '{\n' +
            '"achievementName": "Save the Princess",\n' +
            '"imagePath": "images/achievements/save_princess.png"\n' +
        '},\n' +
        '{\n' +
            '"achievementName": "The Treasure of Ages",\n' +
            '"imagePath": "images/achievements/treasure_of_ages.png"\n' +
        '},\n' +
        '{\n' +
            '"achievementName": "No Maidens, no Treasure",\n' +
            '"imagePath": "images/achievements/no_maidens_no_treasure.png"\n' +
        '}\n' +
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
    /*
    Comented out various lines related to loading mid-game.
    These lines logic mostly work still, but cookies are not large enough 
        for storing flags.
    Without flags, these features completely break, thus have been removed.
    They are saved for later reference/refinement.
    */

    // Get cookie
    let saveCookie = document.cookie.split("; ");
    //let cookieCurrentNode = "";
    let cookieAchievements = [];
    //let cookieItems = [];
    for (let i = 0; i < saveCookie.length; i++)
    {
        console.log(saveCookie[i])
        console.log(saveCookie[i].startsWith("completedAchievements"));
        // if (saveCookie[i].startsWith("currentNode"))
        // {
        //     console.log(saveCookie[i].split("=")[1])
        //     cookieCurrentNode = saveCookie[i].split("=")[1];
        // }
        if (saveCookie[i].startsWith("completedAchievements")) // else if
        {
            try
            {
                let achievementCookie = saveCookie[i].split("=");
                console.log(achievementCookie)
                achievementCookie = achievementCookie[1].split("/,");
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
        // else if (saveCookie[i].startsWith("items"))
        // {
        //     try
        //     {
        //         let itemCookie = saveCookie[i].split("=");
        //         itemCookie = itemCookie[1].split(",");
        //         for (let j = 0; j < itemCookie.length; j++)
        //         {
        //             cookieItems.push(itemCookie[j]);
        //         }
        //     }
        //     catch
        //     {
        //         console.log("No item cookies");
        //     }
        // }
    }

    console.log(cookieAchievements)
    // if (cookieCurrentNode)
    // {
    //    currentNode = getNode(cookieCurrentNode);
    // }
    // else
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
        resetProgress()
    }
    
    // Creates Items
    getItems();

    // Creates Achievements
    getAchievements(cookieAchievements);
}


// Creates StoryNodes from JSON
function getNode(targetNode)
{
    let nodes = data.nodes;
    let node = {}; // returns the node
    // Get array of JSON arrays that hold the data for individual nodes
    let isCreated = false;
    // Bail out for no selected node. Used for ending nodes
    if (targetNode === "")
    {
        return;
    }

    // Seach for the desired node and return it if found
    for (let i = 0; i < nodes.length; i++)
    {
        if (nodes[i].number === targetNode)
        {
            // If the node already exists, return the existing node instead of making a new one
            for (let j = 0; j < createdNodes.length; j++)
            {
                if (createdNodes[j].number == targetNode)
                {
                    return createdNodes[j];
                }
            }
            node = new StoryNode(nodes[i].number, nodes[i].name, nodes[i].content,
            nodes[i].pointers, nodes[i].special, nodes[i].imagePath, nodes[i].animation, nodes[i].achievement);
            createdNodes.push(node); 
            console.log(node)
            return node;
        }
    }
    
    // If no node is found, return
    return;   
}

function getItems()
{
    /*
    Comented out various lines related to loading mid-game.
    These lines logic mostly work still, but cookies are not large enough 
        for storing flags.
    Without flags, these features completely break, thus have been removed.
    They are saved for later reference/refinement.
    */

    // If items aren't created, create them
    if (createdItems.length === 0)
    {
        // Get item JSON
        let items = data.items;
        // Construct items
        for (let i = 0; i < items.length; i++)
        {
            createdItems.push(new Item(items[i].itemName, items[i].imagePath))
        }
        console.log(createdItems)
    }

    // Set items according to cookie
    // for (let i = 0; i < saveCookie.length; i++)
    // {
    //     for (let j = 0; j < createdItems.length; j++)
    //     {
    //         if (createdItems[j].getName() === saveCookie[i])
    //         {
    //             createdItems[j].addToInventory();
    //         }
    //     }
    // }
}

function getAchievements(saveCookie)
{
    /*
    Comented out various lines related to loading mid-game.
    These lines logic mostly work still, but cookies are not large enough 
        for storing flags.
    Without flags, these features completely break, thus have been removed.
    They are saved for later reference/refinement.
    */

    // If achievements aren't created, create them
    if (createdAchievements.length === 0)
    {
        console.log("hello")
       // Get achievement JSON
        let achievements = data.achievements;
        // Construct achievements
        for (let i = 0; i < achievements.length; i++)
        {
            createdAchievements.push(new Achievement(achievements[i].achievementName, achievements[i].imagePath));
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
    /*
    Comented out various lines related to loading mid-game.
    These lines logic mostly work still, but cookies are not large enough 
        for storing flags.
    Without flags, these features completely break, thus have been removed.
    They are saved for later reference/refinement.
    */


    // Clear old cookie
    document.cookie = "currentNode=; completedAchievements=; items=; expires=Thu, 01 Jan 1970 00:00:00";
    let i

    // Get list of completed achievement names
    let achievements = "";
    for (i = 0; i < completedAchievements.length - 1; i++) // length - 1 because commas
    {
        achievements = achievements + completedAchievements[i].getName() + "/,";
    }
    // Get final name without comma
    if (completedAchievements.length > 0)
    {
        achievements = achievements + completedAchievements[i].getName(); 
    }
    console.log("Achievement String: " + achievements) 

    // Get list of current items
    // let items = "";
    // for (i = 0; i < inventory.length - 1; i++) // length - 1 because commas
    // {
    //     item = items + inventory[i].getName() + ",";
    // }
    // // Get final name without comma
    // if (inventory.length > 0)
    // {
    //     items = items + inventory[i].getName(); 
    // }
    // console.log("Items String: " + achievements) 

    // Save cookie
    // document.cookie = "currentNode=" + currentNode.getNumber() + "; max-age=604800";
    // document.cookie = "items=" + items + "; max-age=604800";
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
        this.runQTE = false;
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
        // Adds self to currentNode
        currentNode = this; 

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
        else if (this.special.determineContentByItemAndFlag)
        {
            this.determineContentByItemAndFlag(this.special.determineContentByItemAndFlag);
        }

        try
        {
            CHOICE_ONE.style.setProperty(
            "--choice-image",
            `url("${new URL(this.pointers[0].getImage(), document.baseURI).href}")`
            );
        }
        catch
        {
            CHOICE_ONE.style.removeProperty("--choice-image");
        }
        try
        {
            CHOICE_TWO.style.setProperty(
            "--choice-image",
            `url("${new URL(this.pointers[1].getImage(), document.baseURI).href}")`
            );
        }
        catch
        {
            CHOICE_TWO.style.backgroundImage = "";
        }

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
            reset();
            return;
        }
        // input validation
        if (this.storyIndex >= this.content.length)
        {
            CONTINUE_BUTTON.style.display = "none";
            return;
        }

        // Make button appear again if necessary
        if (this.content.length > 1 && this.storyIndex === 0)
        {
            CONTINUE_BUTTON.style.display = "";
        }

        // Check for qte
        if (this.content[this.storyIndex].toLowerCase().endsWith("qte"))
        {
            this.content[this.storyIndex] = this.content[this.storyIndex].replace(/qte/i, "");
            this.runQTE = true;
        }

        // Set innerHTML to next block of story content
        console.log(this.content[this.storyIndex])
        STORY_PARAGRAPH.innerHTML = this.content[this.storyIndex].replaceAll("charName", characterName);

        // Add story to log
        add_history_entry(this.content[this.storyIndex].replaceAll("charName", characterName));
       
        if (this.storyIndex === this.content.length - 1)
        {
            // Hide Button if no more story
            CONTINUE_BUTTON.style.display = "none";

            // Check for QTE
            if (this.special.qte && this.runQTE === true)
            {
                let qteInfo = this.special.qte;
                CHOICE_ONE.style.backgroundImage = "";
                CHOICE_TWO.style.backgroundImage = "";
                console.log(qteInfo.timeOutFunction)
                console.log(qteInfo.successFunction)
                start_qte(qteInfo.time, functionList[qteInfo.timeOutFunction], functionList[qteInfo.successFunction]);
                style_qte(qteInfo.buttonLeft, qteInfo.buttonRight);
            }
            // Enable story progression buttons
            else if (this.pointers[0] && this.pointers[1])
            {
                this.dualNodeDisplay();
            }
            else if (!this.pointers[0] && !this.pointers[1])
            {
                this.endNodeDisplay();
                completeProgress();
            }
            else
            {
                this.singleNodeDisplay();
            }

            // Add item to inventory and history
            if (this.special.addItem)
            {
                this.addItem(this.special.addItem);
                add_history_entry("Collected: " + this.special.addItem.name)
            }

            // Adds achievement to achievements and history
            for (let i = 0; i < createdAchievements.length; i++)
            {
                console.log(this.achievement + " : " + createdAchievements[i].getName())
                if (this.achievement === createdAchievements[i].getName())
                {
                    createdAchievements[i].complete();
                    add_history_entry("Achievement unlocked: " + this.achievement);
                    break;
                }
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

        completeProgress();

        // Show reset button
        CONTINUE_BUTTON.innerHTML = "Reset";
        CONTINUE_BUTTON.style.display = "";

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
        console.log(items.length)
        let hasItem = false;
        for (let i = 0; i < items.length; i++)
        {
            console.log(items[i].itemName)
            if (this.checkItem(items[i].itemName))
            {
                hasItem = true;
            }
        }
        console.log(hasItem)
        if (!hasItem) // If item doesn't exist, remove item-related node
        {
            console.log("item doesn't exist")
            console.log(items[0])
            this.pointers[items[0].pointerIndex] = "";
        }
        else if (items[0].pointerIndex === 1)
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
            if (!hasItem && this.checkItem(items[i].itemName))
            {
                hasItem = true;
                itemIndex = items[i].contentIndex;
            }
            // Checks for content for all versions
            if (items[i].itemName === "allEnd")
            {
                hasAllEnd = true;
                allEndIndex = items[i].contentIndex;
            }
            if (items[i].itemName === "allStart")
            {
                hasAllStart = true;
                allStartIndex = items[i].contentIndex;
            }
        }
        console.log(hasItem)
        console.log(transfer)
        // Checks for universal start content
        if (hasAllStart)
        {
            console.log("has all start")
            for (let i = 0; i < this.content[allStartIndex].length; i++)
            {
                transfer.push(this.content[allStartIndex][i]);
            }
        }
        // Determines text content
        if (hasItem)
        {
            console.log("has item")
            for (let i = 0; i < this.content[itemIndex].length; i++)
            {
                transfer.push(this.content[itemIndex][i]);
            }
        }
        else if (!hasItem && !hasAllEnd && !hasAllStart)
        {
            console.log("default")
            for (let i = 0; i < this.content[0].length; i++)
            {
                transfer.push(this.content[0][i]);
            }
        }
        // Checks for universal end content
        if (hasAllEnd)
        {
            console.log("has all end")
            for (let i = 0; i < this.content[allEndIndex].length; i++)
            {
                transfer.push(this.content[allEndIndex][i]);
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
        let hasAllStart = false;
        let hasAllEnd = false;
        let allEndIndex = 0;
        let allStartIndex = 0;
        let transfer = [];
        let loadContent = []; // Used for tracking what content should be displayed
        // Process flags
        for (let i = 0; i < flags.length; i++)
        {
            loadContent.push(false);
            console.log("i: " + i)
            // Search for the flag
            for (let j = 0; j < storyFlags.length; j++)
            {
                console.log("j: " + j + " flag name: " + flags[i].flagName + " check name " + storyFlags[j].getName())
                console.log("flag " + flags[i].flagName + ": " + flags[i].flagTruthy + ", story flag " + storyFlags[j].getName() + ": " + storyFlags[j].isComplete)
                if (flags[i].flagName === storyFlags[j].getName() && flags[i].flagTruthy === storyFlags[j].isComplete)
                {
                    loadContent[i] = true;
                    console.log(flags[i].flagTruthy)
                }
            }
            // Checks for content for all versions
            if (flags[i].flagName === "allEnd")
            {
                hasAllEnd = true;
                allEndIndex = flags[i].contentIndex;
            }
            if (flags[i].flagName === "allStart")
            {
                hasAllStart = true;
                allStartIndex = flags[i].contentIndex;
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
        // Determines text content
        if (loadContent.length > 0)
        {
            console.log("content changed")
            for (let i = 0; i < loadContent.length; i++)
            {
                console.log("Is flag true? " + loadContent[i])
                if (loadContent[i])    
                {
                    for (let j = 0; j < this.content[flags[i].contentIndex].length; j++)
                    {
                        transfer.push(this.content[flags[i].contentIndex][j]);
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
        
        console.log("transfer: " + transfer)
        if (transfer.length > 0)
        {
            this.content = transfer;
            console.log(this.content)
        }
    }


    // Checks which content should be cycled through using both items and flagsItems
    determineContentByItemAndFlag(flagsItems)
    {
        // Checks if the player has the item
        console.log("flagsItems: " + flagsItems)
        let hasAllStart = false;
        let hasAllEnd = false;
        let allEndIndex = 0;
        let allStartIndex = 0;
        let transfer = [];
        let loadContent = []; // Used for tracking what content should be displayed
        // Process flags
        for (let i = 0; i < flagsItems.length; i++)
        {
            loadContent.push(false);
            console.log("i: " + i)
            // Search for the flag
            for (let j = 0; j < storyFlags.length; j++)
            {
                // If the flag exists and matches the required truthiness
                console.log("j: " + j + " flag name: " + flagsItems[i].flagName + " check name " + storyFlags[j].getName())
                console.log("flag " + flagsItems[i].flagName + ": " + flagsItems[i].flagTruthy + ", story flag " + storyFlags[j].getName() + ": " + storyFlags[j].isComplete)
                if (flagsItems[i].flagName === storyFlags[j].getName() && flagsItems[i].flagTruthy === storyFlags[j].isComplete)
                {
                    // And if the item exists
                    for (let k = 0; k < inventory.length; k++)
                    {
                        if (flagsItems[i].itemName === inventory[k].getName())
                        {
                            // Mark associated content to be loaded
                            loadContent[i] = true;
                        }
                    }
                }
            }
            // Checks for content for all versions
            if (flagsItems[i].flagName === "allEnd")
            {
                hasAllEnd = true;
                allEndIndex = flagsItems[i].contentIndex;
            }
            if (flagsItems[i].flagName === "allStart")
            {
                hasAllStart = true;
                allStartIndex = flagsItems[i].contentIndex;
            }
        }

        // Checks for universal start content
        if (hasAllStart)
        {
            console.log("Has all start")
            for (let i = 0; i < this.content[allStartIndex].length; i++)
            {
                transfer.push(this.content[allStartIndex][i]);
            }
        }
        // Determines text content
        if (loadContent.length > 0)
        {
            for (let i = 0; i < loadContent.length; i++)
            {
                console.log("Is flag true? " + loadContent[i])
                if (loadContent[i])    
                {
                    console.log("content changed")
                    for (let j = 0; j < this.content[flagsItems[i].contentIndex].length; j++)
                    {
                        transfer.push(this.content[flagsItems[i].contentIndex][j]);
                    }
                }
            }
            
        }
        // Checks for universal end content
        if (hasAllEnd)
        {
            console.log("Has all end")
            console.log(allEndIndex)
            for (let i = 0; i < this.content[allEndIndex].length; i++)
            {
                transfer.push(this.content[allEndIndex][i]);
            }
        }
        
        console.log("transfer: " + transfer)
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
                console.log("item: " + item + ", inventory item: " + inventory[i].getName())
                hasItem = true;
            }
        }
        console.log("has item: " + hasItem)
        return hasItem;
    }


    // Adds an item to the inventory
    addItem(item)
    {
        console.log(item.name)
        let newitem = new Item(item.name, item.imagePath);
        newitem.addToInventory();
    }


    // Adds a flag to the storyFlag array and checks for an associated item
    addItemFlag(flags) // flagInfo is an array
    {
        console.log("add flag")
        console.log(flags.items.length)
        let hasItem = false;
        for (let i = 0; i < flags.items.length; i++)
        {
            console.log("flag item: " + flags.items[i])
            if (this.checkItem(flags.items[i]))
            {
                console.log("has item")
                hasItem = true;
            }
        }
        storyFlags.push(new StoryFlag(flags.flagName));
        if (hasItem)
        {
            for (let i = 0; i < storyFlags.length; i++)
            {
                if (storyFlags[i].getName() === flags.flagName)
                {
                    console.log("complete flag")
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
    qteCounters.climbedRocks = 0;
    createdNodes = [];
    storyFlags = [];

    // Reset completion tracker
    isCompleted = false;

    // Clear unwanted HTML elements
    CHOICE_ONE.style.visibility = "hidden";
    CHOICE_TWO.style.visibility = "hidden";

    // Reset HTML elements
    
    CONTINUE_BUTTON.innerHTML = "Continue";

    // Reset story
    currentNode = getNode("N1");
    document.getElementById("history-log").replaceChildren();
    document.getElementById("alerts-list").replaceChildren();
    currentNode.expandNode();
    resetProgress();
}


// Event Listeners for story progression
if (CHOICE_ONE)
{
    CHOICE_ONE.addEventListener("click", () => {
        if (qteActive)
        {
            choose_qte(1);
        }
        else
        {
            currentNode.switchNode(0);
        }
    })
}

if (CHOICE_TWO)
{
    CHOICE_TWO.addEventListener("click", () => {
        if (qteActive)
        {
            choose_qte(2);
        }
        else 
        {
            currentNode.switchNode(1);
        }
    });
}

if (CONTINUE_BUTTON)
{
    CONTINUE_BUTTON.addEventListener("click", () => currentNode.updateStory());
    document.addEventListener("keydown", (event) => {
    if (event.key === "Enter")
    {
        CONTINUE_BUTTON.click();
    }
});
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
// seconds is for length of QTE, onTimeout is a function for what happens if the user runs out of time, onChoice is a function for what happens when the user succeeds
function start_qte(seconds, onTimeout, onChoice) {
    console.log("started qte")
    console.log("success function " + qteChoiceAction)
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

    
    console.log("success function " + qteChoiceAction)

    timer.textContent = qteTimeLeft;
    container.hidden = false;

    qteInterval = setInterval(function() {
        qteTimeLeft--;
        console.log(qteTimeLeft)

        timer.textContent = qteTimeLeft;

        if (qteTimeLeft <= 0) {
            const timeoutAction = qteTimeoutAction;

            stop_qte();

            showGameAlert("Time is up!");
            add_history_entry("The timed choice expired.");

            // Lerik's story logic can provide the consequence.
            if (typeof timeoutAction === "function") {
                console.log("timeoutAction")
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
    console.log("choose qte")
    if (!qteActive) {
        return false;
    }

    const choiceAction = qteChoiceAction;

    // stop_qte(); - Lerik comented out because mutliple clicks are necessary

    if (typeof choiceAction === "function") {
        console.log("calling function")
        choiceAction(choiceNumber);
    }

    return true;
}

// Stuff Lerik added. Mostly for compatability with JSON
let qteCounters = {
    climbedRocks: 0
};

function fall()
{
    console.log("fall")
    currentNode = getNode("N11");
    currentNode.expandNode();
}

function climb(choiceNumber)
{
    
    qteCounters.climbedRocks++;
    console.log("Climbed Rocks: " + qteCounters.climbedRocks)
    if (qteCounters.climbedRocks < 3)
    {
        console.log(choiceNumber)
        // Cause fail on wrong input
        if (choiceNumber === 1)
        {
            console.log(CHOICE_ONE.innerHTML)
            if (CHOICE_ONE.innerHTML === "Loose Rock")
            {
                if (qteTimeoutAction && typeof qteTimeoutAction === "function")
                {
                    qteTimeoutAction();
                    stop_qte();
                }
            }
        }
        else
        {
            console.log(CHOICE_TWO.innerHTML)
            if (CHOICE_TWO.innerHTML === "Loose Rock")
            {
                if (qteTimeoutAction && typeof qteTimeoutAction === "function")
                {
                    qteTimeoutAction();
                    stop_qte();
                }
            }
        }

        // Swap buttons
        console.log("Swap")
        let temp = CHOICE_ONE.innerHTML;
        CHOICE_ONE.innerHTML = CHOICE_TWO.innerHTML;
        CHOICE_TWO.innerHTML = temp;
    }
    else
    {
        qteCounters.climbedRocks = 0;
        console.log("climb")
        stop_qte();
        currentNode = getNode("N12");
        currentNode.expandNode();
    }
}

function style_qte(buttonOneText, buttonTwoText)
{
    CHOICE_ONE.style.visibility = "visible";
    CHOICE_TWO.style.visibility = "visible";
    CHOICE_ONE.innerHTML = buttonOneText;
    CHOICE_TWO.innerHTML = buttonTwoText;    
}

const functionList = {
    fall: fall,
    climb: climb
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


    // Commented out duplicate event listeners due to a bug with QTEs - Lerik
    // if (CHOICE_ONE) {
    //     CHOICE_ONE.addEventListener("click", function() {
    //         choose_qte(1);
    //     });
    // }

    // if (CHOICE_TWO) {
    //     CHOICE_TWO.addEventListener("click", function() {
    //         choose_qte(2);
    //     });
    // }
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
const beginButton = document.getElementById("begin-adventure");
const welcomeOverlay = document.getElementById("welcome-overlay");
const nameError = document.getElementById("name-error");

// Listen for the player to click Begin Adventure
beginButton.addEventListener("click", function() {
    // Get the name entered by the player
    characterName = characterNameInput.value.trim();

     // Require at least one letter or number in the character name (validate before looping through the three names)
    const namePattern = /[a-zA-Z0-9]/;

        // Check that the name contains at least one letter or number
        if (!namePattern.test(characterName)) {
        nameError.textContent = "The character's name must contain at least one letter or number.";
        return;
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

function completeProgress() {
    currentStage = totalStages;
    updateProgress();

}

function resetProgress() {
    currentStage = 1;
    updateProgress();
}
