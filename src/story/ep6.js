// Episode Six: "Back to Back" — the middle of May 2018
const RESCUE = [
  `2:23 a.m. John texts the group: *Prairie Star Motel. South Broadway. Room 22. Dex is there. GO.*`,
  `Let me take you up high. Five small lights are moving across Wichita in the dark, all converging on South Broadway. Marcus, already on the phone with Officer Ortiz. Caleb in his farm truck, in boots and pajama pants. Daniel. Ronnie. John. And on the east side and off Ninth Street, two women are already on their knees.`,
  `At the Prairie Star, Travis climbs out the bathroom window of Room 22 with Earl's blanket and runs across the back lots — weeds, broken concrete slabs, a rusted pickup on blocks, the railroad embankment black against the sky. Dex's crew comes after him: Dex driving, Bo with his pipe, and a man with a ponytail on foot.`,
];

const SABBATH_NAME = [
  `Friday at sundown, ten people crowd around John's little table, and for the first time, Ann Perez is there in person. She's small, her dark hair going silver at the temples in a clip, reading glasses pushed up on her head. She brings enchiladas and takes over the potatoes. She sees the plant and says, "Mijo. You watered it."`,
  `She lays her hand on the scar on Travis's face. "You're taller than I pictured. Come in, son. You're home."`,
  `Ann, Earl, John, Marcus, Caleb, Daniel, Ronnie (with a cake that says HAPPY BIRTHDAY because it was on sale), Tyler, Travis, and Mrs. Albright from across the hall, who is eighty-one and taught Ray Castillo to read in third grade.`,
  `Ann speaks the blessing over them: *The LORD bless you and keep you; The LORD make His face shine upon you, And be gracious to you; The LORD lift up His countenance upon you, And give you peace.*`,
  `Then she looks around the table. "What do you boys call yourselves?"`,
  `Marcus says it first. "SpiritWarriors."`,
  `Earl nods slowly. "The ones who fight a war nobody else can see, so everybody else can sleep."`,
  `"It's not a club," John says. "It's a church. Every Friday at sundown, here. We keep the Sabbath. We break bread. We open the Word. We pray. We hold each other to following Him for real. And then we go out into the dark together." They'll still go to Wellspring; Pastor Whitaker is their pastor. John reads Isaiah 61. Every hand goes into the middle of the table. Travis's hand, with a tattoo across the knuckles, goes in last.`,
  `That night John names the group text *SpiritWarriors.* He names his code folder *spiritwarriors* too. He saves it at 11:23.`,
];

export default {
  num: 6,
  title: 'Back to Back',
  when: 'The middle of May 2018',
  places: 'The Prairie Star Motel · Harbor Light · John\'s table · Wellspring\'s baptistry',
  song: 'And one came up out of the water, home.',
  leaves: 6,
  closing: [
    `Sunday at Wellspring Chapel, under a painted river behind the baptistry, Ronnie Hale is baptized, and his whoop makes the whole church cheer. *Buried with Him through baptism into death... that we also should walk in newness of life.*`,
    `And in the back row, after Pastor Whitaker's open invitation and Earl's hand on his fist, the heavy coat falls off Travis Cutler. He walks to the front. He confesses everything before the church, including what he did to Tyler. Then he asks, "See, here is water. What hinders me from being baptized?" And he's baptized in his donation-closet shirt and jeans — and he pulls Marcus into the water with him. Earl plays "Amazing Grace" in the back pew. I had been waiting six years to see that.`,
    `Monday at 9 a.m., Travis turns himself in downtown, with Marcus and John beside him. Officer Ortiz shakes his hand. "Let's go tell the truth." Marcus keeps Earl's blanket for him.`,
    `On John's laptop that night, after four nights of tutorials, there's a map of Wichita with one blinking dot on it: "J," at 13th Street and the Little Arkansas.`,
    `The SpiritWarriors have a name now. And the war nobody else can see is only just beginning.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `2:22 a.m. John's phone lights up on the nightstand. *theyre here.*`,
          `He's in the Honda in ninety seconds, shoes untied, driving south. The new radiator hose holds. Every red light is a year long.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `South Broadway is miles away. A tower rises up in front of him on the dark road, all clocks.`,
        ],
        foe: 'The Tower of Too Late',
        lie: '"You\'ll never get there in time. You\'ll be too late."',
        prompt: 'Which sword does John draw?',
        cards: [
          {
            ref: 'Isaiah 65:24',
            text: '"It shall come to pass That before they call, I will answer; And while they are still speaking, I will hear."',
            tier: 1,
            why: 'The lie was about time. God answers it with His own timing: before they call, He answers. He was already moving at the Prairie Star before Travis typed his text — two women were already praying, five lights were already moving. John isn\'t racing God\'s clock. He\'s joining it.',
          },
          {
            ref: 'Psalm 46:1',
            text: '"God is our refuge and strength, A very present help in trouble."',
            tier: 2,
            why: 'A very *present* help — God is already there in the trouble. Strong. But Isaiah 65:24 answers the timing itself: He answers before they call.',
          },
          {
            ref: 'Psalm 121:4',
            text: '"Behold, He who keeps Israel Shall neither slumber nor sleep."',
            tier: 3,
            why: 'True — God was awake at 2:22. It reassures John. But it doesn\'t answer the fear of being too late.',
          },
          {
            ref: 'Isaiah 41:10',
            text: '"Fear not, for I am with you; Be not dismayed, for I am your God. I will strengthen you, Yes, I will help you, I will uphold you with My righteous right hand."',
            tier: 4,
            why: 'John\'s keychain verse, and it steadies him. But the lie wasn\'t fear exactly — it was the clock.',
          },
        ],
        after: [`The tower of clocks shatters like a dropped watch. John drives on, steady now, praying out loud for Travis by name.`],
      },
      { k: 'scene', p: RESCUE },
      {
        k: 'choice',
        prompt: 'The ponytailed man is running straight at John across the back lot. What does John do?',
        options: [
          {
            label: 'Tackle him — low, hard, and then hold him down without hurting him.',
            light: 30,
            p: [
              `John goes low, like Ronnie would. The man goes down in the weeds, and John holds him there, talking the whole time — "Easy. Easy. Nobody needs to get hurt" — until three police cruisers come flying into the lot.`,
            ],
          },
          {
            label: 'Step aside and let him run.',
            light: 10,
            p: [
              `John steps aside — and the man runs straight toward Travis on the embankment. John turns and goes after him and brings him down in the weeds just in time.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Ronnie talks Bo down — just stands in front of him, unarmed, and says, "I don't belong to him anymore. I belong to Somebody else now." Bo drops the pipe. Caleb has blocked the side street with his farm truck. Three cruisers. Dex, Bo and the ponytailed man are arrested.`,
          `Officer Ortiz looks at all of them. "You people are going to give me gray hair."`,
          `Daniel arrives last — he went to the wrong motel. "We need a way to see each other on a map," he says. "In real time." John stares at him. An idea lands in him like a seed.`,
          `At dawn, in the Prairie Star lot, Marcus sits down on the curb back to back with Travis, the way they did in the snow. John stands far enough away to give them room.`,
          ...SABBATH_NAME,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          ...RESCUE,
          `Marcus calls Officer Ortiz while he drives. Then he parks across from the motel and runs the back lots in the dark like he's sixteen again, because he knows exactly where a scared kid would go. Toward the tracks. Always toward the tracks.`,
          `He finds Travis on the embankment, hands on his knees, Earl's blanket over his shoulders. "Travis."`,
          `By the time the cruisers have Dex and Bo and the ponytailed man in the backs of cars, the sky over South Broadway is going gray. Marcus walks Travis back to the Prairie Star lot. They sit down on the curb. And without saying anything, Marcus turns around and leans his back against Travis's back, the way they did in the snow, six years ago.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Back to back, Marcus can feel Travis breathing. And he can feel the old tower too, the one built out of a snowy night and a church lady's car.`,
        ],
        foe: 'The Tower of Lost Years',
        lie: '"Six years. You can\'t get them back. He\'ll never really forgive you."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: 'Joel 2:25',
            text: '"So I will restore to you the years that the swarming locust has eaten,"',
            tier: 1,
            why: 'The lie said the years are gone for good. God promises to restore the years the locusts ate. Marcus can\'t get them back — but God can, and He\'s doing it right now, on a curb at dawn.',
          },
          {
            ref: 'Genesis 50:20',
            text: '"But as for you, you meant evil against me; but God meant it for good, in order to bring it about as it is this day, to save many people alive."',
            tier: 2,
            why: 'Joseph and his brothers, reconciled after years — God meant it for good. A powerful parallel. But Joel 2:25 speaks straight to the lost years themselves.',
          },
          {
            ref: 'Proverbs 17:17',
            text: '"A friend loves at all times, And a brother is born for adversity."',
            tier: 3,
            why: 'This is the verse of this whole night — a brother born for adversity. But it doesn\'t answer the grief of the lost years.',
          },
          {
            ref: 'Ecclesiastes 4:9',
            text: '"Two are better than one, Because they have a good reward for their labor."',
            tier: 4,
            why: 'Two are better than one — true, back to back. But it doesn\'t speak to the six years.',
          },
        ],
        after: [
          `"It was never your fault," Travis says, to the sky.`,
          `"I should've come back for you."`,
          `A long pause. Travis laughs, a cracked little laugh. "You did. Just took you a while."`,
          `The tower of lost years falls over and lies in the weeds of the back lot next to the rusted pickup on blocks, and the sun comes up on it.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `At the Mission, Earl sees the blanket on Travis's shoulders and stops. "That's my blanket." Travis starts to take it off. Earl holds up a hand. "Keep it, son. It was always yours." *I will not leave you orphans; I will come to you.*`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Friday at sundown, at John\'s crowded table, Ann Perez asks, "What do you boys call yourselves?" Everyone looks around. What does Marcus do?',
        options: [
          {
            label: 'Say it. The name Earl remembered.',
            light: 40,
            p: [`Marcus clears his throat. "SpiritWarriors."`, ...SABBATH_NAME.slice(6)],
          },
          {
            label: 'Wait for John to answer.',
            light: 10,
            p: [
              `Marcus waits for John. John waits for Marcus. Ann waits for both of them, eyebrows up. Finally Earl elbows Marcus in the ribs. "Go on, son." Marcus laughs. "SpiritWarriors."`,
              ...SABBATH_NAME.slice(6),
            ],
          },
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: [
          ...RESCUE,
          `Caleb grew up driving a truck on dirt roads before he was old enough for a license. He sees Dex's car idling at the mouth of a side street off Broadway, waiting to pick up its crew. He doesn't think. He pulls his farm truck across the side street sideways and turns off the engine. Nobody's getting out that way.`,
          `Three cruisers come. Dex, Bo and the ponytailed man are arrested. Officer Ortiz looks at Caleb's truck parked crooked across the road and Caleb in boots and pajama pants, and she shakes her head. "You people are going to give me gray hair."`,
        ],
      },
      { k: 'scene', p: SABBATH_NAME.slice(0, 7) },
      {
        k: 'scene',
        p: [
          `"It's not a club," John says. "It's a church." Every Friday at sundown. Sabbath. Bread. The Word. Prayer. Holding each other to following Him for real.`,
          `Caleb looks around the table: ten people, a few weeks ago strangers. He loves them so much it scares him. Because everything he loved on the farm got sold.`,
        ],
      },
      {
        k: 'battle',
        p: [`A tower rises over John's little apartment, and it looks exactly like an auction sign at the end of a gravel road.`],
        foe: 'The Tower of the Auction Sign',
        lie: '"This won\'t last. Groups fall apart. Everything you love gets sold."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Matthew 16:18',
            text: '"And I also say to you that you are Peter, and on this rock I will build My church, and the gates of Hades shall not prevail against it."',
            tier: 1,
            why: 'The lie said this won\'t last. But John just said it isn\'t a club — it\'s a church. And Yeshua promised His church would stand against the very gates of Hades. It lasts because *He* builds it.',
          },
          {
            ref: 'Psalm 127:1',
            text: '"Unless the LORD builds the house, They labor in vain who build it; Unless the LORD guards the city, The watchman stays awake in vain."',
            tier: 2,
            why: 'Strong — when the Lord builds it, it\'s not in vain. It\'s close. But Matthew 16:18 gives the direct promise that His church will not be overcome.',
          },
          {
            ref: 'Ecclesiastes 4:12',
            text: '"Though one may be overpowered by another, two can withstand him. And a threefold cord is not quickly broken."',
            tier: 3,
            why: 'True — braided together with God, they\'re strong. But "not quickly broken" is a lesser promise than "shall not prevail against it."',
          },
          {
            ref: 'Psalm 133:1',
            text: '"Behold, how good and how pleasant it is For brethren to dwell together in unity!"',
            tier: 4,
            why: 'It describes this table perfectly. But it says how good it is, not that it will last.',
          },
        ],
        after: [
          `The auction sign falls over and the gravel road behind it turns into a road home. Caleb puts his hand in the middle of the table with everyone else's.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'At home that night, Caleb looks at the sticky note over his mattress. What does he do?',
        options: [
          {
            label: 'Add the new names — and write TRAVIS last, with "(free)."',
            light: 30,
            p: [`He adds *ANN. MRS. ALBRIGHT.* And at the bottom, after Monday, when Travis turns himself in: *TRAVIS (free).* Nine names. He knows a man can be free in a jail cell. He grew up on the Bible.`],
          },
          {
            label: 'Take the note down. It\'s getting too crowded — get a bigger piece of paper.',
            light: 20,
            p: [`He finds the back of a feed-store receipt and copies all the names onto it, carefully, and adds *TRAVIS (free)* at the bottom. Then he sticks the old note right next to it. He can't throw it away.`],
          },
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          RESCUE[0],
          `Daniel is awake instantly. He reads *Prairie Star Motel*, looks it up on his phone, and drives south on Broadway as fast as he legally can.`,
          `He pulls into the lot of the Prairie Star — the Starlite? No. He's at the *Starlite.* The motels all look the same in the dark. By the time he figures it out and gets to the right lot, the cruisers are already there, and Dex and Bo and a man with a ponytail are in handcuffs.`,
          `Everybody else is breathing hard, covered in weeds and gravel. Daniel stands there with his car keys in his hand, completely clean.`,
        ],
      },
      {
        k: 'battle',
        p: [`The library-tower is gone. But towers rebuild from old bricks. This one is small and sharp, and it sounds like a performance review.`],
        foe: 'The Tower of the Useless Brother',
        lie: '"You failed them. You got lost. You were useless when it counted."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Romans 8:28',
            text: '"And we know that all things work together for good to those who love God, to those who are the called according to His purpose."',
            tier: 1,
            why: 'The lie said getting lost was pure failure. But God works *all things* — even a wrong turn at the Starlite — together for good. Daniel getting lost is about to become the seed of something that will help the SpiritWarriors for years.',
          },
          {
            ref: '2 Corinthians 12:9',
            text: '"And He said to me, \'My grace is sufficient for you, for My strength is made perfect in weakness.\'"',
            tier: 2,
            why: 'A wonderful answer to feeling weak or useless: God\'s strength shows up in weakness. Very strong. But Romans 8:28 shows that the mistake itself will be turned into good.',
          },
          {
            ref: 'Proverbs 16:9',
            text: '"A man\'s heart plans his way, But the LORD directs his steps."',
            tier: 3,
            why: 'Even his wrong turns are within God\'s direction. True. But it doesn\'t answer the accusation of failure as fully.',
          },
          {
            ref: 'Micah 7:8',
            text: '"Do not rejoice over me, my enemy; When I fall, I will arise; When I sit in darkness, The LORD will be a light to me."',
            tier: 4,
            why: 'A defiant word after falling. Good. But it accepts the frame that Daniel "fell." He just got lost — and God had a plan for it.',
          },
        ],
        after: [
          `The tower crumbles. And as it does, an engineer's thought arrives in Daniel's head, fully formed. He turns to John.`,
          `"We need a way to see each other," he says. "On a map. In real time. So nobody gets lost again."`,
          `John stares at him like he just said something prophetic. Maybe he did.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Later that week, John says he\'s going to code the app himself. What does Daniel do?',
        options: [
          {
            label: 'Offer to help plan it — and let John write the code.',
            light: 30,
            p: [`Daniel sketches screens on six pages of graph paper: a map, dots with initials, a message thread. He hands them to John. "You write it. I'll help you think." It's the first time in a long time Daniel's mind has felt like a gift instead of a hiding place.`],
          },
          {
            label: 'Explain all the ways it could go wrong.',
            light: 10,
            p: [`He lists eleven technical risks. John listens to all eleven, nods, and says, "Okay. Will you help me with those?" Daniel blinks. Then he gets out his graph paper.`],
          },
        ],
      },
      { k: 'scene', p: SABBATH_NAME },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          ...RESCUE,
          `Ronnie comes around the rusted pickup on blocks and there's Bo, short and thick in his sleeveless shirt, pipe in his hand. Bo, who he used to ride with. Bo, who used to laugh at his jokes.`,
          `"Big Ronnie," Bo says. "Heard you got religion." He lifts the pipe.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Ronnie's fists close. He's bigger than Bo. He could end this in two seconds. And something is whispering to him, fast and hot, the way it always used to.`,
        ],
        foe: 'The Old Way',
        lie: '"Settle it the old way. You know how. Take the pipe and end it."',
        prompt: 'Which sword does Ronnie draw?',
        cards: [
          {
            ref: 'Romans 12:21',
            text: '"Do not be overcome by evil, but overcome evil with good."',
            tier: 1,
            why: 'The lie said the old way — fight evil with evil. Romans 12:21 says the way to win is to overcome evil *with good.* Ronnie\'s strength isn\'t going anywhere; it\'s just going to serve a different King now.',
          },
          {
            ref: 'Matthew 5:9',
            text: '"Blessed are the peacemakers, For they shall be called sons of God."',
            tier: 2,
            why: 'Blessed are the peacemakers — sons of God. Beautiful, and Ronnie is about to be one. But Romans 12:21 directly answers the "settle it the old way" temptation.',
          },
          {
            ref: 'Ephesians 6:15',
            text: '"and having shod your feet with the preparation of the gospel of peace;"',
            tier: 3,
            why: 'Ronnie\'s feet are shod with peace tonight — that\'s what will stop the darkness. A great piece of armor. But it\'s armor, not the sword that cuts this lie.',
          },
          {
            ref: 'Proverbs 15:1',
            text: '"A soft answer turns away wrath, But a harsh word stirs up anger."',
            tier: 4,
            why: 'Good tactics. But the lie isn\'t about Bo\'s anger. It\'s about Ronnie\'s.',
          },
        ],
        after: [
          `Ronnie's fists open. He takes one step forward, empty-handed, and stands there.`,
          `"I don't belong to him anymore, Bo," he says. "I belong to Somebody else now."`,
          `And I will tell you what I saw. The darkness that had come with Bo, a whole pack of it, rushed at Ronnie Hale — and stopped at his feet, like a wave stopping at a seawall. His feet were shod with the gospel of peace. It could not come past them.`,
          `Bo stares at him. Then he drops the pipe. It rings on the concrete.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `In the back of the cruiser later, Bo asks Officer Ortiz for a Bible. She raises her eyebrows. "I'll see what I can do."`,
          `Friday, at John's crowded table, Marcus says the name. "SpiritWarriors." Ronnie whoops so loud Mrs. Albright puts her hands over her ears.`,
          `And Sunday, at Wellspring, he goes down into the water in front of everybody — his mom, Tyler's grandma in an enormous purple hat, Officer Ortiz by the door, Gene and Dorothy — and comes up out of it shouting. The whole church cheers.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'In the back row, Travis Cutler is gripping the pew with white knuckles. Ronnie, still dripping, sees him. What does he do?',
        options: [
          {
            label: 'Pray for him, right there in the baptistry, eyes open.',
            light: 30,
            p: [`Ronnie stands in the water and prays for Travis with his eyes wide open, staring right at him. Earl puts his hand on Travis's fist. Pastor Whitaker gives the invitation. And Travis Cutler gets up.`],
          },
          {
            label: 'Climb out and go get him.',
            light: 20,
            p: [`Ronnie starts to climb out, dripping, and Pastor Whitaker gently puts a hand on his shoulder: *wait.* So Ronnie waits, and prays. Earl puts a hand on Travis's fist. And Travis gets up on his own.`],
          },
        ],
      },
    ],
  },
};
