// Episode Seven: "Butterfly Story" — late May to mid-June 2018
const TORNADO = [
  `The second Monday in June, the sky over the west side turns green. Every farm kid in Wichita knows what green means. The sirens start. Hail the size of marbles comes down on Central Avenue.`,
  `At the Cole house, 3223, Ivy runs upstairs for Stripey's jar. Nathan crosses the kitchen through the noise, scoops up his daughter and the jar, and puts his own back to the bowing window. The window holds. In the basement he reaches for his phone — and stops. He takes his wife's hand and his son's, and for the first time in his life he prays out loud. *God is our refuge and strength, A very present help in trouble.*`,
  `The tornado touches down in a wheat field six miles west and hurts no one. Afterward there's a rainbow over Central.`,
];

export default {
  num: 7,
  title: 'Butterfly Story',
  when: 'Late May to mid-June 2018',
  places: '3223 on the west side · the county jail · Daybreak · the tornado',
  song: 'And one shines green and gold in a kitchen window, west.',
  leaves: 7,
  closing: [
    `Thursday morning, at 3223, Ivy shouts, "He's COMING OUT!" The jade chrysalis with the gold dots, like a little lantern, has gone clear. Stripey is pushing his way out. Nathan reaches to help, and Caden — twelve, knows facts — stops him. "Dad. Don't. The struggle pumps the fluid into his wings. If you help him, he can't fly."`,
    `They release him by the milkweed at the back fence. He flies northeast. Nathan texts John: *That's us. Pushing in the dark.* John answers from Lamplight at 7:32 and invites the whole family to Friday house church. *We'll be there.*`,
    `Friday at sundown, Nathan drives with his phone in the glove box, holding Rachel's hand. They're not fixed. But they're going to fly. Ivy keeps the empty chrysalis in its jar on the windowsill — clear as a window, empty as a tomb on the third day.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `A Monday evening near the end of May. Amazon route, stop 22. The package is SOCK SAVER mesh laundry bags, for 3223, a tan split-level on the west side off Central past Ridge Road, with a leaning basketball hoop and a pink scooter in the yard.`,
          `In the driveway, a man is sitting in his truck. He's been there nineteen minutes, scrolling. A tarnished church-camp cross hangs from his mirror. It's 5:22.`,
          `John sets the package down and lines up a pair of tiny purple rain boots on the porch. Then he walks to the truck window. The man's name is Nathan Cole. Thirty-six. IT for an insurance company downtown, four hundred computers across three states from his phone. Saved at twelve. Hasn't been to church in years. "I just... need a minute before I go in," he says.`,
          `There's something at that front door. John can feel it — a small, mean spirit of strife, whispering at the threshold. It has lived there two years.`,
          `"Can I pray for you?" John says. Then: "Carry the cross through the door. Not around it."`,
        ],
      },
      {
        k: 'scene',
        p: [
          `John starts seeing 32 everywhere — a license plate, a coffee for $3.22, a receipt for $23.32. At Daybreak, Daniel says one word: "Backwards." In Hebrew, 23 is written כג and read right to left. So 32 is 23 seen with Hebrew eyes, "from where the Shepherd's standing." A Hebrew Shepherd. Hebrew time, where the day starts at sundown. The feasts of Leviticus 23.`,
          `And on Wednesday, when Nathan invites him to spaghetti supper, John stands on the porch looking at the house number: 3223. Thirty-two and twenty-three back to back, with twenty-two in the middle. *A trial in this house, and I am standing on both sides of it.*`,
          `Inside: Rachel, small and fair-haired in an old 5K shirt. Caden, twelve, hair in his eyes. Ivy, four, who screams "because nobody hears me if I don't." And on the windowsill over the sink, a glass jar with a monarch caterpillar named Stripey.`,
          `Halfway through supper, there's a fight over a tablet. A bowl goes over. Spaghetti sauce runs down the cabinets. And Nathan roars.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `The kitchen goes silent. Ivy's lip trembles. And John sees it: the mean spirit has come in off the porch. It stands over Nathan, whispering into his ear like a coach.`,
        ],
        foe: 'The Spirit of Strife',
        lie: '"Louder. That\'s how you get control. Make them listen."',
        prompt: 'Nathan has gone very still, breathing hard. Which sword does John speak?',
        cards: [
          {
            ref: 'James 1:19–20',
            text: '"So then, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath; for the wrath of man does not produce the righteousness of God."',
            tier: 1,
            why: 'The lie said anger gets results. James says the opposite: the wrath of man does not produce the righteousness of God. Yelling never gets Nathan the home he wants. Swift to hear, slow to wrath — that does.',
          },
          {
            ref: 'Galatians 5:22–23',
            text: '"But the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness, gentleness, self-control. Against such there is no law."',
            tier: 2,
            why: 'The Spirit gives self-control — control over *you*, not over them. That\'s the deep answer to Nathan\'s need for control. (And 5-22-23! The Father is winking.) James 1:19–20 is more direct against this moment\'s anger.',
          },
          {
            ref: 'Ephesians 4:26',
            text: '"\'Be angry, and do not sin\': do not let the sun go down on your wrath,"',
            tier: 3,
            why: 'Good to know anger isn\'t automatically sin. But it can sound like permission in the middle of a roar. James cuts the lie more cleanly.',
          },
          {
            ref: 'Proverbs 15:1',
            text: '"A soft answer turns away wrath, But a harsh word stirs up anger."',
            tier: 4,
            why: 'Wise, and the harsh word just stirred up anger. But it\'s advice for answering someone else\'s wrath, not uprooting your own.',
          },
        ],
        after: [
          `Nathan doesn't say anything. He stops. He yields, the way you yield merging onto Kellogg — you let Someone else go first. He walks out to the back step and sits there.`,
          `A few minutes later he comes back in, kneels on the kitchen floor in front of Ivy, and apologizes. No "but."`,
          `John takes the kids into the living room and tells them the lost-sheep story. In the kitchen, Rachel says, very quietly, "I feel like a ticket in your queue. I don't want you to fix me. I want you to *see* me." And Nathan, who prayed for years that God would fix his wife and never once asked Him to help him love her, holds her hand. They pray on the kitchen floor.`,
          `That night, Stripey hangs upside down in a J.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'A week later, Nathan proudly shows John the chore app he built — notifications, points, a leaderboard. Ivy threw Rachel\'s phone in the bathtub. What does John say?',
        options: [
          {
            label: 'Laugh — "I would have built the exact same thing" — and then tell him the truth.',
            light: 30,
            p: [`John laughs until he has to wipe his eyes. "Man, I would have built the *exact same thing.*" Then, gently: "You can't build your way into peace." Nathan deletes the app. He apologizes to his family, no "but," and plays the sock-matching game on the living room floor with them: eleven pairs and one lonely reindeer sock. Chores become foot-washing.`],
          },
          {
            label: 'Give him a serious lecture about idolatry and control.',
            light: 10,
            p: [`Nathan's face closes like a laptop lid. John hears himself and stops. "Sorry. I'd have built the same app, honestly." Nathan laughs, a little. "You can't build your way into peace," John says, softer. Nathan deletes the app.`],
          },
        ],
      },
      { k: 'scene', p: [...TORNADO, `John was there, in the basement, with Stripey's jar on his knees. Nathan's very first out-loud prayer included the words "Keep John's car." It kept. That night John writes the seventh line: *And one shines green and gold in a kitchen window, west.*`] },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          `The county jail downtown, fourth floor, visiting room. A row of glass windows with phones. Marcus has been here every visiting day since Travis turned himself in.`,
          `Travis is on bunk 23. His public defender, Ms. Okafor, believes him; his court date is in July. And here's the thing nobody would have believed: Bo, who dropped the pipe in the back lot, is in the same pod. Every afternoon, Travis and Bo read the Gospel of John together. "Start with John," Travis told him. "It's better for guys like us."`,
          `Today Travis looks tired. He picks up the phone. "Man, you don't have to keep coming. You've got the Mission."`,
        ],
      },
      {
        k: 'battle',
        p: [`Marcus feels the tower before he sees it, standing in the gray light of the visiting room like it was built there.`],
        foe: 'The Tower of Wasted Visits',
        lie: '"Visiting won\'t change anything. He\'s in a cell. You\'re just sitting at a window."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: 'Matthew 25:36',
            text: '"I was naked and you clothed Me; I was sick and you visited Me; I was in prison and you came to Me."',
            tier: 1,
            why: 'The lie said visiting is pointless. Yeshua says when you visit someone in prison, you visit *Him.* Sitting at that window is never "just sitting." It\'s ministry to the King.',
          },
          {
            ref: 'Hebrews 13:3',
            text: '"Remember the prisoners as if chained with them—those who are mistreated—since you yourselves are in the body also."',
            tier: 2,
            why: 'Strong: remember the prisoners as if chained with them. It honors what Marcus is doing. Matthew 25:36 goes further — it\'s Yeshua Himself on the other side of the glass.',
          },
          {
            ref: 'Proverbs 17:17',
            text: '"A friend loves at all times, And a brother is born for adversity."',
            tier: 3,
            why: 'True of them both. But the lie is about whether visiting *matters*, and this doesn\'t answer that.',
          },
          {
            ref: 'Galatians 6:2',
            text: '"Bear one another\'s burdens, and so fulfill the law of Christ."',
            tier: 4,
            why: 'A good word — Marcus is bearing Travis\'s burden. But it doesn\'t speak to the lie that the visits change nothing.',
          },
        ],
        after: [
          `"I'm coming every visiting day," Marcus says into the phone. "Every one." He puts his hand flat on the glass.`,
          `Travis looks at it. Then he puts his hand flat against the other side. Back to back, through glass.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Travis says, "Tyler wrote me. He wants to visit." Travis looks scared. What does Marcus say?',
        options: [
          {
            label: '"Let him come. Let him say what he needs to say."',
            light: 30,
            p: [`"Let him come." And Tyler does come, the next week. Through the glass, Tyler forgives Travis for the bridge, for the threats, for his grandmother's porch light. Travis cries so hard the guard looks away. Marcus waits in the hallway and prays the whole time.`],
          },
          {
            label: '"Maybe wait until after court."',
            light: 10,
            p: [`Travis nods, relieved. But that night Marcus can't sleep, and the next day he calls Tyler and says, "Go." Tyler goes. Through the glass, he forgives Travis for everything. Some things shouldn't wait.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          ...TORNADO,
          `When the sirens go off, Marcus is at the Mission, getting forty men into the interior hallway. Earl plays harmonica in the dark. Afterward, Marcus's first text isn't to the group. It's to the jail's family line, to make sure the fourth floor is okay. It is. Bunk 23 slept through it.`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: [
          `The Coles are new. John met them on an Amazon route, and now he can't stop talking about them — a man named Nathan who runs four hundred computers and can't run his own temper, a little girl in purple rain boots, a caterpillar in a jar. Caleb listens at Daybreak and writes *THE COLES (west side)* on the sticky note.`,
          `He has been driving out to see Señora Delgado on Saturdays since the ramp project. She calls him "el vaquero." He doesn't correct her.`,
          `The second Monday in June, Caleb is on his way to drop off a sack of tomatoes at her house when he looks at the sky.`,
          `It's green.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'The sirens start. Señora Delgado is eighty-seven, in a wheelchair, alone. What does Caleb do?',
        options: [
          {
            label: 'Get her inside, into the interior hallway, away from the windows — now.',
            light: 30,
            p: [`Caleb takes her ramp at a run and finds her in the front room by the big window, rosary in her hands. "Señora, we're going to the hallway." He lifts her right out of the wheelchair like a sack of feed and carries her to the windowless hall, then goes back for blankets and the chair. Hail hammers the roof like gravel off a truck.`],
          },
          {
            label: 'Call her to make sure she\'s okay, then take shelter himself.',
            light: 15,
            p: [`She doesn't answer. Caleb drives the last two blocks through hail anyway and finds her in the front room by the window. He carries her to the windowless hallway. Some calls you make in person.`],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `In the dark hallway, the house shaking, Señora Delgado praying in Spanish against his shoulder, Caleb hears the freight-train sound he grew up being afraid of. And an old tower rises out of the storm, the one with his father's farm on its flag.`,
        ],
        foe: 'The Tower of the Storm',
        lie: '"Storms take everything. Ask your dad\'s farm. Nothing you love is safe."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Psalm 46:1',
            text: '"God is our refuge and strength, A very present help in trouble."',
            tier: 1,
            why: 'The lie said nothing is safe. Psalm 46 says God Himself is the refuge — a *very present* help, right here in this hallway. Storms can take farms. They can\'t take Him. (And across town, at that very moment, Nathan Cole is praying this same verse in a basement.)',
          },
          {
            ref: 'Mark 4:39',
            text: '"Then He arose and rebuked the wind, and said to the sea, \'Peace, be still!\' And the wind ceased and there was a great calm."',
            tier: 2,
            why: 'A thrilling picture — Yeshua commands storms. Powerful. But the lie wasn\'t "the storm is in charge." It was "nothing you love is safe," and Psalm 46:1 says where safety is.',
          },
          {
            ref: 'Nahum 1:7',
            text: '"The LORD is good, A stronghold in the day of trouble; And He knows those who trust in Him."',
            tier: 3,
            why: 'A stronghold in the day of trouble — very good. Close to Psalm 46. Slightly less direct about God being *present*, here, now.',
          },
          {
            ref: 'Isaiah 43:2',
            text: '"When you pass through the waters, I will be with you; And through the rivers, they shall not overflow you. When you walk through the fire, you shall not be burned, Nor shall the flame scorch you."',
            tier: 4,
            why: 'A promise for floods and fires. True and precious — and someone will need it badly in a few months. But this is wind, and Psalm 46 is the shelter verse for storms.',
          },
        ],
        after: [
          `The freight-train sound goes past. Six miles west, the tornado touches down in a wheat field and hurts no one. Some farmer will lose a little wheat. Caleb thinks of him, and prays for him by name: "whoever owns that field, Lord."`,
          `Señora Delgado pats his cheek. "Gracias, vaquero."`,
        ],
      },
      {
        k: 'scene',
        p: [
          ...TORNADO.slice(1),
          `Caleb drives home under it with a sack of slightly dented tomatoes on the seat. He leaves them on Señora Delgado's step on his way back. He decides that counts as a delivery.`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          `Daybreak, a Wednesday. John is telling them about the number 32 showing up everywhere — license plates, receipts, a $32 Amazon payout. "It's like 23, but... wrong."`,
          `Daniel's mind lights up the way it does over a hard tolerance problem. "Backwards," he says.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Before he can explain, an old voice settles over the table. A thin tower. It sounds like a youth group leader he once had, smiling a little too kindly.`,
        ],
        foe: 'The Tower of "Overthinking It"',
        lie: '"You\'re overthinking it. Faith is for simple people. Your mind just gets in the way."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Proverbs 25:2',
            text: '"It is the glory of God to conceal a matter, But the glory of kings is to search out a matter."',
            tier: 1,
            why: 'The lie said searching gets in the way of faith. Proverbs says God *hides* things on purpose so His people can have the glory of searching them out. Daniel\'s digging isn\'t unbelief. It\'s a royal assignment.',
          },
          {
            ref: 'Matthew 22:37',
            text: '"Jesus said to him, \'You shall love the LORD your God with all your heart, with all your soul, and with all your mind.\'"',
            tier: 2,
            why: 'Wonderful: loving God with all your *mind* is the greatest commandment. It answers the lie strongly. Proverbs 25:2 goes one step further — the searching itself glorifies Him.',
          },
          {
            ref: '2 Timothy 2:15',
            text: '"Be diligent to present yourself approved to God, a worker who does not need to be ashamed, rightly dividing the word of truth."',
            tier: 3,
            why: 'Good — study is a calling. But it\'s about handling Scripture rightly, not about whether a searching mind is welcome in faith.',
          },
          {
            ref: 'James 1:5',
            text: '"If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him."',
            tier: 4,
            why: 'God gives wisdom gladly. True. But the lie isn\'t that Daniel lacks wisdom; it\'s that his mind is a problem. This doesn\'t quite reach it.',
          },
        ],
        after: [
          `"Backwards," Daniel says again, and grabs a napkin. "In Hebrew, numbers are letters. Twenty-three is kaf-gimmel — כג. Twenty plus three. But Hebrew reads right to left. So if you're reading 23 with Hebrew eyes..." He turns the napkin around. "You'd see 32. It's 23 from where the Shepherd's standing."`,
          `John just stares at him. Then John tells him something Daniel didn't know: Ann taught John the alef-bet when he was seven. Hebrew Shepherd. Hebrew time — the day begins at sundown, in the dark, with rest. The feasts of Leviticus 23: Passover, Unleavened Bread, Firstfruits, Shavuot fulfilled in Yeshua. Trumpets, Atonement and Tabernacles still to come.`,
          `Daniel goes home and fills eleven pages. Not one of them is a question.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'John\'s app has two dots now: J and M. John asks Daniel to help with the location sharing. What does Daniel say?',
        options: [
          {
            label: '"Yes. And put me on it — I want a dot."',
            light: 30,
            p: [`"I want a dot," Daniel says. A week later, the map has five: J, M, C, D, R. Daniel watches his own little "D" blink in his apartment downtown and feels absurdly happy about it. In John's notebook, under the dots, there's a penciled "N?"`],
          },
          {
            label: '"I\'ll consult, but I\'m not really an app person."',
            light: 15,
            p: [`He consults. For about two days. Then he's up until 1 a.m. debugging the location refresh, and he asks for his own dot "just for testing." He never takes it off.`],
          },
        ],
      },
      { k: 'scene', p: [...TORNADO, `At Meridian Aeronautics, Daniel helps herd two hundred people into the reinforced interior rooms. He prays out loud for the first time at work. Three coworkers say amen.`] },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          `Ronnie hears it from Marcus: Bo is in the same pod as Travis at the county jail. Bo, who swung the pipe at Ronnie's arm in Riverside Park. Bo, who was ready to swing it again in the back lot of the Prairie Star.`,
          `Bo and Travis read the Gospel of John together every afternoon. Bo wrote his mother in Hutchinson — his first letter in eleven years — and she wrote back four pages.`,
          `Ronnie's arm still aches when it rains.`,
        ],
      },
      {
        k: 'battle',
        p: [`Ronnie is lying on his bed rubbing the old bruise, and a hot, familiar tower rises up in him. It doesn't look like a tower. It looks like a scoreboard.`],
        foe: 'The Scoreboard',
        lie: '"Bo deserves what he gets. He hurt you. Don\'t you dare go soft on him."',
        prompt: 'Which sword does Ronnie draw?',
        cards: [
          {
            ref: 'Ephesians 4:32',
            text: '"And be kind to one another, tenderhearted, forgiving one another, even as God in Christ forgave you."',
            tier: 1,
            why: 'The lie kept score. Ephesians erases the scoreboard with one phrase: *even as God in Christ forgave you.* Ronnie\'s own scoreboard was wiped clean in Riverside Park. He forgives Bo from that.',
          },
          {
            ref: 'Colossians 3:13',
            text: '"bearing with one another, and forgiving one another, if anyone has a complaint against another; even as Christ forgave you, so you also must do."',
            tier: 2,
            why: 'Nearly the same sword — forgive as Christ forgave you. Excellent. Ephesians 4:32 adds "tenderhearted," which is exactly the softness the lie told Ronnie to avoid.',
          },
          {
            ref: 'Matthew 5:44',
            text: '"But I say to you, love your enemies, bless those who curse you, do good to those who hate you, and pray for those who spitefully use you and persecute you,"',
            tier: 3,
            why: 'Strong — love your enemies. But Bo isn\'t really an enemy anymore; he\'s a brother reading John. The deeper root is the forgiveness Ronnie himself received.',
          },
          {
            ref: 'Micah 6:8',
            text: '"He has shown you, O man, what is good; And what does the LORD require of you But to do justly, To love mercy, And to walk humbly with your God?"',
            tier: 4,
            why: 'Love mercy — a good word. But it\'s broad. It doesn\'t take the scoreboard down the way "as God in Christ forgave you" does.',
          },
        ],
        after: [`The scoreboard flickers and goes dark, like the stadium lights after a game nobody remembers the score of.`],
      },
      {
        k: 'choice',
        prompt: 'Ronnie wants to do something about Bo. What does he do?',
        options: [
          {
            label: 'Write Bo a letter. In his own handwriting. Even though his handwriting is terrible.',
            light: 30,
            p: [`It takes him three tries and a whole evening. *Bo. Its Ronnie. My arm is fine. I forgive you. Jesus forgave me first so I got to. Keep reading John. Chapter 15 is good. Your brother, Big Ronnie.* He mails it with two stamps, just in case.`],
          },
          {
            label: 'Pray for Bo — but keep his distance for now.',
            light: 15,
            p: [`He prays for Bo every night that week. On Friday, he tells Marcus, "Tell Bo I said hey. And that I'm not mad." Marcus grins. "Tell him yourself. Write him." So Ronnie does.`],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          ...TORNADO,
          `Ronnie spends the tornado in his mother's bathtub on the north side with a mattress over them both, laughing, because she keeps saying, "Ronald, your feet are in my face." After it passes, he drives straight to Hattie's to check on her porch light. It's fine. Travis's bulb is still burning.`,
        ],
      },
    ],
  },
};
