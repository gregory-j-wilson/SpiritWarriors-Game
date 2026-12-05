// Episode Eight: "Strongholds Torn Down" — mid-June to July 4, 2018
const SWORD_DRILL = [
  `The first Friday the Coles come to house church, they arrive at 8:32. Ivy carries the empty chrysalis in its jar. Earl holds it up to the lamp. "Finest empty tomb I ever did see." Ann has made green chile stew. Nathan experiences, for the first time, a day that begins at sundown.`,
  `After supper, Earl teaches. "Some wars are fought with guns," he says. "This one is fought with sentences." A stronghold, he says, is a lie you've heard so many times it's become a fortress. And when Yeshua was tempted in the wilderness, He didn't argue. He said, *It is written.*`,
  `Earl tells them about the church lady who came under the bridge and read him Romans 5:8. "Something in me broke right in two. Not my heart. The lie."`,
  `Then he hands out index cards. "Write down your lie. Then go find the verse that cuts it."`,
];

export default {
  num: 8,
  title: 'Strongholds Torn Down',
  when: 'Mid-June through July 4, 2018',
  places: 'John\'s table · the railroad tracks east of downtown · Walt\'s woodshop · Division 23',
  song: "And one was lit at five o'clock, in an old man's shop.",
  leaves: 8,
  closing: [
    `Monday, July 2, 2:32 p.m., Division 23. The judge has received sixteen letters for Travis Cutler, including a butterfly drawing by Ivy Cole. Eighteen months, twelve suspended. The rest on county work release with an ankle monitor, 7 a.m. to 6 p.m. Walt Pruitt stands up in the gallery and offers him a job in his shop. "So ordered." A free man can carry a consequence without carrying shame.`,
    `July 3, John turns twenty-eight. Caleb's cup sleeve reads HAPPY BIRTHDAY OLD MAN. At 3:23, Nathan asks for a dot on the app: seven dots now, J, M, C, D, R, T, N, like the seven lamps of a menorah.`,
    `July 4, everyone watches the fireworks from the east bank across from the Keeper. Dominic's family is there, his mother out of the hospital. Gene and Dorothy. Walt. A blanket is spread out, empty, "for next year," for Travis.`,
    `Let me show you what I saw that night. Over the whole city, the fireworks went up and came down. And under them, in house after house, dark towers were falling, and where they fell, a light came up that didn't fade.`,
    `After the fireworks, Walt asks John for one thing: to be baptized in the river by the Keeper, together with Travis, when he's free. "Two old rotten boards, made new." He gives John a square of wood cut from the rotten red-X board off Señora Delgado's ramp, burned on the back: WHITE AS SNOW. ISAIAH 1:18.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      { k: 'scene', p: SWORD_DRILL },
      {
        k: 'scene',
        p: [
          `Ronnie writes *Just the muscle* and finds Ephesians 2:10. Tyler writes *Dropout* and finds Jeremiah 29:11 and puts the card in his guitar case. Nathan writes *If I don't control it, it all falls apart,* and Isaiah 26:3 gives him *perfect peace, not perfect control.* Rachel writes *Nobody sees me,* and Ann tells her about Hagar in the desert, and the name Hagar gave God: *El Roi. You-Are-the-God-Who-Sees.*`,
          `That night, near the end, there's a knock. Walt Pruitt is at the door, smelling of cedar and Old Spice, holding his feed cap in both hands. He's been listening from his truck outside every Friday for weeks. He doesn't sit down. He stands by the door, and when they sing, he mouths "What a Friend We Have in Jesus." Leaving, he says, "I got one of those strongholds. Seventy-nine years thick."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Last Thursday in June, 9:22 p.m. John\'s last delivery is done. On Douglas, a boy in a black hoodie snatches an old woman\'s purse at a bus stop and runs. What does John do?',
        options: [
          {
            label: 'Press the red HELP button on the app — then run after him.',
            light: 30,
            p: [`John hits HELP on his phone — Daniel added it last week; it buzzes every dot on the map — and runs. Through an alley, over a chain-link gate (his sleeve tears), up the embankment onto the elevated railroad tracks east of downtown. Ahead, a figure is coming up the gravel from the Second Street side. Marcus. The boy is trapped between them. They all go down on the gravel together.`],
          },
          {
            label: 'Run after him alone. No time.',
            light: 15,
            p: [`John runs. Alley, chain-link gate, torn sleeve, up onto the railroad tracks. He's losing the boy. Gasping, he finally thumbs the HELP button. Thirty seconds later Marcus comes up the Second Street embankment — the dot was right there — and the boy is trapped between them.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `The boy is Dominic, sixteen, from Planeview. His mother has been in the hospital three weeks with her kidneys. His little brothers, Jalen and Micah, are nine and six. They've been eating saltines.`,
          `"Nobody's coming," Dominic says, on his back in the gravel. "You gotta take."`,
          `John feels the stronghold behind those words, a fortress a sixteen-year-old built to survive. He swings Psalm 68: *A father of the fatherless... God sets the solitary in families.* "Somebody's coming," John says. "We came." Marcus tells him about sleeping under the bridge by the Keeper at sixteen. Then Marcus swings the breaking stroke: Philippians 4:19. *My God shall supply all your need.* The fortress cracks open.`,
          `Back at the bus stop, Dominic gives the purse back to Hazel Ward — eighty-four, a lavender pantsuit, a school bus driver for forty-one years. Officer Ortiz arrives. Hazel presses no charges. The next morning she shows up in Planeview with groceries, and within a month she's taught Micah to read.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `First Sunday in July, about 1:15 p.m. Walt's woodshop: tin roof, hand planes hanging in a row, Patsy Cline on the radio. John, Marcus and Earl sit on sawhorses while Walt tells them about his brother Hank.`,
          `Hank was two years older and went to church. At their mother's funeral in 1971, Walt cussed him out. They never spoke again. Hank died in 2002 of a heart attack among his tomato plants, and Walt skipped the funeral. He stayed in this shop building a birdhouse while the church bell rang on Thirteenth.`,
          `Earl swings first: the thief on the cross, saved in the last hour. John tells the parable of the workers hired at five o'clock who got a full day's pay. He picks up the rotten board with the red X from Señora Delgado's ramp. "He took the rotten board out," John says, "and put Himself in its place."`,
          `But the fortress over Walt is seventy-nine years thick, and its flag is still flying.`,
        ],
      },
      {
        k: 'battle',
        p: [`The fortress is huge, built of a lifetime of "too": too late, too old, too far. And on its flag, the oldest lie of all.`],
        foe: 'The Fortress of Seventy-Nine Years',
        lie: '"Too late. Too old. God don\'t take leftovers. And it wouldn\'t be fair — not after Hank."',
        prompt: 'Which sword does John draw for the final stroke?',
        cards: [
          {
            ref: 'Isaiah 1:18',
            text: '"Come now, and let us reason together," Says the LORD, "Though your sins are like scarlet, They shall be as white as snow; Though they are red like crimson, They shall be as wool."',
            tier: 1,
            why: 'The lie said Walt\'s sin is too deep and too old. God says: come and reason with Me — no matter how scarlet, I make it white as snow. It answers "too far" and "it wouldn\'t be fair" at once: God makes the stain disappear Himself. Earl and Marcus join John in speaking it, and the fortress falls like Jericho.',
          },
          {
            ref: 'Luke 23:43',
            text: '"And Jesus said to him, \'Assuredly, I say to you, today you will be with Me in Paradise.\'"',
            tier: 2,
            why: 'The thief on the cross — saved in his final hour. It destroys "too late." Earl already swung it, and the walls shook. Isaiah 1:18 finishes the job by answering the stain, not just the clock.',
          },
          {
            ref: 'Psalm 103:12',
            text: '"As far as the east is from the west, So far has He removed our transgressions from us."',
            tier: 3,
            why: 'A glorious promise of how far sins are removed. True. But Walt needs an invitation first — "come now" — and Isaiah 1:18 gives it.',
          },
          {
            ref: 'Matthew 20:15',
            text: '"Is it not lawful for me to do what I wish with my own things? Or is your eye evil because I am good?"',
            tier: 4,
            why: 'The landowner\'s answer from the five-o\'clock parable — God is free to be generous. Clever against "it wouldn\'t be fair." But Walt isn\'t jealous of anyone. He\'s ashamed. He needs cleansing, not an argument.',
          },
        ],
        after: [
          `John speaks it. Then Earl and Marcus with him, three voices in a tin-roofed shop: *Though your sins are like scarlet, they shall be as white as snow.* And 1 John 1:9. And the fortress over Walt Pruitt falls down flat, like Jericho.`,
          `Walt prays on his knees in the sawdust. "Tell Hank I'm sorry. Tell Mama I finally came." "Amazing Grace" comes on the radio. Nobody touched the dial. *If the Son makes you free, you shall be free indeed.*`,
          `Walt gets up slowly and wipes his face with his cap. "Well," he says. "I'll be."`,
          `That night John writes the eighth line: *And one was lit at five o'clock, in an old man's shop.*`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      { k: 'scene', p: SWORD_DRILL },
      {
        k: 'scene',
        p: [
          `Last Thursday in June, 9:22 p.m. Marcus is walking back to the Mission when his phone buzzes hard: red. HELP. John's dot is moving fast along Douglas, then east, then — up onto the railroad tracks.`,
          `Marcus knows exactly where those tracks go. He cuts down Second Street and scrambles up the embankment by the old warehouse, gravel sliding under his shoes. A boy in a black hoodie is running straight at him along the rails with John behind. The boy sees Marcus and tries to turn. There's nowhere to go. They all go down on the gravel.`,
          `"Nobody's coming," the boy gasps. "You gotta take." His name is Dominic. Sixteen. Planeview. Mom in the hospital three weeks. Two little brothers eating saltines.`,
          `John swings Psalm 68: *a father of the fatherless... God sets the solitary in families.* "Somebody's coming. We came." The fortress cracks. But it doesn't fall. One flag is still flying.`,
        ],
      },
      {
        k: 'battle',
        p: [`Marcus knows that flag. He flew it himself at sixteen, at a bus station, with an old woman's purse in his hands.`],
        foe: 'The Fortress of "You Gotta Take"',
        lie: '"There\'s never enough. If you don\'t take it, your brothers starve."',
        prompt: 'Which sword does Marcus swing for the breaking stroke?',
        cards: [
          {
            ref: 'Philippians 4:19',
            text: '"And my God shall supply all your need according to His riches in glory by Christ Jesus."',
            tier: 1,
            why: 'The last flag on the fortress is scarcity: "there\'s never enough, so take." Philippians 4:19 answers with a Father who *supplies all your need.* Dominic doesn\'t have to steal for his brothers. Someone is about to provide — starting tonight.',
          },
          {
            ref: 'Matthew 6:33',
            text: '"But seek first the kingdom of God and His righteousness, and all these things shall be added to you."',
            tier: 2,
            why: 'Strong: seek the Kingdom first, and the needs will be added. It speaks to provision. But for a scared sixteen-year-old in the gravel, the plain promise "My God shall supply all your need" lands first.',
          },
          {
            ref: 'Psalm 37:25',
            text: '"I have been young, and now am old; Yet I have not seen the righteous forsaken, Nor his descendants begging bread."',
            tier: 3,
            why: 'A beautiful testimony about God\'s care for His people. True. But it\'s a witness about others, not a promise for Dominic\'s family tonight.',
          },
          {
            ref: 'Exodus 20:15',
            text: '"You shall not steal."',
            tier: 4,
            why: 'The commandment is true, and Dominic knows he broke it. But the law names the sin without tearing down the fear underneath it. He needs to hear about the Supplier before he can stop taking.',
          },
        ],
        after: [
          `"I was you," Marcus says. "Sixteen years old, under the bridge by the Keeper. I took a lady's purse at the bus station to eat." He puts his hand on Dominic's shoulder. "*My God shall supply all your need.* He supplied mine. He's going to supply yours. Starting tonight."`,
          `The last flag comes down. Dominic cries in the gravel like a little kid. Marcus lets him.`,
          `Back at the bus stop, Dominic gives the purse back to Hazel Ward, eighty-four, lavender pantsuit, forty-one years a school bus driver. She presses no charges. She shows up at his apartment the next morning with groceries. Caleb's sticky note gets two new names: DOMINIC. HAZEL.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Monday, July 2, 2:32 p.m., Division 23. Travis Cutler stands at the defense table in a borrowed shirt, his ankle chain clinking. Marcus is in the gallery with John, Walt, Hattie, Ann, Earl, and a row of SpiritWarriors.`,
          `The prosecutor reads the list: the break-ins, the car thefts, the crew, the threats. And Marcus can hear another voice reading underneath it, louder than the prosecutor. The accuser of the brethren. He reads the same list, with commentary.`,
        ],
      },
      {
        k: 'battle',
        p: [`Travis's shoulders are sinking under it. Marcus leans forward and whispers across the rail.`],
        foe: 'The Accuser',
        lie: '"Guilty. Guilty. Guilty. He\'ll always be guilty. Listen to the list."',
        prompt: 'Which sword does Marcus whisper to Travis?',
        cards: [
          {
            ref: 'Romans 8:1',
            text: '"There is therefore now no condemnation to those who are in Christ Jesus, who do not walk according to the flesh, but according to the Spirit."',
            tier: 1,
            why: 'The accuser\'s whole case is condemnation. Romans 8:1 answers: *no* condemnation for those in Christ. The court may hand down a consequence, and Travis will carry it. But the shame is gone, and the breastplate of righteousness comes down on him.',
          },
          {
            ref: 'Isaiah 54:17',
            text: '"No weapon formed against you shall prosper, And every tongue which rises against you in judgment You shall condemn. This is the heritage of the servants of the LORD, And their righteousness is from Me," Says the LORD.',
            tier: 2,
            why: 'Mighty: every tongue that rises in judgment is condemned, and their righteousness is from God. Very close. Romans 8:1 is the cleanest, shortest answer to condemnation itself.',
          },
          {
            ref: 'Revelation 12:11',
            text: '"And they overcame him by the blood of the Lamb and by the word of their testimony, and they did not love their lives to the death."',
            tier: 3,
            why: 'How saints overcome the accuser — by the blood and their testimony. And Travis will testify. But in this moment he needs to know he isn\'t condemned.',
          },
          {
            ref: '1 John 1:9',
            text: '"If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness."',
            tier: 4,
            why: 'Travis already confessed — before a whole church. This is true, but it\'s been fulfilled. Now he needs to stand in what it gave him.',
          },
        ],
        after: [
          `"Romans eight and one," Marcus whispers. Travis hears it. And I saw the breastplate of righteousness come down over Travis Cutler in Division 23 — not a righteousness he earned, a righteousness given — and the accuser's stones bounced off it like gravel off a windshield.`,
          `When the judge asks if he has anything to say, Travis says, "Somebody came for me." He looks back at Marcus. "That's all."`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      { k: 'scene', p: SWORD_DRILL },
      {
        k: 'choice',
        prompt: 'Caleb holds the blank index card. He knows his lie. He\'s known it since the auction. What does he do?',
        options: [
          {
            label: 'Write it down honestly.',
            light: 30,
            p: [`He writes it in his farm-boy capitals: *I DON'T BELONG HERE.* He's surprised how much it hurts to see it in ink. He's also surprised how much smaller it looks on a three-by-five card than it felt in his chest.`],
          },
          {
            label: 'Write something smaller and easier to fix.',
            light: 10,
            p: [`He writes *I get impatient in traffic.* Earl, reading over his shoulder, raises one white eyebrow. Caleb sighs, turns the card over, and writes the real one: *I DON'T BELONG HERE.*`],
          },
        ],
      },
      {
        k: 'battle',
        p: [`The tower over Caleb has been standing since the day the auction sign went up at the end of the gravel road. It has the Wichita skyline on its flag.`],
        foe: 'The Tower of the Outsider',
        lie: '"You don\'t belong here. You\'ll always be the farm kid who got sold off."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Ephesians 2:19',
            text: '"Now, therefore, you are no longer strangers and foreigners, but fellow citizens with the saints and members of the household of God,"',
            tier: 1,
            why: 'The lie said "outsider." God says *no longer strangers* — fellow citizens, members of the household. Caleb doesn\'t belong because Wichita accepted him. He belongs because God adopted him into a household, and the household is sitting right here at this table.',
          },
          {
            ref: 'Psalm 68:6',
            text: '"God sets the solitary in families; He brings out those who are bound into prosperity; But the rebellious dwell in a dry land."',
            tier: 2,
            why: 'Caleb\'s old verse, and it came true — God set him in a family. Strong. Ephesians 2:19 states his new status outright: a member of the household.',
          },
          {
            ref: 'Psalm 16:6',
            text: '"The lines have fallen to me in pleasant places; Yes, I have a good inheritance."',
            tier: 3,
            why: 'A farmer\'s verse — boundary lines, inheritance. Lovely for a boy who lost his land. But it answers "you lost the farm" more than "you don\'t belong."',
          },
          {
            ref: 'Hebrews 13:14',
            text: '"For here we have no continuing city, but we seek the one to come."',
            tier: 4,
            why: 'True — our final home is with God. But aimed here, it almost agrees with the lie: "you don\'t belong here." Caleb needs to know he belongs to God\'s household now.',
          },
        ],
        after: [
          `The tower with the skyline flag leans and falls into the river. Caleb reads his verse out loud to the table: *no longer strangers.* Ronnie, next to him, punches his shoulder. "Obviously, bro."`,
        ],
      },
      {
        k: 'scene',
        p: [
          `The week of July 4, Caleb's sticky note gets new names: *THE COLES (west side). DOMINIC. HAZEL. WALT.*`,
          `It's on the back of a feed-store receipt now, taped next to the original, and the tape is starting to give out. He buys a corkboard. It's the first piece of furniture he has bought since he moved to Wichita.`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      { k: 'scene', p: SWORD_DRILL },
      {
        k: 'scene',
        p: [
          `Daniel stares at his blank card. He knows nine Hebrew words for "sin." He can parse the Greek of every verse Earl just quoted. And he doesn't know what to write.`,
          `Rachel Cole, next to him, writes hers fast and then covers it with her hand. Ronnie writes his with his tongue sticking out. Daniel's pen hovers.`,
        ],
      },
      {
        k: 'battle',
        p: [`The library-tower fell in a diner. But Daniel has been quietly building another one since — smaller, prettier. It looks like a seminary.`],
        foe: 'The Tower of Knowing About',
        lie: '"You know so much about Him. That\'s close enough."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'John 5:39–40',
            text: '"You search the Scriptures, for in them you think you have eternal life; and these are they which testify of Me. But you are not willing to come to Me that you may have life."',
            tier: 1,
            why: 'The lie said knowledge about Him is close enough. Yeshua said this to the most learned Bible scholars of His day: the Scriptures point to *Me* — come to Me. Daniel\'s study is good. But it\'s a road, and the road leads to a Person.',
          },
          {
            ref: 'Philippians 3:8',
            text: '"Yet indeed I also count all things loss for the excellence of the knowledge of Christ Jesus my Lord,"',
            tier: 2,
            why: 'Paul, the great scholar, counted everything loss compared to *knowing* Christ — personally. Very strong. John 5:39–40 is the Lord Himself naming Daniel\'s exact trap.',
          },
          {
            ref: '1 Corinthians 8:1',
            text: '"Knowledge puffs up, but love edifies."',
            tier: 3,
            why: 'True and sharp — knowledge alone can puff up. But Daniel isn\'t proud. He\'s hiding. The deeper word is the invitation to come.',
          },
          {
            ref: 'Hosea 6:6',
            text: '"For I desire mercy and not sacrifice, And the knowledge of God more than burnt offerings."',
            tier: 4,
            why: 'God wants to be known — wonderful. But read carelessly, it could sound like it blesses the very "knowledge about" the lie is offering.',
          },
        ],
        after: [
          `Daniel writes his card: *Knowing about Him instead of coming to Him.* And under it: *John 5:40.*`,
          `When the cards go around and it's his turn to read, he says it out loud in front of everyone. His voice shakes. Earl nods slowly. "That one's a big tower, son. That's a good one to knock down."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Daniel has been working on the app. What does he add this week?',
        options: [
          {
            label: 'A red HELP button that buzzes every phone on the map.',
            light: 30,
            p: [`He builds a big red HELP button, the kind you can hit without looking. Press it, and every dot on the map buzzes with your location. Five days later, at 9:22 p.m. on a Thursday, John presses it running down Douglas after a purse snatcher, and Marcus is on the railroad embankment thirty seconds later. Daniel watches both dots meet on the tracks from his kitchen table and says, out loud, "Thank You."`],
          },
          {
            label: 'A Hebrew word-of-the-day feature.',
            light: 15,
            p: [`It's charming. Ronnie learns *shalom* and uses it constantly. But John asks for one more thing: "A button. For when we're in trouble." Daniel builds the HELP button that weekend. Five days later, it brings Marcus to the railroad tracks in thirty seconds.`],
          },
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      { k: 'scene', p: SWORD_DRILL },
      {
        k: 'scene',
        p: [
          `Ronnie knows his lie before Earl finishes explaining. He's been hearing it since Pee Wee football. Coaches said it. Cutter said it. Ronnie said it to himself in the mirror.`,
          `He writes it in big, crooked letters: *JUST THE MUSCLE.*`,
        ],
      },
      {
        k: 'battle',
        p: [`The tower over Ronnie looks like a weight room. Every mirror in it shows the same thing: shoulders, neck, fists. No face.`],
        foe: 'The Tower of Just the Muscle',
        lie: '"You\'re just the muscle. That\'s all anybody ever wanted from you. That\'s all you\'re good for."',
        prompt: 'Which sword does Ronnie draw?',
        cards: [
          {
            ref: 'Ephesians 2:10',
            text: '"For we are His workmanship, created in Christ Jesus for good works, which God prepared beforehand that we should walk in them."',
            tier: 1,
            why: 'The lie said Ronnie is a tool other people use. God says he is *His workmanship* — a work of art — with good works prepared for him beforehand. Not muscle for hire. A handmade son with a purpose.',
          },
          {
            ref: '1 Corinthians 12:22',
            text: '"No, much rather, those members of the body which seem to be weaker are necessary."',
            tier: 2,
            why: 'In God\'s body every member is necessary — strong. It answers "that\'s all you\'re good for." But Ephesians 2:10 speaks to who Ronnie *is*: God\'s handiwork.',
          },
          {
            ref: 'Psalm 139:14',
            text: '"I will praise You, for I am fearfully and wonderfully made; Marvelous are Your works, And that my soul knows very well."',
            tier: 3,
            why: 'Ronnie is fearfully and wonderfully made — every muscle too! It\'s a great word. But it\'s about how he was made; the lie is about what he\'s *for*, and Ephesians 2:10 answers that.',
          },
          {
            ref: '1 Samuel 16:7',
            text: '"For the LORD does not see as man sees; for man looks at the outward appearance, but the LORD looks at the heart."',
            tier: 4,
            why: 'True — God sees past the shoulders. But it\'s about how God sees, not about what Ronnie\'s life is for.',
          },
        ],
        after: [
          `Ronnie reads his verse out loud, and stops halfway through because his voice breaks. "*His workmanship.* Like Walt makes stuff. Like... on purpose."`,
          `"On purpose," Earl says.`,
          `The weight-room tower falls, every mirror in it shattering at once, and in the pieces Ronnie can see, for the first time, his face.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'At the end of the night, Walt Pruitt is standing by the door, holding his cap. Nobody knows what to say to him. What does Ronnie do?',
        options: [
          {
            label: 'Go over and shake his hand. "Glad you came up, Mr. Pruitt."',
            light: 30,
            p: [`Ronnie walks right up and shakes Walt's hand — carefully, the way you'd shake an old man's hand. "Glad you came up, Mr. Pruitt." Walt looks up at him. "You're the big one that got baptized." "Yes sir." Walt nods slowly. "I got one of those strongholds. Seventy-nine years thick." Ronnie grins. "They come down, sir. Mine did."`],
          },
          {
            label: 'Give him space. He looks like he might bolt.',
            light: 15,
            p: [`Ronnie stays back. At the door, Walt says, to nobody in particular, "I got one of those strongholds. Seventy-nine years thick." And Ronnie hears himself call out, "They come down, sir! Mine did!" Walt almost smiles.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `July 4, on the east bank across from the Keeper, Ronnie lies on a blanket next to Dominic and Dominic's little brothers and explains football to Micah, who doesn't care, while the fireworks open over the river like flowers.`,
          `Bo's mother visited him from Hutchinson last week. "I always knew He'd get you, baby," she said through the glass. Bo wrote Ronnie about it. Ronnie has the letter in his pocket. He's read it eleven times.`,
        ],
      },
    ],
  },
};
