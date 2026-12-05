// Episode Ten: "White as Snow" — December 2018 to January 23, 2019 (Volume One finale)
const DECEMBER = [
  `Hanukkah comes in December, the Feast of Dedication — and Yeshua walked in the Temple at that feast, in winter, John 10 says, right in the Good Shepherd chapter. Earl texts the group in ALL CAPS: HE NEVER IS. Nobody is sure what it means, and everybody agrees it's correct.`,
  `The Mission rebuild is under way. The Coles have started a house church on the west side on Fridays — Nathan leads singing, Rachel leads prayer, Caden runs the slides — and there's a menorah next to their Christmas tree. Bo is in the state prison at El Dorado now, and he writes Travis every week. On December 15, at Wellspring, Gene Hollis marries Dorothy Lane, with Margaret's last rose on the altar.`,
];

const ICE = [
  `December 22, 7:22 p.m. An ice storm. John has twenty-two Amazon stops left. On a road along the Big Ditch — the floodway on the west side — the Honda hits black ice, spins, and slides all the way down the bank to the bottom.`,
  `Silence. The engine ticks. John's nose is bleeding. There's a cut over his eye. His wrist won't bend. The car won't start.`,
];

const RESCUE_ICE = [
  `They come. Nathan gets there first, with Rachel's thermos. Caleb in his farm truck with chains on the tires. Marcus, with Earl's blanket. Ronnie, Daniel, Tyler. And Hazel and Dominic in Hazel's old Buick, doing twenty miles an hour with the hazards on the whole way. On the east side, Ann is on her knees.`,
  `They pull the Honda out of the Big Ditch with Caleb's truck and a chain. Then they split up John's last twenty-two packages and deliver every one of them in the ice. "It's what we do," Ronnie says.`,
  `At Ann's apartment in Bradley Fair, John cries with his head in his mother's lap like he's seven years old. He sleeps fourteen hours. Earl sits by the bed and reads Psalm 127:2 over him: *For so He gives His beloved sleep.* The tower over John dissolves like frost on a windshield when the sun hits it.`,
];

const LOAD = [
  `The Wednesday after Christmas, Daybreak, at a table with a sign Caleb made: RESERVED FOR THE KINGDOM.`,
  `They share the load. Marcus will lead the 13th Street house church, with Earl. The Coles will lead the west side, with Tyler. Daniel will run the app — and teach John. Caleb keeps the sticky notes (four of them now). Ronnie takes the south side. Dominic, Hazel and the Coles will look after Dominic's mom.`,
  `And John will keep the Sabbath. "He *makes* me lie down," Ann told him. Psalm 23:2. "We'll help Him," Marcus says.`,
  `That night John waters the plant.`,
];

export default {
  num: 10,
  title: 'White as Snow',
  when: 'December 2018 – January 23, 2019',
  places: 'The Big Ditch in an ice storm · Daybreak · the county jail at dawn · the Arkansas River at the Keeper',
  song: 'And every one was lit by the same Hand.',
  leaves: 10,
  finale: true,
  closing: [
    `January 2, 2019, 6 a.m. Travis Cutler walks out of the county jail into falling snow, free. Marcus is waiting. He puts Earl's blanket around Travis's shoulders. "It was always yours." They remember the snowy night under the bridge when Travis was seventeen, and they say Isaiah 1:18 together — *though your sins are like scarlet, they shall be as white as snow* — and then they sit down on the step, back to back.`,
    `January 20, the new Harbor Light Mission is dedicated. The new black walnut sign, carved in Walt's shop, has Haggai 2:9 underneath. Marcus holds the door. "After you, Earl."`,
    `January 23. Sundown, 5:32. Snow is falling on the Keeper of the Plains, and the fire pots are lit around his feet. Ronnie lifts the shofar and blows, and it rolls out over both rivers.`,
    `Pastor Whitaker, in waders, stands waist-deep in the Arkansas River and baptizes Walter James Pruitt, seventy-nine years old. Walt comes up out of the cold water gasping and laughing, and looks at the sky. "Hank," he shouts, "I'm in the river!" Travis stands in the water beside him. He was already baptized; he doesn't need to be again. He just wanted to stand there. Afterward, the two old rotten boards stand back to back in the river.`,
    `And now let me show you what I saw. On the bank, in the snow, every one of them — John, Marcus, Caleb, Daniel, Ronnie, Tyler, Travis, the Coles, Dominic, Hazel, Ann, Hattie, Earl, Gene and Dorothy, Ray, Mrs. Albright, Señora Delgado bundled in her chair — every one was wearing armor. Their hearts were burning like flames and overflowing like rivers. And when the brothers lifted their hands, there were swords in them, and shields, lifted up in the night.`,
    `John finishes his song that night. The tenth line: *And every one was lit by the same Hand.* Ivy asks if Ronnie can do the horn again.`,
    `Almost a year has gone by since a young man sat down in a worn armchair by an east window and said, "Here I am, Father." The plant has ten leaves. A square of wood that says WHITE AS SNOW sits on the table beside it. Somewhere in a prison, a man named Dex is writing letters nobody has read yet.`,
    `You may be wondering, by now, who I am. I'll tell you. But not yet.`,
    `For now, only this: Somebody sees you. Somebody always has.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      { k: 'scene', p: DECEMBER },
      {
        k: 'scene',
        p: [
          `John's December: Amazon peak season, ten-hour routes. The Mission build site on his days off. Shifts at the shelter. Lamplight on Tuesday, Thursday and Sunday. He quietly pays Dominic's family's electric bill. He meets with the Coles. The app has twenty-three dots now, and the messaging keeps crashing, and he's up until two fixing it. Lonnie from the Mission died, and John sang at the funeral. Thirty-four people came to house church last Friday.`,
          `He has worked two Sabbaths in a row. He stopped lighting the candles. The plant hasn't been watered in two weeks.`,
          `There's a tower over John now. It isn't made of anything evil. It's made of good things, stacked too high. That's the quietest kind.`,
        ],
      },
      { k: 'scene', p: ICE },
      {
        k: 'choice',
        prompt: 'At the bottom of the Big Ditch, bleeding, John picks up his phone. What does he open first?',
        options: [
          {
            label: 'The Amazon app — to see how he can still finish the route.',
            light: 10,
            p: [`He opens the Amazon app first. Twenty-two stops. A map. A timer. He stares at it, and the tower over him says, *Finish it. It all depends on you.* And John Perez, sitting in a dead car in the dark with his own blood dripping on the screen, whispers the truest thing he has said in a month: "I can't."`],
          },
          {
            label: 'The SpiritWarriors app — and press HELP. For himself.',
            light: 30,
            p: [`He almost opens the Amazon app. His thumb is right over it. Then he stops, and opens the SpiritWarriors app instead, and looks at the big red button he has watched other people press for months. He's never pressed it for himself. Not once. He whispers, "I can't." And the tower over him hears it, and starts to shake.`],
          },
        ],
      },
      {
        k: 'battle',
        p: [`The tower made of good things leans over the Honda like a snowdrift about to fall.`],
        foe: 'The Tower of Good Things',
        lie: '"It all depends on you. If you stop, it all falls apart."',
        prompt: 'Which sword does John finally draw — for himself?',
        cards: [
          {
            ref: 'Matthew 11:28',
            text: '"Come to Me, all you who labor and are heavy laden, and I will give you rest."',
            tier: 1,
            why: 'The lie was "it all depends on you" — Nathan\'s old lie, now in John\'s own ears. Yeshua answers with an invitation: *come to Me* and I will give you rest. Not "work harder," not "manage better." Come. It\'s the verse embroidered on his mother\'s pillow. It\'s the one the Father whispers to him in the ditch.',
          },
          {
            ref: 'Psalm 127:2',
            text: '"It is vain for you to rise up early, To sit up late, To eat the bread of sorrows; For so He gives His beloved sleep."',
            tier: 2,
            why: 'Rising early and sitting up late is vanity — He gives His beloved sleep. A perfect word for John\'s month. Earl will read it over him tomorrow. But Matthew 11:28 is the invitation John needs to accept right now, in the ditch.',
          },
          {
            ref: 'Exodus 18:18',
            text: '"Both you and these people who are with you will surely wear yourselves out. For this thing is too much for you; you are not able to perform it by yourself."',
            tier: 3,
            why: 'Jethro\'s counsel to Moses — you can\'t do it alone. Exactly right, and Ann will bring it up soon. But it\'s advice for restructuring; tonight John needs rest from the Shepherd Himself.',
          },
          {
            ref: 'Galatians 6:2',
            text: '"Bear one another\'s burdens, and so fulfill the law of Christ."',
            tier: 4,
            why: 'John has been carrying everybody\'s burdens. True and good. But aimed here, it could feed the lie — carry more. Tonight it\'s his turn to let them carry his.',
          },
        ],
        after: [
          `*Come to Me, all you who labor and are heavy laden.* The Father whispered it. John heard it. He presses HELP — for himself — and the phone dies in his hand.`,
          `It doesn't matter. The alert already went out.`,
          ...RESCUE_ICE,
        ],
      },
      {
        k: 'scene',
        p: [
          `Ann's counsel, at her kitchen table the next day, with his wrist in a brace: Moses and Jethro. "This thing is too much for you, mijo." And: "The Sabbath isn't a rule. It's a gift." And then, opening his old Bible to Psalm 23: "*He makes me to lie down.* Makes. Sometimes He has to."`,
          ...LOAD,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      { k: 'scene', p: DECEMBER },
      {
        k: 'scene',
        p: [
          `Marcus has been watching John all December, and he doesn't like what he sees. John is everywhere. The Mission site, the shelter, the Coles, the app, Lonnie's funeral. Marcus knows exactly what it looks like when somebody is trying to earn something they already have. He used to see it in the mirror.`,
          ...ICE,
          `At 7:31, every phone on the map buzzes. HELP. John's dot, at the bottom of the Big Ditch. Then the dot goes gray. His phone has died.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Marcus is at the Mission build site. It\'s freezing. What does he grab on the way out the door?',
        options: [
          {
            label: 'Earl\'s old army blanket — the one he\'s keeping for Travis.',
            light: 30,
            p: [`He grabs the gray army blanket full of holes, the one he's kept folded for Travis since May. It has kept two boys alive in the snow before. It can do it again. He drives the ice at twenty miles an hour, praying the whole way.`],
          },
          {
            label: 'Nothing — just go, fast.',
            light: 10,
            p: [`He runs for the truck. Halfway there, he stops, turns around, and goes back for Earl's blanket. Some things you don't leave behind. Then he drives the ice at twenty miles an hour, praying.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          ...RESCUE_ICE,
          ...LOAD.slice(0, 2),
        ],
      },
      {
        k: 'battle',
        p: [`Marcus. Leading the 13th Street house church. Everybody nods like it's obvious. But as he sits at the RESERVED FOR THE KINGDOM table, a tower rises over his coffee cup, and it has a sixteen-year-old's face on its flag.`],
        foe: 'The Tower of the Street Kid',
        lie: '"You? A leader? You were a street kid who stole a purse. Leave it to the real ones."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: '1 Corinthians 1:27',
            text: '"But God has chosen the foolish things of the world to put to shame the wise, and God has chosen the weak things of the world to put to shame the things which are mighty;"',
            tier: 1,
            why: 'The lie said Marcus\'s past disqualifies him from leading. Paul says God *deliberately chooses* the ones the world counts out — so that the glory is His. A street kid leading a house church on 13th Street isn\'t a mistake. It\'s God\'s signature.',
          },
          {
            ref: '1 Timothy 4:12',
            text: '"Let no one despise your youth, but be an example to the believers in word, in conduct, in love, in spirit, in faith, in purity."',
            tier: 2,
            why: 'Don\'t let anyone look down on you — be an example. Strong encouragement for a young leader. But the lie wasn\'t about his age; it was about his past. 1 Corinthians 1:27 answers that.',
          },
          {
            ref: '2 Corinthians 12:9',
            text: '"And He said to me, \'My grace is sufficient for you, for My strength is made perfect in weakness.\'"',
            tier: 3,
            why: 'Grace is sufficient; strength in weakness. True and precious. But it answers "you\'re weak," not "you\'re disqualified."',
          },
          {
            ref: 'Exodus 4:12',
            text: '"Now therefore, go, and I will be with your mouth and teach you what you shall say."',
            tier: 4,
            why: 'God promising Moses the words. Good for a nervous leader. But Marcus isn\'t afraid of speaking. He\'s afraid of who he used to be.',
          },
        ],
        after: [
          `"Yeah," Marcus says, to nobody in particular, and laughs. "Yeah. I'll lead it. With Earl." Earl, across the table, raises his coffee cup. "Somebody's got to keep you humble, son."`,
        ],
      },
      {
        k: 'scene',
        p: [
          `January 2, 2019, 6 a.m. Snow. Marcus stands outside the county jail with Earl's blanket folded over his arm. The door buzzes. Travis Cutler walks out into the snow, free.`,
          `Marcus puts the blanket around his shoulders. "It was always yours."`,
          `They remember the night under the bridge when Travis was seventeen and the snow came down like this. They say Isaiah 1:18 together — *though your sins are like scarlet, they shall be as white as snow* — with the snow falling on them. Then they sit down on the jail's front step, back to back.`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      { k: 'scene', p: DECEMBER },
      {
        k: 'scene',
        p: [
          `Caleb has been writing verses on John's cup sleeves all December — rest verses, Sabbath verses, Psalm 23 over and over. John has been taking the cups without reading the sleeves. Caleb has noticed.`,
          ...ICE,
          `At 7:31, every phone buzzes. HELP. John. The Big Ditch. Then his dot goes gray.`,
          `Caleb looks out his window. The streets are glass. Every news channel is telling people to stay home.`,
        ],
      },
      {
        k: 'battle',
        p: [`The farm truck is downstairs. The chains are in the bed. And a tower rises out of the ice storm, sensible and calm, sounding a lot like a weather report.`],
        foe: 'The Tower of "Wait Till Morning"',
        lie: '"The roads are glass. It\'s too dangerous. Somebody else will go. Wait till morning."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Ecclesiastes 4:10',
            text: '"For if they fall, one will lift up his companion. But woe to him who is alone when he falls, For he has no one to help him up."',
            tier: 1,
            why: 'The lie said wait — let John sit alone in the ditch till morning. Ecclesiastes says *woe to him who is alone when he falls.* John is the one who fell tonight, and a brother lifts up his companion. Literally, with chains.',
          },
          {
            ref: 'Galatians 6:2',
            text: '"Bear one another\'s burdens, and so fulfill the law of Christ."',
            tier: 2,
            why: 'Bear one another\'s burdens — tonight the burden is a Honda in a ditch. Strong. Ecclesiastes 4:10 paints the exact picture: one fallen, one lifting.',
          },
          {
            ref: 'Proverbs 17:17',
            text: '"A friend loves at all times, And a brother is born for adversity."',
            tier: 3,
            why: 'A brother is born for adversity — and this is adversity. Good. But it\'s a description of brothers, not an answer to "wait till morning."',
          },
          {
            ref: 'Isaiah 43:2',
            text: '"When you pass through the waters, I will be with you; And through the rivers, they shall not overflow you. When you walk through the fire, you shall not be burned, Nor shall the flame scorch you."',
            tier: 4,
            why: 'Waters and fire — it was the shield in the Mission fire. But tonight is ice, and the question isn\'t whether Caleb will be safe. It\'s whether John will be alone.',
          },
        ],
        after: [
          `Caleb puts on his boots. He chains up the farm truck in the parking lot in the freezing rain in six minutes flat, which is a personal record. He drives to the Big Ditch at fifteen miles an hour, singing "It Is Well" the whole way.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'At the Big Ditch, the Honda is at the bottom of an icy bank. Everybody is looking at Caleb. What does he do?',
        options: [
          {
            label: 'Hook the chain to the frame, not the bumper, and pull slow.',
            light: 30,
            p: [`"Not the bumper," Caleb says, lying on his back in the slush, hooking the chain to the frame. "Bumper'll rip right off." He pulls slow, in low gear, with Ronnie and Marcus pushing and Nathan steering, and the Honda comes up out of the Big Ditch inch by inch like a calf being born. Everybody cheers.`],
          },
          {
            label: 'Gun it. Get it done fast.',
            light: 10,
            p: [`He guns it. The chain snaps tight, the truck slides sideways on the ice, and the Honda's bumper comes off in one piece. Everybody stares at it. "Okay," Caleb says. "Frame. Slow." The second try works.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          ...RESCUE_ICE.slice(1),
          ...LOAD,
          `Caleb takes down all four sticky notes, the feed-store receipt and the corkboard, and copies every name onto one big sheet of butcher paper. There are a lot of them. At the top he writes: *GOD SETS THE SOLITARY IN FAMILIES.*`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      { k: 'scene', p: DECEMBER },
      {
        k: 'scene',
        p: [
          `The app has twenty-three dots now. Messaging keeps crashing under the load, and John has been up until two in the morning every night trying to fix it alone. Daniel has offered to help four times. John keeps saying, "I've got it."`,
          ...ICE,
          `At 7:31, Daniel's phone buzzes. HELP. John's dot, at the bottom of the Big Ditch. And then — the dot goes gray. Connection lost. Daniel tries to message the group. The messaging crashes.`,
        ],
      },
      {
        k: 'battle',
        p: [`The system is down. The one thing Daniel built to make sure nobody got lost again, and it's failing at the exact moment it matters. A tower rises out of the error message.`],
        foe: 'The Tower of the Failed System',
        lie: '"The system failed. He\'s off the map. You can\'t find what you can\'t see."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Psalm 139:9–10',
            text: '"If I take the wings of the morning, And dwell in the uttermost parts of the sea, Even there Your hand shall lead me, And Your right hand shall hold me."',
            tier: 1,
            why: 'The lie said John is off the map. Psalm 139 says there is no "off the map" with God — the uttermost parts of the sea, the bottom of the Big Ditch, even there His hand holds us. Daniel\'s app lost John. His Father didn\'t.',
          },
          {
            ref: 'Psalm 121:3',
            text: '"He will not allow your foot to be moved; He who keeps you will not slumber."',
            tier: 2,
            why: 'He who keeps you does not slumber — no outage in heaven. Very good. Psalm 139 speaks even more directly to "lost from sight."',
          },
          {
            ref: 'Psalm 127:1',
            text: '"Unless the LORD builds the house, They labor in vain who build it; Unless the LORD guards the city, The watchman stays awake in vain."',
            tier: 3,
            why: 'A builder\'s humility verse, and right for the app in the long run. But tonight the question isn\'t who builds the system. It\'s whether John is lost.',
          },
          {
            ref: 'Proverbs 3:5–6',
            text: '"Trust in the LORD with all your heart, And lean not on your own understanding; In all your ways acknowledge Him, And He shall direct your paths."',
            tier: 4,
            why: 'Trust, not your own understanding. True. But it doesn\'t answer the fear for John\'s location.',
          },
        ],
        after: [
          `*Even there Your hand shall hold me.* Daniel breathes. Then he thinks like an engineer again. The last ping before John's phone died is still in the server logs. He pulls it: a coordinate on the floodway road. He texts it to each person one by one, the old-fashioned way, skipping the broken group thread.`,
          `Nathan gets there first.`,
          ...RESCUE_ICE.slice(1),
        ],
      },
      {
        k: 'choice',
        prompt: 'At Daybreak, at the RESERVED FOR THE KINGDOM table, they\'re dividing the load. John looks at Daniel and says, "The app." What does Daniel say?',
        options: [
          {
            label: '"I\'ll run it. And I\'ll teach you — so you can rest."',
            light: 30,
            p: [`"I'll run it," Daniel says. "And I'll teach you how it works, so when you're on Sabbath, you're actually on Sabbath." John looks at him for a long time and then laughs, and it's the most relieved laugh Daniel has ever heard. They rewrite the messaging together over January, and it never crashes again.`],
          },
          {
            label: '"Only if you\'re sure you want to let go of it."',
            light: 15,
            p: [`John hesitates. Then he slides his laptop across the table. "I'm sure. Please." Daniel takes it like a man accepting something precious. "I'll teach you," he says. "So you can rest."`],
          },
        ],
      },
      { k: 'scene', p: [...LOAD.slice(1)] },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      { k: 'scene', p: DECEMBER },
      {
        k: 'scene',
        p: [
          ...ICE,
          `At 7:31, every phone buzzes. HELP. Ronnie is in his mom's kitchen eating leftover tamales. He's out the door with one still in his hand.`,
          `By the time he gets to the Big Ditch, Nathan, Caleb and Marcus are already at the bottom of the bank. John is sitting in the open door of the Honda with Earl's blanket around him and a thermos in his good hand, looking smaller than Ronnie has ever seen him.`,
          `Caleb has the chain on the frame. The truck pulls. The tires spin on the ice. The Honda doesn't move.`,
          `"Push!" Caleb yells. Ronnie gets behind the Honda with Marcus and Nathan and Tyler. They push. It doesn't move. They push harder. Ronnie's boots slide out from under him on the ice and he goes down on his face.`,
        ],
      },
      {
        k: 'battle',
        p: [`Lying on the ice, Ronnie hears an old voice. It's coming from the tower he thought fell in the summer. Towers rebuild.`],
        foe: 'The Tower of Not Enough Muscle',
        lie: '"It won\'t move. Not even you can move it. Give up."',
        prompt: 'Which sword does Ronnie draw?',
        cards: [
          {
            ref: 'Zechariah 4:6',
            text: '"\'Not by might nor by power, but by My Spirit,\' Says the LORD of hosts."',
            tier: 1,
            why: 'The lie said: even your muscle isn\'t enough. And it\'s right! But God says it was never supposed to be — not by might, not by power, but by My Spirit. For a man who used to be "just the muscle," this is freedom. He can push with everything he has and let God move the car.',
          },
          {
            ref: 'Philippians 4:13',
            text: '"I can do all things through Christ who strengthens me."',
            tier: 2,
            why: 'Through Christ who strengthens me — a great verse to push a car with. Strong. But it still puts the focus on Ronnie\'s strength. Zechariah 4:6 takes the weight off him entirely.',
          },
          {
            ref: 'Isaiah 40:31',
            text: '"But those who wait on the LORD Shall renew their strength; They shall mount up with wings like eagles, They shall run and not be weary, They shall walk and not faint."',
            tier: 3,
            why: 'Renewed strength — good. But "wait on the LORD" in the middle of a push is a slower word than this moment needs.',
          },
          {
            ref: 'Ecclesiastes 4:12',
            text: '"Though one may be overpowered by another, two can withstand him. And a threefold cord is not quickly broken."',
            tier: 4,
            why: 'Five men pushing is quite a cord. True. But it\'s still counting on human strength, and the lie was about exactly that.',
          },
        ],
        after: [
          `"Not by might," Ronnie says, getting up off the ice, "nor by power." He puts his shoulder back against the Honda. "But by My Spirit, says the LORD!" Everybody pushes. Caleb pulls slow in low gear. And the Honda comes up out of the Big Ditch inch by inch.`,
          `Ronnie whoops so loud a dog starts barking three streets away.`,
          ...RESCUE_ICE.slice(1),
        ],
      },
      {
        k: 'choice',
        prompt: 'At Daybreak, they\'re dividing the load. Somebody needs to take the south side. Everybody looks at Ronnie. What does he say?',
        options: [
          {
            label: '"I know those streets. I used to ride them with the crew. Yeah. I\'ll take it."',
            light: 30,
            p: [`"I know those streets," Ronnie says. "I used to ride them with the crew." He looks around the table. "Yeah. I'll take the south side." Marcus grins. "Workmanship, bro." Ronnie grins back. "Workmanship."`],
          },
          {
            label: '"Me? Lead? I\'m... I\'m the muscle."',
            light: 10,
            p: [`"Me? I'm... I'm the muscle." The whole table says, at the same time, "Ephesians two ten." Ronnie laughs and puts his face in his hands. "Okay. Okay! South side."`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          ...LOAD.slice(2),
          `January 23, sundown. Snow on the Keeper of the Plains. The fire pots lit. Pastor Whitaker in waders, waist-deep in the river, with Walt beside him. Daniel hands Ronnie the shofar.`,
          `Ronnie lifts it, and breathes from somewhere around his knees, and blows.`,
        ],
      },
    ],
  },
};
