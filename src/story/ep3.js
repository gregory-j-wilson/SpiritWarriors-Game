// Episode Three: "Where the Two Waters Meet" — Sabbath through Sunday, April 2018
const BRIDGE_AFTER = [
  `Then the darkness under the bridge starts to shrink back, the way shadows do when someone strikes a match. Up on the street above, Officer Renee Ortiz flashes her cruiser lights once. Just once. The crew scatters like birds.`,
  `Cutter stays. His hand is in his jacket pocket. Marcus steps in front of him — not fighting, just standing there. "I think I was where you are, Travis. And Somebody came for me. He's still coming for you." His voice cracks. "I'm not stopping again."`,
  `Cutter's hand comes out of the pocket. Empty. He looks at Marcus a long time. Then he walks off into the dark without looking back.`,
];

export default {
  num: 3,
  title: 'Where the Two Waters Meet',
  when: 'Sabbath through Sunday night, mid-April 2018',
  places: 'Under the bridge by the Keeper · Hattie\'s porch · Wellspring Chapel · Gene\'s roses',
  song: 'Some lamps are kept by mothers on their knees.',
  leaves: 3,
  closing: [
    `Sunday, 10 p.m. Ray Castillo hands John seven pizza boxes for Harbor Light and tells him, at last, where the brass lantern came from: his father kept it lit in a church window on Broadway so the woman bringing food would know he was still there. "You tell Marcus the pizza's from Hector."`,
    `At the Mission, Caleb is already at the sink washing dishes. Gloria, in her hairnet, pretends not to know the pizza is Ray's. Marcus looks around the kitchen at all of them and says, "What do you call this?" John: "Brothers, I guess."`,
    `Earl squints. His daddy's war, he says, the men on night watch — they had a name for each other. The ones who stayed awake so everybody else could sleep. He can't remember it.`,
    `The name was coming.`,
    `And under a different bridge, across town, a young man with a scar is holding an old gray army blanket full of holes. *No weapon formed against you shall prosper.* He doesn't know that verse yet. It already knows him.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `Saturday. The Sabbath. John rests "in the secret place of the Most High," as Psalm 91 says, and for most of the day that means sitting in the prayer chair with sunlight moving slowly across the floor.`,
          `He walks to the river in the afternoon and finds himself praying for Cutter — a man he has never met. It surprises him. It did not surprise me.`,
          `His mother calls. She knows about tonight. "I'll be on my knees from nine forty-five until you text me you're home, mijo." A pause. "Don't be a hero. Be a son. A hero thinks it all depends on him. A son knows it depends on his Father."`,
          `At sundown, John kneels on the floor by his bed and puts the armor on out loud. *The belt of truth. The breastplate of righteousness. My feet shod with the gospel of peace. The shield of faith. The helmet of salvation. The sword of the Spirit, which is the word of God.*`,
          `At 9:40, Marcus's rattling old pickup pulls up. "I asked Officer Ortiz to park on the street above the bridge," Marcus says. "Just in case. Faith prays. And then faith calls Officer Ortiz." Matthew 10:16. His foster mom made him memorize it when he was nine.`,
          `On the drive, Marcus tells him who Cutter is. Travis Cutler. Same foster home. They ran away together and slept back to back under that very bridge one snowy winter, under Earl's blankets. A church lady got Marcus out. Travis refused. Marcus has carried it for six years.`,
          `"Then let's go get them both," John says.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Under the bridge, 10 p.m. The Keeper's fire pots are burning above them, and the two rivers meet in the dark with a sound like a long breath. Five of Cutter's crew are waiting: Devon, a big young man in a red cap they call Big Ronnie, and others. Tyler stands among them, white as paper.`,
          `There is a heaviness hanging over them all, like a coat much too heavy for them.`,
          `Cutter is thin, pale, shaved head, a long scar from his left ear to his jaw. Marcus says, "Travis." Then, "I'm sorry."`,
          `For one second Cutter's face changes. Then it closes. "Get him."`,
          `Big Ronnie grabs Tyler by the collar and hauls him backward.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Ronnie has Tyler. The crew is moving. What does John do?',
        options: [
          {
            label: 'Step between them, with no fists — just his body and his words.',
            light: 30,
            p: [
              `John steps in. Ronnie slams him back into the iron railing so hard it rings, and something sharp opens a cut across the back of John's left hand. He barely feels it. He's looking Ronnie in the eyes.`,
            ],
          },
          {
            label: 'Tackle Ronnie to the ground.',
            light: 10,
            p: [
              `John goes low for the tackle, but Ronnie is a lineman and John is a pizza driver. Ronnie barely moves. He shoves John back into the iron railing, and a cut opens across the back of John's left hand. Lying against the rail, John remembers: the weapons of this war are not carnal.`,
            ],
          },
          {
            label: 'Run up to the street and get Officer Ortiz.',
            light: 15,
            p: [
              `It's wise — but it's thirty yards up a slope, and Tyler is being dragged. John takes two steps and stops. The nudge is clear: *Stay.* He turns back and steps in, and Ronnie slams him into the iron railing. A cut opens across the back of his left hand.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Five against two and an old man. The heaviness presses down. In the unseen, towers have risen all around the bridge like a ring of dark trees, and every one of them flies the same flag.`,
        ],
        foe: 'The Ring of Many Towers',
        lie: '"You\'re outnumbered. Five to two. Back down before you get hurt worse."',
        prompt: 'Which sword does John draw?',
        cards: [
          {
            ref: '2 Kings 6:16',
            text: '"So he answered, \'Do not fear, for those who are with us are more than those who are with them.\'"',
            tier: 1,
            why: 'The lie was a count: five to two. Elisha answered that exact lie when an army surrounded him — and God opened his servant\'s eyes to see the hills full of horses and chariots of fire. The count is wrong. It always is.',
          },
          {
            ref: 'Isaiah 54:17',
            text: '"No weapon formed against you shall prosper, And every tongue which rises against you in judgment You shall condemn. This is the heritage of the servants of the LORD, And their righteousness is from Me," Says the LORD.',
            tier: 2,
            why: 'A mighty blade, and it will echo over this very night. But it answers the threat of weapons; the lie was about numbers. 2 Kings 6:16 corrects the count itself.',
          },
          {
            ref: 'Ecclesiastes 4:12',
            text: '"Though one may be overpowered by another, two can withstand him. And a threefold cord is not quickly broken."',
            tier: 3,
            why: 'Lovely — John and Marcus and the Lord are a threefold cord. But it still counts on our side, two or three. The lie\'s real weakness is that it can\'t count the unseen army.',
          },
          {
            ref: 'Psalm 91:1',
            text: '"He who dwells in the secret place of the Most High Shall abide under the shadow of the Almighty."',
            tier: 4,
            why: 'This was John\'s Sabbath verse, and it\'s his shelter. But it is a place to rest, not a sword aimed at this lie. Tonight he needs to see the army.',
          },
        ],
        after: [
          `John looks straight at Ronnie. His voice comes out steady, quieter than he expected. "In Jesus' name. Let him go."`,
          `And Ronnie lets go. He doesn't know why. His hands just open. Tyler stumbles free.`,
          `Then, from the back of the bridge, out of the dark, comes Earl. Slow, in his plaid shirt, the harmonica already in his hand. He looks at Cutter. "Travis. I heard you crying at night that winter. I've prayed for you both every night since. I'm just an old drunk under a bridge." And he plays "Amazing Grace."`,
          ...BRIDGE_AFTER,
        ],
      },
      {
        k: 'scene',
        p: [
          `Marcus wraps John's hand in his bandanna. Officer Ortiz takes statements and follows them to a small white house with green shutters off Ninth Street, where the porch light is on and Hattie Brooks has been on her knees since nine. "Hattie," she'd told herself, "somebody's bringing him home."`,
          `She cleans John's hand at her kitchen table, bandages it, feeds everyone pound cake, and calls him "John the beloved." Tyler watches it all and finally asks, "How do you do that?"`,
          `"I don't," John says. "He does. It's not a religion thing. It's a Father thing."`,
          `At 1 a.m., John texts his mother. Ann calls back instantly. Around 10:15, she says, she felt something break loose. That was when Earl played.`,
          `John writes the third line: *Some lamps are kept by mothers on their knees.*`,
          `Sunday morning at Wellspring Chapel, a farm kid is sitting alone in the back row. John recognizes him — the barista. He sits down next to him. "Lamentations," John says. The kid smiles. "Three, twenty-two and twenty-three."`,
          `His name is Caleb. And around ten o'clock last night, he tells them, he woke up on his studio floor and prayed "for somebody by the river."`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          `Saturday, after sundown. Marcus sits in his pickup outside John's apartment with the engine running. Earlier today he called Officer Renee Ortiz and asked her to park on the street above the bridge tonight, just in case. Wise as serpents. Harmless as doves. Both.`,
          `On the drive, he tells John everything. Travis Cutler. Same foster home. They ran at sixteen and slept under the bridge south of the Keeper. Earl gave them half his blankets, and one snowy winter they slept back to back to stay alive.`,
          `Then a church lady came. She got Marcus out. Travis said church people were all fakes and wouldn't go.`,
          `"I left him there," Marcus says. "Six years."`,
          `"Then let's go get them both," John says.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `They park. Marcus looks down the slope at the bridge — *their* bridge — and the oldest tower in his life rises out of the river between him and it. It is made of a snowy night and a church lady's car and a boy who didn't get in.`,
        ],
        foe: 'The Tower of the One Left Behind',
        lie: '"It\'s your fault he\'s lost. You left him. You have no right to go after him now."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: 'Luke 15:4',
            text: '"What man of you, having a hundred sheep, if he loses one of them, does not leave the ninety-nine in the wilderness, and go after the one which is lost until he finds it?"',
            tier: 1,
            why: 'The lie said Marcus has no right to go after Travis. Yeshua says going after the lost one is exactly what the Shepherd does — and Marcus is walking with the Shepherd now. It turns guilt into a mission.',
          },
          {
            ref: 'Romans 8:1',
            text: '"There is therefore now no condemnation to those who are in Christ Jesus, who do not walk according to the flesh, but according to the Spirit."',
            tier: 2,
            why: 'Mighty against the accusation "it\'s your fault." Marcus is not condemned. But the lie also said "you can\'t go after him," and Luke 15:4 sends him down the slope.',
          },
          {
            ref: 'Proverbs 17:17',
            text: '"A friend loves at all times, And a brother is born for adversity."',
            tier: 3,
            why: 'True of Marcus and Travis — born for adversity, back to back in the snow. It stirs his love. But it doesn\'t answer the guilt or the "no right."',
          },
          {
            ref: 'Psalm 34:18',
            text: '"The LORD is near to those who have a broken heart, And saves such as have a contrite spirit."',
            tier: 4,
            why: 'Comfort for Marcus\'s broken heart, and the Lord is near. But tonight isn\'t for sitting with the hurt. It\'s for going after the one.',
          },
        ],
        after: [
          `The tower doesn't fall so much as melt, like snow on a warm curb. Marcus gets out of the truck.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Under the bridge, Cutter is waiting with five of his crew, and Tyler white as paper among them. A heaviness hangs over them like a wet coat.`,
          `Marcus says the name he hasn't said out loud in six years. "Travis." And then the thing he has wanted to say for six years. "I'm sorry."`,
          `Something moves in Travis's face. Then it shuts like a door. "Get him."`,
          `Big Ronnie grabs Tyler. John steps in and gets slammed into the railing. John says, "In Jesus' name, let him go," and Ronnie's hands open.`,
          `And then Earl comes out of the dark at the back of the bridge with his harmonica, and tells Travis he heard him crying that winter, and has prayed for them both every night since. He plays "Amazing Grace."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'The crew scatters at Officer Ortiz\'s lights. Travis stays, his hand in his jacket pocket. What does Marcus do?',
        options: [
          {
            label: 'Step in front of him, hands open, and tell him the truth.',
            light: 30,
            p: [
              `Marcus steps in front of Travis with his hands open. "I think I was where you are. And Somebody came for me. He's still coming for you, Travis." His voice cracks in the middle. "I'm not stopping again."`,
              ...BRIDGE_AFTER.slice(2),
            ],
          },
          {
            label: 'Shout for Officer Ortiz to come down.',
            light: 10,
            p: [
              `"Ortiz!" Travis's eyes go flat. He backs up a step, hand still in the pocket. Marcus's heart sinks. Then — gently — he steps forward anyway, hands open. "I'm not stopping again, Travis."`,
              ...BRIDGE_AFTER.slice(2),
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Marcus wraps John's bleeding hand in his bandanna. He follows Ortiz to Hattie Brooks's porch off Ninth Street, where the light is on and the pound cake is ready, because Hattie has been on her knees since nine.`,
          `Sunday morning, he parks in Wellspring Chapel's lot. He sits there with the engine running for four more minutes.`,
          `Then he turns the key off and goes in.`,
          `There's a back row. John is in it, and a farm kid named Caleb. They scoot over. Pastor Tom Whitaker, with a voice like an old wooden porch, preaches on the Shepherd who leaves the ninety-nine.`,
          `Marcus cries through the whole thing and doesn't care who sees.`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: [
          `Saturday night, the studio downtown. Caleb went to bed early because he opens Daybreak at five. The hot plate has cooled. The brick wall outside the window is black.`,
          `Around ten, he wakes up. Wide awake, all at once, the way he used to wake on the farm when a storm was coming and the cattle were restless.`,
          `There's no storm. But there's something. He can feel it, the way you can feel weather in your knees.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Caleb lies awake in the dark. What does he do?',
        options: [
          {
            label: 'Get on the floor and pray — even though he doesn\'t know for what.',
            light: 30,
            p: [
              `He rolls off the mattress onto his knees on the cheap carpet. "Lord, I don't know what this is. Somebody needs You. Somebody by the river." He has no idea why he says *river*. He keeps saying it.`,
            ],
          },
          {
            label: 'Get up and look out the window to see what\'s going on.',
            light: 10,
            p: [
              `He looks out at the brick wall. He leans and sees the slice of sky. Nothing. But the feeling won't leave. Finally he gets down on his knees right there by the window. "Somebody by the river, Lord." He doesn't know why he says it.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `As he prays, a thin, mocking tower stands over the studio. It's laughing at him. A farm kid on a cheap carpet, praying at a brick wall.`,
        ],
        foe: 'The Tower of Useless Prayer',
        lie: '"Your prayers on a studio floor don\'t reach anything. You don\'t even know who you\'re praying for."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'James 5:16',
            text: '"Confess your trespasses to one another, and pray for one another, that you may be healed. The effective, fervent prayer of a righteous man avails much."',
            tier: 1,
            why: 'The lie said Caleb\'s prayer doesn\'t reach anything. James says fervent prayer *avails much* — it accomplishes things. Caleb doesn\'t have to know who it\'s for. The Father knows exactly where to send it.',
          },
          {
            ref: 'Matthew 18:19',
            text: '"Again I say to you that if two of you agree on earth concerning anything that they ask, it will be done for them by My Father in heaven."',
            tier: 2,
            why: 'Strong, and it\'s happening tonight — across the city, Ann and Hattie are praying the same prayer, and they agree without knowing it. But Caleb doesn\'t know that yet. James 5:16 speaks to his prayer, alone, right now.',
          },
          {
            ref: 'Psalm 141:2',
            text: '"Let my prayer be set before You as incense, The lifting up of my hands as the evening sacrifice."',
            tier: 3,
            why: 'Beautiful: prayer rises like incense. It honors the prayer. But it doesn\'t answer "it doesn\'t reach anything" with the promise that it *does something*.',
          },
          {
            ref: 'Psalm 116:1',
            text: '"I love the LORD, because He has heard My voice and my supplications."',
            tier: 4,
            why: 'True — the Lord hears him. It\'s a good comfort. But being heard isn\'t the same as the prayer reaching the river. James says it avails much.',
          },
        ],
        after: [
          `He prays until 10:15. Then, all at once, the weight lifts, like a heavy bale finally off the truck. He doesn't know why. He lies back down and sleeps like a child.`,
          `At 10:15, a mile west, an old man under a bridge was playing "Amazing Grace," and the darkness was shrinking back. Caleb's prayer was in that. So were the prayers of two women on their knees, one on the east side and one off Ninth Street. Three people praying for the same bridge without knowing each other's names.`,
          `I knew all three.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Sunday morning. Wellspring Chapel, a little brick church with white trim and a squat bell tower. The sign out front says *ALL ARE WELCOME. COFFEE IS HOT.* This is Caleb's fourth Sunday. He sits in the back row, alone.`,
          `A young man with a bandaged left hand sits down right next to him. It's the guy from the coffee shop — the cup sleeve.`,
          `"Lamentations," the young man says.`,
          `Caleb smiles. "Three, twenty-two and twenty-three."`,
          `His name is John. A minute later, a lean young man slides in on John's other side: Marcus. They find out, after the service, about the bridge and the river and ten o'clock. And Caleb tells them he woke up at ten and prayed "for somebody by the river" until about 10:15.`,
          `Nobody says anything for a while. Then Marcus says, "Well. I guess that was you." *God sets the solitary in families.*`,
          `That afternoon Caleb kneels in an old man's rose garden south of the river, teaching a pizza driver and a mission worker the scratch test: scrape the bark with a thumbnail, and if it's green underneath, it's alive. Margaret Hollis used to do the same thing. Marcus finds the first red bud on her favorite bush by the steps.`,
          `That night Caleb writes four names on a sticky note and sticks it above his mattress. *John. Marcus. Earl. Tyler.*`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          `Saturday night. Daniel can't sit still. He walks west on Douglas across the Arkansas River into Delano, past the low brick storefronts and the antique shops and a barber pole turning slowly in the dark. He passes a diner called the Sunflower Grill with a faded painted sunflower on the window. It's closed.`,
          `He walks back along the river path. North, across the water, the Keeper of the Plains stands on his rock with his arms raised, and the fire pots are burning.`,
          `It's about ten. Daniel stops at the rail. He's been reading 1 Kings 19 this week: Elijah in the cave, waiting for God. Wind, earthquake, fire. And God wasn't in any of them.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Standing at the rail, Daniel hears something faint across the water. What does he do?',
        options: [
          {
            label: 'Stop. Be quiet. Listen.',
            light: 30,
            p: [
              `He holds still. Across the river, very faint, carried on the water the way sound carries at night, someone is playing a harmonica. "Amazing Grace." His grandmother sang that in Korean while she cooked. *Na gateun joein sallisin.*`,
              `Up on the street above the bridge, a police car flashes its lights once. Just once.`,
              `He doesn't know what he just witnessed. Not yet.`,
            ],
          },
          {
            label: 'Pull out his phone and look up what the noise is.',
            light: 10,
            p: [
              `He searches "Keeper of the Plains tonight." Nothing. When he looks up, the harmonica he half-heard has stopped, and a police car up on the street has its lights going for one flash. He missed something. He wonders what.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Walking home, the library-tower over Daniel's life puts out a cold, rational voice. It sounds a lot like Daniel.`,
        ],
        foe: 'The Tower of Feelings',
        lie: '"If God were real, you\'d feel Him. You feel nothing. Therefore..."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: '2 Corinthians 5:7',
            text: '"For we walk by faith, not by sight."',
            tier: 1,
            why: 'The lie made feelings the test of God\'s reality. This short, sharp verse takes the test away: we walk by faith, not by sight — or by feeling. God\'s presence isn\'t measured by what Daniel senses tonight.',
          },
          {
            ref: '1 Kings 19:12',
            text: '"and after the earthquake a fire, but the LORD was not in the fire; and after the fire a still small voice."',
            tier: 2,
            why: 'Very strong — and it\'s the passage Daniel was reading. God wasn\'t in the big feelings; He was in a still small voice. It answers the lie beautifully. But 2 Corinthians 5:7 cuts the root: feelings were never the test.',
          },
          {
            ref: 'Psalm 46:10',
            text: '"Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth!"',
            tier: 3,
            why: 'A gift for an overthinker: be still and know. Good. But it\'s an invitation, not an answer to "you feel nothing, therefore He isn\'t there."',
          },
          {
            ref: 'Lamentations 3:25',
            text: '"The LORD is good to those who wait for Him, To the soul who seeks Him."',
            tier: 4,
            why: 'True, and Daniel is a seeker. But the lie isn\'t about waiting. It\'s about using his feelings as proof. This blade doesn\'t reach that.',
          },
        ],
        after: [
          `*We walk by faith, not by sight.* Daniel says it out loud on the bridge, in English and then in Greek, because that's how he is. *Dia pisteōs gar peripatoumen, ou dia eidous.*`,
          `The crack of light on the library-tower runs another floor higher.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `At home, he makes tea and sits at the kitchen table with the notebook. He writes: *Saturday. Heard Amazing Grace on the river at 10:15. Police flashed once. Felt nothing. Walked by faith anyway.*`,
          `It's the most honest journal entry he has ever written.`,
          `Next Sunday, he's going to try that diner in Delano with the sunflower on the window. He doesn't know why it's on his mind. I put it there.`,
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          `Saturday, 9:55 p.m. Ronnie drives Tyler to the bridge under the Keeper. The kid doesn't say a word the whole way. Neither does Ronnie.`,
          `Under the bridge, the crew is waiting. Devon. A couple others. Cutter, with his hands in his black jacket. The fire pots burn above them, and the two rivers meet in the dark.`,
          `Then two figures come down the slope. One of them is the mission guy, Marcus. The other is the dude from last week, the one who stepped in for the old man.`,
          `Marcus says, "Travis." Then, "I'm sorry."`,
          `Ronnie has never heard anyone call Cutter *Travis*. Cutter's face does something strange. Then it goes hard. "Get him."`,
          `So Ronnie grabs Tyler by the collar and hauls him backward, because that's what Ronnie does. The other guy, John, steps in, and Ronnie slams him into the iron railing. It rings like a bell. Blood on John's hand.`,
          `John doesn't swing back. He looks Ronnie right in the eyes, and his voice is quiet. "In Jesus' name. Let him go."`,
        ],
      },
      {
        k: 'battle',
        p: [
          `The coat on Ronnie's shoulders pulls tight, like a hand gripping his collar the way his hand grips Tyler's. Something in the dark is talking to him, very fast.`,
        ],
        foe: 'The Coat',
        lie: '"That\'s just a word. It\'s just a name. Hold on tighter."',
        prompt: 'Ronnie\'s hands are full. Which word does the Father lay in front of him?',
        cards: [
          {
            ref: 'Acts 4:12',
            text: '"Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved."',
            tier: 1,
            why: 'The lie said it\'s "just a name." Acts 4:12 says it is the only Name under heaven by which anyone is saved. It isn\'t just a word. It is the Name Ronnie\'s life is going to hang on.',
          },
          {
            ref: 'Proverbs 18:10',
            text: '"The name of the LORD is a strong tower; The righteous run to it and are safe."',
            tier: 2,
            why: 'Powerful: the Name is a strong tower, stronger than every dark tower here. It shows the Name\'s power. But Acts 4:12 says more — it\'s the Name that *saves*, which is what Ronnie needs.',
          },
          {
            ref: 'Romans 10:13',
            text: '"For \'whoever calls on the name of the LORD shall be saved.\'"',
            tier: 3,
            why: 'A promise Ronnie will claim soon. But tonight he isn\'t calling on the Name yet; he\'s being told it\'s meaningless. Acts 4:12 answers that.',
          },
          {
            ref: 'John 1:5',
            text: '"And the light shines in the darkness, and the darkness did not comprehend it."',
            tier: 4,
            why: 'True of this whole night. But it describes the battle more than it answers the lie about the Name.',
          },
        ],
        after: [
          `Ronnie's hands open. He doesn't decide it. They just open, like they belong to somebody else. Tyler stumbles free.`,
          `Ronnie stares at his own hands. *What was that?*`,
          `Then an old man comes out of the dark at the back of the bridge — the same old man from last week — and plays "Amazing Grace" on a harmonica. His grandmother's song. The heavy coat on Ronnie's shoulders slips, just an inch.`,
          `Up on the street, cop lights flash once. Somebody yells, "Go!" and the crew runs.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Ronnie is running up the slope with the others. What does he do?',
        options: [
          {
            label: 'Look back at John\'s bleeding hand.',
            light: 30,
            p: [
              `At the top of the slope he looks back. Under the bridge, Marcus is wrapping a bandanna around John's hand. John isn't angry. He's looking up the slope, right at Ronnie. Like he's sorry for *him.*`,
              `Ronnie runs. But he can't stop seeing that hand.`,
            ],
          },
          {
            label: 'Run and don\'t look back.',
            light: 10,
            p: [
              `He runs and doesn't look back. In the car Devon is laughing, and Dex is cussing. Ronnie looks down and sees he has a little of John's blood on his own sleeve. He doesn't wipe it off for a long time.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Sunday night, Ronnie sits in his room on the north side with the door closed. He hasn't answered Dex's texts all day.`,
          `*In Jesus' name. Let him go.* And his hands just... opened.`,
          `He doesn't know what to call what's happening to him. I do. All week, he is going to feel Someone standing in the corner of his room. He won't be wrong.`,
        ],
      },
    ],
  },
};
