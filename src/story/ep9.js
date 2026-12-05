// Episode Nine: "The Fire That Would Not Go Out" — July to September 2018
const SUMMER = [
  `Let me take you up high over the summer of 2018. Travis works days in Walt's shop on work release — the van brings him at 7 and takes him back at 6. Together they finish a rocking chair and give it to Señora Delgado. Travis's first crooked birdhouse hangs in the shop window. Dominic's mother is on dialysis now, and Hazel drives her there in her old Buick. Micah can read. Gene, eighty, proposes to Dorothy, seventy-eight, on one knee at the Sunflower Grill, and then can't get back up. Nathan's phone stays in a drawer from six to nine every night. Rachel sings again.`,
  `September 9 is Yom Teruah, the Feast of Trumpets. Daniel bought a shofar, a real ram's horn. Nobody can blow it. John tries. Marcus tries. Daniel turns purple. Then Ronnie — who played trumpet in junior high, which nobody knew — puts it to his lips, and it shakes the building. Earl sits very still. "That's what it's gonna sound like," he says. "When He comes." *For the Lord Himself will descend from heaven with a shout, with the voice of an archangel, and with the trumpet of God.* Over the city, the dark towers shudder.`,
  `On Yom Kippur the brothers fast — not to earn anything, but to remember what it cost. Marcus serves chili to forty-one people while fasting.`,
];

const FIRE = [
  `Saturday, September 22. The Sabbath ends at 7:22 p.m.`,
  `At 11:22 p.m., in the kitchen of Harbor Light Mission, an old wire behind the 1974 refrigerator sparks. By 11:24 the kitchen is full of smoke. By 11:26 there is fire in the ceiling.`,
];

const FIRE_BATTLE = {
  k: 'battle',
  p: [
    `The heat is a wall. The smoke is a black ceiling coming down. And out of the fire, in the unseen, come the fiery darts — dozens of them, hissing, each one a burning word.`,
  ],
  foe: 'The Fiery Darts',
  lie: '"You\'re going to die in here. Turn back. Nobody walks out of fire."',
  prompt: 'Raise the shield. Which sword goes with it?',
  cards: [
    {
      ref: 'Isaiah 43:2',
      text: '"When you pass through the waters, I will be with you; And through the rivers, they shall not overflow you. When you walk through the fire, you shall not be burned, Nor shall the flame scorch you."',
      tier: 1,
      why: 'The lie said nobody walks out of fire. God said, *When* you walk through the fire — not if — I will be with you, and the flame will not scorch you. It\'s a promise written for this exact hallway. The darts go out hissing against it.',
    },
    {
      ref: 'Daniel 3:25',
      text: '"\'Look!\' he answered, \'I see four men loose, walking in the midst of the fire; and they are not hurt, and the form of the fourth is like the Son of God.\'"',
      tier: 2,
      why: 'Shadrach, Meshach and Abednego — and the fourth Man in the fire with them. A thrilling witness. He is in this fire too. But it\'s a story; Isaiah 43:2 is a *promise* spoken directly to you.',
    },
    {
      ref: 'Psalm 91:11',
      text: '"For He shall give His angels charge over you, To keep you in all your ways."',
      tier: 3,
      why: 'Angels keeping watch — true and comforting. But it\'s general protection; the lie is specifically about fire, and Isaiah 43:2 answers fire by name.',
    },
    {
      ref: 'Deuteronomy 31:6',
      text: '"Be strong and of good courage, do not fear nor be afraid of them; for the LORD your God, He is the One who goes with you. He will not leave you nor forsake you."',
      tier: 4,
      why: 'Courage, and the Lord goes with you. Good. But it doesn\'t speak to the flames.',
    },
  ],
  after: [
    `The darts go out hissing against the shield of faith — a shield made not of their courage, but of the Father's faithfulness. And I will tell you what I saw, because the smoke was too thick for them to see it: there were not two men crawling down that hallway. There were three. The form of the fourth was like the Son of God.`,
    `At the end of the hall, in the back dorm, they find Earl. He is lying on the floor on top of Benny, covering him with his own body. Benny is breathing. Earl is not.`,
    `They drag them both out through the alley door. Behind them, the roof of the back dorm falls in.`,
  ],
};

const EARL_BATTLE = {
  k: 'battle',
  p: [
    `In the alley, under the red and blue lights, Earl lies on the wet pavement. No breath. His lips are gray. A paramedic is running toward them. And over Earl, in the unseen, stands the tallest, coldest tower of all.`,
  ],
  foe: 'The Tower of the Last Breath',
  lie: '"He\'s gone. It\'s over. Let him go."',
  prompt: 'Kneeling over Earl, what do you speak?',
  cards: [
    {
      ref: 'Psalm 118:17',
      text: '"I shall not die, but live, And declare the works of the LORD."',
      tier: 1,
      why: 'The lie said "it\'s over." This verse is a declaration spoken in the first person — *I shall not die, but live* — and it ends with a purpose: to declare the works of the LORD. Earl has a lot more declaring to do. Spoken together over him, it\'s a prayer and a sword at once.',
    },
    {
      ref: 'John 11:25',
      text: '"Jesus said to her, \'I am the resurrection and the life. He who believes in Me, though he may die, he shall live.\'"',
      tier: 2,
      why: 'The deepest truth there is — Yeshua is the resurrection and the life, and Earl will live forever whatever happens. Mighty. But tonight they\'re asking for Earl\'s breath *here*, and Psalm 118:17 asks for exactly that.',
    },
    {
      ref: 'Psalm 30:5',
      text: '"For His anger is but for a moment, His favor is for life; Weeping may endure for a night, But joy comes in the morning."',
      tier: 3,
      why: 'A promise that joy comes in the morning. It will. But it accepts a night of weeping, and they\'re not ready to accept that yet.',
    },
    {
      ref: 'Isaiah 41:10',
      text: '"Fear not, for I am with you; Be not dismayed, for I am your God. I will strengthen you, Yes, I will help you, I will uphold you with My righteous right hand."',
      tier: 4,
      why: 'Strength for the ones kneeling. True. But it speaks to them, not over Earl.',
    },
  ],
  after: [
    `"I shall not die, but live," they say over him together, "and declare the works of the LORD."`,
    `Earl coughs. A terrible, wonderful, wet cough. His eyes open. The first thing he does is reach into his jacket for his harmonica.`,
    `Forty-one people out of the long room. Six out of the back dorm. Benny. Earl. Forty-nine of forty-nine. Nobody dies.`,
  ],
};

export default {
  num: 9,
  title: 'The Fire That Would Not Go Out',
  when: 'July to September 2018',
  places: 'Harbor Light Mission (burning) · the curb at dawn · Sukkot booths on Wellspring\'s lawn',
  song: 'And one burned down to the ground, and would not go out.',
  leaves: 9,
  closing: [
    `Sukkot begins at sundown on September 23, on the lawn of Wellspring Chapel. Nine booths with roofs of cornstalks and cedar and borrowed Christmas lights. Ray closes Lamplight with a sign — CLOSED FOR THE FEAST — and brings twenty pizzas. Ann brings pozole. Officer Ortiz brings air mattresses. The church people come by the dozen, and strongholds fall on both sides, the church people's too.`,
    `On the last great day of the feast, John reads John 7:38: *He who believes in Me, as the Scripture has said, out of his heart will flow rivers of living water.* Gene and Dorothy announce a December wedding. And Earl, alive, plays "Amazing Grace" for three hundred people.`,
    `Walt, Travis and Marcus plan the rebuild: new wiring, a twelve-bed dorm, a new black walnut sign. The new keypad code will be 2223. Only I know that, and now you do.`,
    `*The fire shall ever be burning on the altar; it shall never go out.* — Leviticus 6:13`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      { k: 'scene', p: SUMMER },
      {
        k: 'scene',
        p: [
          ...FIRE,
          `At 11:31, John's phone screams. Red. HELP. Marcus's dot, at the Mission. A second later the group text: *FIRE. GET HERE.*`,
          `John is there in eight minutes. The alley is full of smoke and people in blankets. Marcus is counting heads, shouting names. "Forty-one from the long room. Six from the back. Benny's missing. He's deaf, he took his hearing aids out. And Earl —" Marcus's voice breaks. "Earl went back for him."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'The front of the building is in flames. The steel keypad door in the alley still opens to the back dorm hallway. Marcus is going in. What does John do?',
        options: [
          {
            label: 'Grab Marcus\'s belt and crawl in behind him, low, where the air is.',
            light: 30,
            p: [`"I've got you." John grabs the back of Marcus's belt, and they go in on their bellies, under the smoke, where there's still a hand's width of air. Marcus leads. John holds on. Two brothers, one rope.`],
          },
          {
            label: 'Try to stop Marcus. Wait for the firefighters.',
            light: 15,
            p: [`"Marcus, wait for the trucks!" Marcus looks back at him once. "It's Earl." John hears the sirens, still blocks away. He grabs Marcus's belt, and they crawl in together, under the smoke.`],
          },
        ],
      },
      FIRE_BATTLE,
      EARL_BATTLE,
      {
        k: 'scene',
        p: [
          `Dawn. The Mission is a black shell. The keypad on the alley door has melted into a gray lump.`,
          `Marcus sits on the curb with his head in his hands. John can see the new tower over him, already being built from the smoke: *You're nothing without the Mission. You failed.*`,
          `The brothers sit down on the curb on either side of him. Ronnie: Ephesians 2:10. "You ain't the building." Travis, there on a special pass Walt got for him: Hebrews 13:5. *I will never leave you nor forsake you.* John goes last: Haggai 2:9. *The glory of this latter temple shall be greater than the former.*`,
          `Marcus lifts his head. "Then we build it back," he says. "Better."`,
          `Walt, standing behind them in his feed cap: "I know a fella with a shop."`,
          `John writes the ninth line at 11:23 that night: *And one burned down to the ground, and would not go out.*`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      { k: 'scene', p: SUMMER },
      {
        k: 'scene',
        p: [
          ...FIRE,
          `Marcus wakes on his cot by the kitchen with his lungs full of something wrong. He opens his eyes, and the ceiling over the refrigerator is orange.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Forty-seven people are asleep in the building. What does Marcus do first?',
        options: [
          {
            label: 'Hit HELP on his phone, then run the rows shouting names.',
            light: 30,
            p: [`He presses HELP — every SpiritWarrior's phone in the city starts buzzing — and then he's in the long room, flipping on lights, shouting names, pulling blankets off. "Get up! Fire! Out the front! GO!" He knows every name. He uses every one. Forty-one out of the long room. Six out of the back dorm.`],
          },
          {
            label: 'Grab the fire extinguisher and try to put it out.',
            light: 10,
            p: [`He empties the extinguisher into the ceiling and the fire laughs at it. Wrong fight. He drops it, hits HELP, and runs the rows shouting names. "Fire! Out! GO!" Forty-one out of the long room. Six out of the back dorm.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `In the alley, he counts. Counts again. Two missing. Benny — deaf, his hearing aids out for the night. And Earl.`,
          `"Earl went back for him," somebody says.`,
          `John arrives, running. Marcus doesn't even say anything. He looks at the steel keypad door to the back hallway. John grabs the back of his belt. "I've got you." And they go in on their bellies, under the smoke.`,
        ],
      },
      FIRE_BATTLE,
      EARL_BATTLE,
      {
        k: 'scene',
        p: [
          `Dawn. Marcus sits on the curb across from the black shell of the Mission. The melted keypad. The smell. Years of his life, gone up in one night.`,
          `A new tower is going up over him in the smoke, and it's built out of every brick of that building. *You're nothing without the Mission. You failed them.*`,
          `Then the curb fills up. Ronnie sits down on one side. "Ephesians two ten, bro. You're His workmanship. You ain't the building." Travis, on a special pass Walt got for him, sits on the other: "*I will never leave you nor forsake you.* Hebrews thirteen five. You taught me that one." John, last: "Haggai two nine. *The glory of this latter temple shall be greater than the former.*"`,
          `Three swords. The tower comes down like a burned roof.`,
          `Marcus wipes his face with a sooty hand. "Then we build it back," he says. "Better."`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      { k: 'scene', p: SUMMER },
      {
        k: 'scene',
        p: [
          ...FIRE,
          `Caleb's phone buzzes him awake at 11:31. HELP. He's in his farm truck in his boots in two minutes, because farm kids sleep with their boots by the bed.`,
          `He gets to the alley as Marcus and John disappear through the steel door on their bellies, John holding Marcus's belt. Forty-seven people are standing in the alley in blankets and bare feet, coughing, some crying, an old man in his underwear holding a Bible.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Caleb can\'t go in after them — someone has to be out here. What does he do?',
        options: [
          {
            label: 'Organize the crowd: count heads, move people back, give the firefighters room.',
            light: 30,
            p: [`Caleb does what you do when the barn's on fire: he counts the animals and gets them clear. He moves everyone to the far end of the alley, counts them twice, and has a list of names ready when the first fire truck pulls in. "Forty-seven out. Two still inside, back dorm, with two of ours who went in after them." The captain looks at him. "You a firefighter?" "No, sir. Farm kid."`],
          },
          {
            label: 'Try to follow them in.',
            light: 10,
            p: [`He gets two steps inside and the heat drives him back like a hand on his chest. On his knees in the alley, coughing, he hears the Lord as clearly as he's ever heard Him: *Not this time. Out here.* So he gets up and starts counting heads.`],
          },
        ],
      },
      {
        k: 'battle',
        p: [`Minutes go by. Nobody comes out of the steel door. Smoke pours out of it. And the tower that rises over the alley is the cruelest one Caleb has ever seen, because it uses arithmetic.`],
        foe: 'The Tower of the Count',
        lie: '"Four inside. Too long. It\'s too late for all of them."',
        prompt: 'On his knees in the alley, which sword does Caleb draw?',
        cards: [
          {
            ref: 'Psalm 34:7',
            text: '"The angel of the LORD encamps all around those who fear Him, And delivers them."',
            tier: 1,
            why: 'The lie counted four people alone in a fire. Psalm 34:7 says the angel of the LORD is *camped all around* those who fear Him, and *delivers* them. Caleb can\'t go in. But Someone is already in there, camped around them.',
          },
          {
            ref: 'Psalm 91:11',
            text: '"For He shall give His angels charge over you, To keep you in all your ways."',
            tier: 2,
            why: 'Angels given charge over them — strong, and very close. Psalm 34:7 adds the word Caleb needs most: *delivers.*',
          },
          {
            ref: 'Isaiah 43:2',
            text: '"When you pass through the waters, I will be with you; And through the rivers, they shall not overflow you. When you walk through the fire, you shall not be burned, Nor shall the flame scorch you."',
            tier: 3,
            why: 'The exact promise John and Marcus are holding inside. Mighty. But it\'s spoken to the ones in the fire; Caleb is outside, and Psalm 34:7 gives him the deliverance to pray for.',
          },
          {
            ref: 'Psalm 46:1',
            text: '"God is our refuge and strength, A very present help in trouble."',
            tier: 4,
            why: 'A very present help — true. But it doesn\'t answer the arithmetic of "too late."',
          },
        ],
        after: [
          `Caleb prays Psalm 34:7 out loud on his knees in the alley, and the people from the Mission kneel down around him, one by one, in their blankets.`,
          `The steel door bangs open. John and Marcus come out dragging two men. Benny is breathing. Earl isn't. They lay him on the pavement and kneel over him and speak Psalm 118:17 together — *I shall not die, but live* — and Earl coughs and reaches for his harmonica.`,
          `Forty-nine of forty-nine. Caleb crosses the last two names off his list with shaking hands.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `The next day, Caleb builds the booths for Sukkot on Wellspring's lawn. He knows exactly how: cornstalks for the roofs, cedar for the frames, enough gaps to see the stars. He builds nine. The people from the burned Mission sleep in them, and the women sleep in the fellowship hall.`,
          `*You shall dwell in booths for seven days... that your generations may know that I made the children of Israel dwell in booths when I brought them out of the land of Egypt.* And the Word became flesh and dwelt among us — *tabernacled*, the Greek says. John 1:14.`,
          `On the first night, Caleb lies under a cornstalk roof and looks up through the gaps at the stars, and it's the closest to the farm he has felt in a year and a half. Except better. Because this time, the whole family is here.`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          SUMMER[0],
          `Daniel bought the shofar online. A real ram's horn, curled and polished. He reads about the Feast of Trumpets for weeks — Leviticus 23:24, the memorial of blowing of trumpets. He practices. He cannot get a sound out of it. Not one.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'September 9, Yom Teruah. Everyone has tried the shofar and failed. Ronnie is eyeing it. What does Daniel do?',
        options: [
          {
            label: 'Hand it to Ronnie. "Go for it."',
            light: 30,
            p: [`Daniel hands it over. Ronnie — who played trumpet in junior high, which nobody knew — sets his lips, breathes from somewhere around his knees, and blows. The sound shakes the windows. It shakes the building. Daniel feels it in his ribs. Earl, very quietly: "That's what it's gonna sound like. When He comes."`],
          },
          {
            label: 'Try one more time himself. He read the instructions.',
            light: 10,
            p: [`He tries again. He makes a noise like a goose with a cold. Everyone tries not to laugh and fails. Ronnie holds out his hand. "Can I?" He blows, and it shakes the building. Daniel laughs until he cries. Some things you can't learn from a book.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Yom Kippur. The Day of Atonement. The brothers decide to fast. Daniel has read everything about it: the scapegoat, the high priest, the blood on the mercy seat once a year. He fasts carefully, precisely, from sundown to sundown.`,
          `By the afternoon he's light-headed, and a thin voice has started up in his head.`,
        ],
      },
      {
        k: 'battle',
        p: [`It's an old voice. It sounds like religion.`],
        foe: 'The Tower of Earning',
        lie: '"Fast harder. Get it right. This is how you make yourself acceptable to God."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Isaiah 53:5',
            text: '"But He was wounded for our transgressions, He was bruised for our iniquities; The chastisement for our peace was upon Him, And by His stripes we are healed."',
            tier: 1,
            why: 'The lie turned the fast into a payment. Isaiah 53 says the payment has already been made — *He* was wounded, *He* was bruised, the chastisement was on *Him.* The brothers don\'t fast to earn atonement. They fast to remember what it cost Him.',
          },
          {
            ref: 'Hebrews 10:14',
            text: '"For by one offering He has perfected forever those who are being sanctified."',
            tier: 2,
            why: 'One offering, perfected forever — a powerful answer to "get it right." Excellent theology. Isaiah 53:5 brings the cost close and personal, which is what remembering is for.',
          },
          {
            ref: 'Ephesians 2:8–9',
            text: '"For by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, lest anyone should boast."',
            tier: 3,
            why: 'Not of works — true and foundational. But on the Day of Atonement, the best answer points to the Atonement itself.',
          },
          {
            ref: 'Isaiah 58:6',
            text: '"Is this not the fast that I have chosen: To loose the bonds of wickedness, To undo the heavy burdens, To let the oppressed go free, And that you break every yoke?"',
            tier: 4,
            why: 'God\'s chosen fast — setting people free. A good word, and Marcus is living it today serving chili. But it doesn\'t answer the lie about earning.',
          },
        ],
        after: [
          `Daniel sits down on the floor of his apartment and reads Isaiah 53 out loud, in English, then in Hebrew. *V'hu m'cholal mipp'sha'enu.* He was pierced for our transgressions.`,
          `He doesn't fast harder. He fasts thankfully. It is a completely different thing.`,
        ],
      },
      {
        k: 'scene',
        p: [
          ...FIRE,
          `At 11:31 Daniel's phone screams HELP. He doesn't get lost this time. He's at the Mission in seven minutes. While Marcus and John crawl into the back hallway and Caleb counts heads in the alley, Daniel opens the app and checks every dot — Ronnie, Travis's work-release address, Nathan, Tyler — and sends one message: *Mission fire. Everyone out but Earl and Benny. M+J went in. PRAY.*`,
          `Across the city, every phone on the map lights up, and every one of those people gets on their knees. And at the alley door, Earl comes out alive.`,
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      { k: 'scene', p: [SUMMER[0]] },
      {
        k: 'choice',
        prompt: 'September 9, Yom Teruah. Daniel\'s shofar has defeated everyone. Ronnie hasn\'t told anybody he played trumpet in junior high. What does he do?',
        options: [
          {
            label: '"Can I try?"',
            light: 30,
            p: [`"Can I try?" Daniel hands it over. Ronnie wets his lips, sets them the way Mr. Gutierrez taught him in seventh grade band, and blows from the bottom of his lungs.`],
          },
          {
            label: 'Keep quiet. He\'d probably mess it up in front of everyone.',
            light: 10,
            p: [`He keeps quiet. Then Daniel makes a noise like a goose with a cold, and everyone laughs, and Ronnie hears himself say, "Uh. I played trumpet. In junior high." Every head turns. Daniel hands it over. Ronnie blows from the bottom of his lungs.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `The sound shakes the building. It goes through the walls and the floor and Ronnie's own chest, and it doesn't stop when he stops. The whole room is silent. Ivy has her hands over her ears and her mouth open.`,
          `Earl says, very quietly, "That's what it's gonna sound like. When He comes." *With the trumpet of God.*`,
          `And I will tell you what Ronnie couldn't see. Over the whole city, every dark tower shuddered at that sound, like they'd heard it before, in a dream they didn't like.`,
          ...FIRE,
          `Ronnie gets the HELP alert at 11:31 and drives down from the north side so fast it's probably a sin. He gets there as Marcus and John come out of the alley door with Earl and Benny. He kneels with the others while they speak Psalm 118:17 over Earl, and Earl coughs, and Ronnie whoops so loud a firefighter jumps.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Dawn. The Mission is a black shell. Marcus is sitting on the curb with his head in his hands, and Ronnie can see it — not with his eyes, but he can see it — a tower going up over his brother, built out of every burned brick.`,
        ],
      },
      {
        k: 'battle',
        p: [`Ronnie sits down on the curb next to Marcus. He doesn't know what to say. He just knows he has to swing something.`],
        foe: 'The Tower of the Burned Building',
        lie: '"You\'re nothing without the Mission. It\'s gone, so you\'re gone. You failed them."',
        prompt: 'Which sword does Ronnie hand his brother?',
        cards: [
          {
            ref: 'Ephesians 2:10',
            text: '"For we are His workmanship, created in Christ Jesus for good works, which God prepared beforehand that we should walk in them."',
            tier: 1,
            why: 'The lie welded Marcus\'s identity to a building. Ephesians 2:10 — Ronnie\'s own verse, the one that tore down "just the muscle" — says Marcus is *God\'s workmanship.* The building was where Marcus worked. It was never who he was. "You ain\'t the building."',
          },
          {
            ref: 'Haggai 2:9',
            text: '"\'The glory of this latter temple shall be greater than the former,\' says the LORD of hosts. \'And in this place I will give peace,\' says the LORD of hosts."',
            tier: 2,
            why: 'A glorious promise for a burned building — the latter glory greater than the former! John will speak it in a minute. But first Marcus needs his identity back, and only then the building.',
          },
          {
            ref: 'Hebrews 13:5',
            text: '"Let your conduct be without covetousness; be content with such things as you have. For He Himself has said, \'I will never leave you nor forsake you.\'"',
            tier: 3,
            why: 'He will never leave you — and Travis is about to hand Marcus this one. True and good. But it comforts the loss without answering "you\'re nothing."',
          },
          {
            ref: 'Genesis 50:20',
            text: '"But as for you, you meant evil against me; but God meant it for good, in order to bring it about as it is this day, to save many people alive."',
            tier: 4,
            why: 'God can turn this for good, and He will. But Marcus isn\'t ready for that sentence yet; tonight it might sound like "be glad your building burned."',
          },
        ],
        after: [
          `"Ephesians two ten, bro," Ronnie says. "You're His workmanship." He bumps Marcus's shoulder with his own. "You ain't the building."`,
          `Marcus laughs — a cracked, smoky laugh — and some of the tower comes down. Travis, on a special pass, sits on his other side with Hebrews 13:5. John comes last with Haggai 2:9. And the rest of the tower falls like a burned roof.`,
          `"Then we build it back," Marcus says. "Better."`,
        ],
      },
    ],
  },
};
