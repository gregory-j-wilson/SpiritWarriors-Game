// Episode Four: "The Circle of Light" — third week of April 2018
const PARK_SETUP = [
  `Friday night, after Sabbath supper. They walk Earl home to the Mission, then keep walking — west on Murdock, across the Little Arkansas, into Central Riverside Park. The city opens its hand and lets go of you there: huge old trees, wet grass, crickets, the river sliding by in the dark. In the middle of the park is a wide concrete circle ringed with lights that shift slowly from blue to violet to gold.`,
  `The nudge comes to all three at once. *Here. Tonight. Watch.*`,
  `Big Ronnie is sitting alone against a lamppost at the edge of the circle, his red cap in his hands. He quit Cutter's crew on Monday. The crew wants to make an example of him.`,
  `Two men come out of the trees. Dex — tall, wiry, gray hoodie, the one running the crew now that Cutter has vanished. And a short, thick man in a sleeveless shirt carrying a length of pipe. The air goes cold. The crickets go quiet. All of them, at once.`,
  `The pipe comes down on Ronnie's forearm with a sound like a bat on a fence post.`,
];

const RONNIE_SAVED = [
  `Then Travis Cutler steps out of the trees, hoarse. "Enough. Leave him, Dex." Dex stares. "I said GO." They run. Travis looks longest at Marcus — and then he's gone too. "TRAVIS!" Marcus shouts into the dark. Nobody answers.`,
  `Caleb checks Ronnie's arm the way he'd check a calf's leg. Bruised, not broken. Ronnie is shaking. "I felt Him," he says. "All week. Jesus. Standing in the corner of my room."`,
  `John kneels on the concrete beside him. "Repentance isn't cleaning yourself up first, man. It's surrender. You hand Him the keys."`,
  `Ronnie holds his red cap in both hands. He hands Him the keys.`,
  `And I will tell you what I saw, because nobody else in that park could. The heavy gray coat came off Ronnie Hale's shoulders and blew away like smoke. Light came down through the cottonwoods. There was a sound like wind in a thousand trees, though not one leaf moved. There is joy in the presence of the angels of God over one sinner who repents. I was there for that joy. I am always there for it.`,
  `Caleb starts to sing, low: "It is well..." Ronnie laughs and cries at the same time. "It's gone. I feel so light."`,
  `"Welcome home, brother," John says.`,
];

export default {
  num: 4,
  title: 'The Circle of Light',
  when: 'The third week of April 2018',
  places: 'Central Riverside Park · Wellspring Chapel · Sunflower Grill in Delano · Harbor Light',
  song: 'And one was lit tonight beneath the trees.',
  leaves: 4,
  closing: [
    `Sunday, 10 p.m., Harbor Light. Seven pizzas and fifty-three men. Daniel divides them perfectly, because of course he does. Gloria looks at the six young men around the kitchen and says, "A whole litter."`,
    `Earl sets down his harmonica. "I remember," he says. "My daddy's chaplain. Little Baptist fella from Arkansas. He'd gather the praying men before night watch and pray over the camp. Said those fellas fought a war nobody else could see, so everybody else could sleep." He smiles. "He called 'em *Spirit warriors.*"`,
    `Six young men look at each other. Nobody says it out loud. Not yet.`,
    `And at 1:30 that morning, a thin young man with a scar climbs Hattie Brooks's porch steps off Ninth Street. The motion light catches him. He doesn't run. He sets a new porch light bulb in its box on the welcome mat, with a note: *Sorry. Wasnt me.* And under it, smaller: *Tell Marcus.*`,
    `*And the light shines in the darkness, and the darkness did not comprehend it.* (John 1:5, NKJV)`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `Monday. The enemy does not take defeat quietly. Overnight, someone smashed Hattie's porch light. Someone gouged the Mission's back-door keypad with a screwdriver around 3 a.m. — the lock held. Tyler's phone is full of threats from numbers he doesn't know. The thief comes to steal, kill and destroy.`,
          `John started a group text Sunday night: John, Marcus, Caleb. No title. They agree to pray at nine every night, wherever they are. Two or three gathered, even across a city.`,
          `Tuesday, Gene Hollis meets him at the door holding a bud vase. Margaret's first rose opened Monday — the same day the enemy was breaking lights. "I set it on her plate," Gene says. "I feel like I'm eating with a memory." Then: "Can I come to your church Sunday? I'll buy lunch."`,
        ],
      },
      { k: 'scene', p: PARK_SETUP },
      {
        k: 'choice',
        prompt: 'The pipe is going up again. Dex is coming straight at John. What does John do?',
        options: [
          {
            label: 'Stand his ground, stay open-handed, and speak.',
            light: 30,
            p: [`Dex swings. John doesn't swing back — he just leans, and the fist goes past his ear. Caleb has caught the short man's wrist at the top of the pipe's swing and is holding it like a fence post. "Sir, I'm going to need you to put that down." John stands up straight.`],
          },
          {
            label: 'Dive on top of Ronnie to shield him.',
            light: 20,
            p: [`John throws himself over Ronnie. The pipe doesn't come down — Caleb has caught the man's wrist at the top of the swing. "Sir, I'm going to need you to put that down." Dex swings at John's head and misses. John gets to his feet.`],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Dex is glaring at him. And behind Dex, in the unseen, something much bigger than Dex is glaring too. The cold coming off it makes the circle lights look dim. They aren't dim. It's the dark that has grown.`,
        ],
        foe: 'The Claim of the Dark',
        lie: '"Who are you to stop us? He\'s ours. He\'s always been ours."',
        prompt: 'Which sword does John draw?',
        cards: [
          {
            ref: 'Philippians 2:9–10',
            text: '"Therefore God also has highly exalted Him and given Him the name which is above every name, that at the name of Jesus every knee should bow, of those in heaven, and of those on earth, and of those under the earth,"',
            tier: 1,
            why: 'The lie asked "who are you?" The answer isn\'t who John is — it\'s whose Name he carries. Every knee bows at that Name, including the knees under the earth. John says it, and the dark has to stop.',
          },
          {
            ref: 'Luke 10:19',
            text: '"Behold, I give you the authority to trample on serpents and scorpions, and over all the power of the enemy, and nothing shall by any means hurt you."',
            tier: 2,
            why: 'Very strong — Yeshua gives His disciples authority over the enemy\'s power. It answers "who are you?" But the authority flows from the Name itself, and Philippians 2 shows every knee bowing to it.',
          },
          {
            ref: 'James 4:7',
            text: '"Therefore submit to God. Resist the devil and he will flee from you."',
            tier: 3,
            why: 'A true promise, and John is resisting. But tonight the lie is a claim of ownership over Ronnie, and that claim is broken by the Name above every name.',
          },
          {
            ref: 'Psalm 82:4',
            text: '"Deliver the poor and needy; Free them from the hand of the wicked."',
            tier: 4,
            why: 'It tells John what to do, and he\'s doing it. But it doesn\'t speak to the dark\'s claim that Ronnie belongs to it.',
          },
        ],
        after: [
          `"In the name of Yeshua the Messiah," John says, "leave this man alone. He doesn't belong to you anymore."`,
          `Dex stops cold, mid-step, as if he walked into a wall.`,
          ...RONNIE_SAVED,
        ],
      },
      {
        k: 'scene',
        p: [
          `Sunday, the back row at Wellspring is full: John, Marcus, Caleb, Gene in a gray suit with a rosebud in his lapel, and Ronnie in a blue sling and his red cap. Pastor Whitaker shakes Ronnie's good hand. "Son, you are welcome here." Ronnie tells him everything. The pastor says one word: *baptism.*`,
          `Lunch at the Sunflower Grill in Delano. Red vinyl booths, a pie case, a faded sunflower on the window. Gene laughs his first big laugh in fourteen months — and chokes on his chicken-fried steak.`,
          `A young Korean-American man in glasses with a Meridian Aeronautics lanyard is out of the next booth before anyone else moves, arms around Gene from behind. John has his phone out, calling 911, and he's praying out loud. "You breathed life into Adam. Breathe into Gene."`,
          `The third thrust works.`,
          `The young man's name is Daniel. He recites Genesis 2:7 in Hebrew, still shaking, then writes יהוה on a napkin. "I don't think I ever really believed He was sitting at the table with me." John looks at Gene, breathing, laughing again. "Yeah. I think He might be."`,
          `John writes the fourth line that night: *And one was lit tonight beneath the trees.*`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          `Monday, 6 a.m. Marcus goes to unlock the Mission's back door and stops. The keypad has been gouged with a screwdriver, the plastic chewed up like an animal got at it. The lock held. At 9 a.m., Hattie calls: her porch light fixture is smashed on the steps. Tyler's phone is full of threats.`,
          `Officer Ortiz comes by with coffee and a new keypad. She gives the new code to three people: Marcus, the director, and Hattie. She puts up a motion-sensor light at Hattie's. "Nobody's seen Cutter since Saturday," she says. "Not even his crew. The worst thing he can do right now is hide."`,
          `Marcus stands at the back door with the new keypad glowing green, and feels the cold of something else entirely.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `A tower rises over the alley behind the Mission, gray as concrete, and it has a voice like a tired social worker.`,
        ],
        foe: 'The Tower of Things That Break',
        lie: '"Everything you build gets broken. The enemy is winning. It always wins down here."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: 'John 10:10',
            text: '"The thief does not come except to steal, and to kill, and to destroy. I have come that they may have life, and that they may have it more abundantly."',
            tier: 1,
            why: 'The lie pointed at the damage and said "the enemy wins." Yeshua names the thief\'s work — steal, kill, destroy — and in the same breath says He came to give life more abundantly. The broken keypad is the thief\'s signature. It isn\'t the last word.',
          },
          {
            ref: 'Nehemiah 4:14',
            text: '"Do not be afraid of them. Remember the Lord, great and awesome, and fight for your brethren, your sons, your daughters, your wives, and your houses."',
            tier: 2,
            why: 'A fighting word for a man guarding a door and a grandmother\'s porch — Nehemiah rebuilding a broken wall under threat. Strong. But John 10:10 answers "the enemy always wins" head-on with the life Yeshua brings.',
          },
          {
            ref: 'Isaiah 54:17',
            text: '"No weapon formed against you shall prosper, And every tongue which rises against you in judgment You shall condemn. This is the heritage of the servants of the LORD, And their righteousness is from Me," Says the LORD.',
            tier: 3,
            why: 'Good — the screwdriver didn\'t prosper; the lock held. But the lie is despair about the whole battle, and John 10:10 goes deeper, to why Yeshua came.',
          },
          {
            ref: 'Psalm 37:1',
            text: '"Do not fret because of evildoers, Nor be envious of the workers of iniquity."',
            tier: 4,
            why: 'Wise counsel not to fret. But it calms Marcus without answering the lie that the enemy is winning.',
          },
        ],
        after: [
          `The concrete tower crumbles into gravel. Marcus punches in the new code, and the door swings open on the smell of coffee and fifty men waking up. Life. More abundantly.`,
          `That night at nine, wherever they are, three phones buzz in the group text, and three young men pray. *Where two or three are gathered.*`,
        ],
      },
      { k: 'scene', p: PARK_SETUP },
      {
        k: 'choice',
        prompt: 'Dex and the man with the pipe are on Ronnie. What does Marcus do?',
        options: [
          {
            label: 'Read the whole park — every shadow, every exit.',
            light: 30,
            p: [
              `Marcus does what he does: he reads the park. Caleb has caught the pipe. John is facing Dex. And in the trees beyond the light, there's a third figure standing very still. Thin. Shaved head. Marcus's heart stops.`,
            ],
          },
          {
            label: 'Charge Dex.',
            light: 10,
            p: [
              `Marcus goes for Dex, but John is already there, standing straight up with no fists. Marcus pulls up short. Beyond the light, in the trees, a thin figure is standing very still, watching. Marcus's heart stops.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `"In the name of Yeshua the Messiah," John says, "leave this man alone. He doesn't belong to you anymore." Dex stops like he hit a wall.`,
          ...RONNIE_SAVED,
          `On the Murdock bridge after midnight, Marcus can't stop looking back at the trees. Caleb tells him what his dad used to say about cattle that break the fence: "The ones that run off the farthest are usually the ones circling back."`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Monday morning, Hattie calls the Mission. Marcus listens, and has to sit down on the back step.`,
          `A new porch light bulb in its box on the welcome mat. A note in rough block letters: *Sorry. Wasnt me.* And under it, smaller: *Tell Marcus.*`,
          `Marcus holds the phone against his chest and laughs and cries at the same time. Earl, sitting next to him, doesn't ask. He just puts a hand on his back.`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: [
          `Wednesday, Daybreak, the slow hour after the rush. John and Marcus are at the window table, and this time Caleb sits down with them on his break. It still feels like a miracle that he's allowed to.`,
          `"My dad used to say a man needs brothers," he tells them. He learned to pray on the combine at harvest, under the stars, he says, two in the morning, with a thermos of coffee. Marcus tells them Big Ronnie quit Cutter's crew on Monday because of what happened under the bridge. The crew wants to make an example of him.`,
          `Thursday, Caleb and Marcus go to Tyler's first choir practice in two years, at Hattie's little white church off Ninth with the steeple that leans slightly east. An old woman takes Tyler's hand. He sings "It Is Well with My Soul." Caleb films it for John, who is on the clock at Lamplight. Ray watches the video over John's shoulder and wipes his eye.`,
          `Friday, Caleb brings his mama's bread to Sabbath supper, baked in a cast-iron pan on his hot plate. Four at the table now. *Behold, how good and how pleasant it is for brethren to dwell together in unity.*`,
        ],
      },
      { k: 'scene', p: PARK_SETUP },
      {
        k: 'choice',
        prompt: 'The short man raises the pipe for a second swing at Ronnie\'s head. Caleb is closest. What does he do?',
        options: [
          {
            label: 'Catch the man\'s wrist at the top of the swing — and hold it.',
            light: 30,
            p: [
              `Caleb has wrestled steers and thrown hay bales since he was nine. He steps in and catches the man's wrist at the very top of the swing, and holds it. The pipe hangs in the air. Caleb's voice is polite, almost gentle. "Sir, I'm going to need you to put that down."`,
            ],
          },
          {
            label: 'Shout, "Hey! HEY!" to startle him.',
            light: 15,
            p: [
              `"HEY!" The man flinches, and the pipe's swing goes wide, clanging off the lamppost. He raises it again. This time Caleb steps in and catches his wrist and holds it. "Sir, I'm going to need you to put that down."`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `The man is strong, and he's pushing. And over Caleb, in the unseen, a familiar tower leans down. It sounds like the city itself.`,
        ],
        foe: 'The Tower of the Farm Kid',
        lie: '"You\'re just a farm kid. This is a city fight. You don\'t belong here."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Psalm 82:4',
            text: '"Deliver the poor and needy; Free them from the hand of the wicked."',
            tier: 1,
            why: 'The lie said Caleb doesn\'t belong in this fight. God says the opposite: delivering the needy from the hand of the wicked is exactly his business — literally, here, a hand holding a pipe. It doesn\'t matter where he\'s from. It matters whose he is.',
          },
          {
            ref: 'Psalm 144:1',
            text: '"Blessed be the LORD my Rock, Who trains my hands for war, And my fingers for battle—"',
            tier: 2,
            why: 'Wonderful for a farm kid — every hay bale was training. It answers "you\'re just a farm kid." But it\'s about his readiness; Psalm 82:4 is about God\'s call to rescue Ronnie, right now.',
          },
          {
            ref: 'Joshua 1:9',
            text: '"Have I not commanded you? Be strong and of good courage; do not be afraid, nor be dismayed, for the LORD your God is with you wherever you go."',
            tier: 3,
            why: 'Strong and true — wherever you go, even a city park. It steadies Caleb. But the lie was about belonging, not fear.',
          },
          {
            ref: 'Deuteronomy 31:6',
            text: '"Be strong and of good courage, do not fear nor be afraid of them; for the LORD your God, He is the One who goes with you. He will not leave you nor forsake you."',
            tier: 4,
            why: 'A good courage verse, much like Joshua 1:9. It holds him up. But it doesn\'t speak to his calling to this fight.',
          },
        ],
        after: [
          `The man's arm goes slack. The pipe clatters to the concrete. And John, beside him, stands up and says, "In the name of Yeshua the Messiah, leave this man alone. He doesn't belong to you anymore." Dex stops like a wall.`,
          ...RONNIE_SAVED,
        ],
      },
      {
        k: 'scene',
        p: [
          `Caleb checked Ronnie's arm like a calf's leg, gently, and said it was bruised, not broken, and Ronnie believed him because he sounded like a farmer.`,
          `That night he adds two names to the sticky note over his mattress. *RONNIE.* And after Sunday lunch at the Sunflower Grill, where a young engineer saved Gene's life with the Heimlich, *DANIEL.*`,
          `Six names. The note is getting crowded. He doesn't mind.`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          `Sunday lunch, the Sunflower Grill in Delano. Red vinyl booths, a long counter, a pie case, a faded painted sunflower on the window. Daniel sits alone in a booth with his notebook and a club sandwich. He told himself he'd try it this week. He doesn't know why it was on his mind.`,
          `In the next booth, a big loud table: an old man in a gray suit with a rosebud in his lapel, a huge young man in a blue sling and a red cap, a farm kid, a lean guy, and a guy with a bandaged hand. They're laughing like a family. Daniel tries not to watch. He watches.`,
          `The old man laughs a huge, rolling laugh — and then he stops. His hands go to his throat. His face starts turning a color faces shouldn't turn.`,
          `The waitress screams.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Daniel took a first-aid course at Meridian Aeronautics last year. What does he do?',
        options: [
          {
            label: 'Move. Now. Before he can think about it.',
            light: 30,
            p: [
              `For once in his life, Daniel doesn't think first. He's out of the booth and behind the old man, fist above the navel, other hand over it, the way the trainer showed them. One thrust. Two. Behind him, the guy with the bandaged hand is on the phone with 911, and he's praying out loud: "You breathed life into Adam. Breathe into Gene."`,
              `Three. A chunk of chicken-fried steak flies across the table, and the old man gasps in a huge breath.`,
            ],
          },
          {
            label: 'Hesitate — run through the steps in his head first.',
            light: 15,
            p: [
              `*Fist above the navel, thumb side in...* Two seconds go by, which is a long time. Then Daniel is up and behind the old man. A guy with a bandaged hand is calling 911 and praying out loud: "You breathed life into Adam. Breathe into Gene." The third thrust works.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Daniel sits down in the booth with them because his legs won't hold him. The waitress, about seventy, who calls everyone "hon," is crying. Gene keeps patting Daniel's arm.`,
          `"You breathed life into Adam," Daniel says, shaky. "Genesis two seven." Then, because he's Daniel, he says it in Hebrew. *Vayyipach b'appav nishmat chayyim.* The table goes quiet.`,
          `"You know Hebrew?" says the one called John. They talk. Daniel tells them about the Korean church in another state, the two years floating, the notebooks. "I fill them with questions. I believe. I just wonder if He's real *down here.*"`,
          `The big one in the sling, Ronnie, says, "He's real like that, man." Like it's the simplest thing in the world. He got saved two nights ago.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `The library-tower over Daniel's life is cracked from foundation to roof now. It is making its last stand, here, in a diner booth, over a pile of napkins.`,
        ],
        foe: 'The Tower of the Empty Library',
        lie: '"God is in your books. Not here. Not at a diner table."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Revelation 3:20',
            text: '"Behold, I stand at the door and knock. If anyone hears My voice and opens the door, I will come in to him and dine with him, and he with Me."',
            tier: 1,
            why: 'The lie said God isn\'t at the table. Yeshua says He comes in and *dines* with whoever opens the door — the very picture of a shared meal. He isn\'t only in books. He wants to sit at the table with Daniel.',
          },
          {
            ref: 'Genesis 2:7',
            text: '"And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living being."',
            tier: 2,
            why: 'Powerful — Daniel just watched God answer a prayer from this very verse, at this very table. It shows God at work "down here." But Revelation 3:20 speaks to Daniel\'s own invitation: Yeshua wants to dine with *him.*',
          },
          {
            ref: 'Psalm 139:7',
            text: '"Where can I go from Your Spirit? Or where can I flee from Your presence?"',
            tier: 3,
            why: 'True — there\'s nowhere God isn\'t, diners included. But it speaks of God\'s presence everywhere, not His invitation to fellowship, which is what Daniel is missing.',
          },
          {
            ref: 'Hebrews 11:6',
            text: '"But without faith it is impossible to please Him, for he who comes to God must believe that He is, and that He is a rewarder of those who diligently seek Him."',
            tier: 4,
            why: 'A fine word for a seeker, and Daniel has been diligent. But today the question isn\'t whether God rewards seeking. It\'s whether He sits down with you.',
          },
        ],
        after: [
          `The library-tower comes down. Not in flames. More like an old building being taken apart brick by brick, gently, by careful hands, so the bricks can be used for something else.`,
          `Daniel takes a napkin and writes four Hebrew letters on it: יהוה. "I don't think I ever really believed He was sitting at the table with me."`,
          `John looks at Gene, breathing and laughing again. "Yeah. I think He might be."`,
        ],
      },
      {
        k: 'scene',
        p: [
          `That night at Harbor Light, seven pizzas and fifty-three men. Daniel divides the slices perfectly. Gloria calls them "a whole litter." He's in a group text now. He has no idea how that happened so fast.`,
          `At home after midnight he starts a new notebook. Not *QUESTIONS (vol. 5).* On the first page he writes: *He was at the table.*`,
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          `All week, since the bridge, Ronnie has felt Someone standing in the corner of his room. Not scary. Just there. Watching him the way his grandmother used to watch him eat.`,
          `On Monday he tells Dex he's out. Dex laughs. Then Dex stops laughing. "You know what happens to guys who walk."`,
          `Friday night, Ronnie goes to Central Riverside Park, across the Little Arkansas on Murdock, because it's the only place in the city that feels like it's breathing. He sits against a lamppost at the edge of the big concrete circle, where the lights turn slowly blue and violet and gold. He holds his red cap and doesn't know what he's waiting for.`,
          `The crickets stop. All at once.`,
          `Dex comes out of the trees with a short, thick guy carrying a pipe. Ronnie doesn't even get up in time. The pipe comes down on his forearm, and the pain is white.`,
          `Then three guys are there out of nowhere. A farm kid catches the pipe guy's wrist in the air like it's nothing. The one from the bridge — John, the one whose hand Ronnie cut — stands straight up, no fists, and says, "In the name of Yeshua the Messiah, leave this man alone. He doesn't belong to you anymore."`,
          `Dex stops like he hit a wall. And then Cutter, *Travis*, steps out of the trees, hoarse, and says "I said GO," and they're gone.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Ronnie is sitting on the concrete holding his arm, shaking. The farm kid is checking it. John is kneeling next to him. And the coat — the heavy gray coat — is pulling at him one last time, harder than ever.`,
        ],
        foe: 'The Coat',
        lie: '"You hurt his hand. You held Tyler. You\'ve gone too far. He won\'t take you now."',
        prompt: 'John is opening his mouth to speak. Which sword does the Father put in John\'s hand for Ronnie?',
        cards: [
          {
            ref: 'Romans 5:8',
            text: '"But God demonstrates His own love toward us, in that while we were still sinners, Christ died for us."',
            tier: 1,
            why: 'The lie listed Ronnie\'s sins and said "too far." This verse says Christ died for us *while* we were still sinners — not after we cleaned up. The man whose hand Ronnie cut is kneeling next to him to prove it.',
          },
          {
            ref: '1 John 1:9',
            text: '"If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."',
            tier: 2,
            why: 'A promise of full cleansing, and Ronnie will need it in a minute. But first he has to believe God would even want him. Romans 5:8 answers that: the love came first.',
          },
          {
            ref: 'Colossians 1:13',
            text: '"He has delivered us from the power of darkness and conveyed us into the kingdom of the Son of His love,"',
            tier: 3,
            why: 'This is exactly what\'s about to happen to Ronnie. But it describes the rescue; Romans 5:8 opens the door to it by answering "you\'ve gone too far."',
          },
          {
            ref: 'Luke 15:10',
            text: '"Likewise, I say to you, there is joy in the presence of the angels of God over one sinner who repents."',
            tier: 4,
            why: 'Heaven is about to throw a party. But Ronnie can\'t see that yet. He needs to know he\'s loved before he can believe anyone is celebrating.',
          },
        ],
        after: [
          `"I felt Him," Ronnie says. "All week. Jesus. Standing in the corner of my room."`,
          `"Repentance isn't cleaning yourself up first, man," John says. "It's surrender. You hand Him the keys."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'This is the moment. What does Ronnie do?',
        options: [
          {
            label: 'Hand Him the keys. All of them.',
            light: 50,
            p: [
              `Ronnie holds his red cap in both hands, and he prays the clumsiest, truest prayer anybody has ever prayed in Central Riverside Park. He tells Jesus everything. Tyler. The hand. The cars. All of it. And he says, "You can have it. All of it. Me."`,
              `And the coat comes off. He feels it go — it slides off his shoulders and blows away like smoke, and he sits up straighter than he has in years. Light comes down through the trees. There's a sound like wind in a thousand cottonwoods, though not one leaf moves.`,
              `"It's gone," Ronnie says, laughing and crying at the same time. "It's gone. I feel so *light.*"`,
              `"Welcome home, brother," John says. The farm kid, Caleb, is singing, low: "It is well..."`,
            ],
          },
          {
            label: '"I... need to think about it."',
            light: 10,
            p: [
              `John nods, not pushing. They sit there in the circle of light for a long time, the crickets slowly starting up again. Ronnie keeps feeling the Someone in the corner of his room, except now the corner is the whole park.`,
              `Finally he says, "Okay. Okay. I'm done thinking." And he hands Him the keys. The coat comes off his shoulders and blows away like smoke. "It's gone," he says. "I feel so *light.*"`,
              `"Welcome home, brother."`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `After midnight, Ronnie goes home to his mother's house on the north side with a bag of frozen peas on his arm. He lies awake smiling at the ceiling.`,
          `Sunday, he's in the back row at Wellspring in a blue sling and his red cap. Pastor Whitaker shakes his good hand. "Son, you are welcome here." Ronnie tells him everything, right there in the aisle. The pastor says, "Then you'll want to be baptized. You tell the whole world whose you are now."`,
          `At lunch at the Sunflower Grill, an old man named Gene nearly chokes to death, and a quiet engineer saves him, and the engineer says he wonders if God is real "down here."`,
          `"He's real like that, man," Ronnie says, with his whole chest. Two days saved, and he's already preaching.`,
        ],
      },
    ],
  },
};
