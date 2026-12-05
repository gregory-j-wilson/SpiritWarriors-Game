// Episode Five: "Valleys and Still Waters" — first and second weeks of May 2018
const DAYBREAK = [
  `Wednesday, Daybreak Coffee Co. The window table has grown. John, Marcus, Daniel, and Caleb on his break, with Ronnie squeezed into a chair too small for him.`,
  `John tells them about the numbers. He read Psalm 22 and Psalm 23 side by side last week — the valley psalm and the still-waters psalm — and ever since, he keeps seeing 22 and 23. Room numbers. Receipts. Clocks. Twenty-two when something hard is coming. Twenty-three when there's rest.`,
  `Caleb goes red. "The very first sleeve I ever wrote you," he says. "Lamentations three, twenty-two and twenty-three." The hinge in the middle of the darkest book in the Bible. The turn from the valley to the still waters.`,
  `Daniel pushes up his glasses. "There's a thing called the frequency illusion. Once you notice something, you see it everywhere."`,
];

export default {
  num: 5,
  title: 'Valleys and Still Waters',
  when: 'The first two weeks of May 2018',
  places: 'Amazon Flex routes · Señora Delgado\'s ramp · the Prairie Star Motel on South Broadway',
  song: 'And one is burning low on South Broadway.',
  leaves: 5,
  closing: [
    `Let me take you up high one more time this week. It is 2:22 in the morning.`,
    `On South Broadway, where the old motels line the road — the Starlite, the Sunflower Inn, the Plainsman, the Prairie Star — a car has pulled into the Prairie Star lot with its headlights off. Dex is driving. It stops outside Room 22.`,
    `Inside Room 22, Travis Cutler is sitting up in the dark with an old gray army blanket around his shoulders. He has one phone number he trusts. He types two words with shaking thumbs.`,
    `Across the river, off 13th Street, a phone lights up on a nightstand next to a sleeping pizza driver.`,
    `*theyre here.*`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `Early May. Ray Castillo calls John into the back by the brick oven and doesn't look at him. A new chain called Pizza Blitz has opened on 13th Street by the tire shop — five ninety-nine a pie, a man in a pizza-slice costume dancing on the corner. Ray has to cut John to three nights: Tuesday, Thursday and Sunday. "I'm sorry, Juanito."`,
          `So John signs up for Amazon Flex, delivering packages from the station on the south side. His first route has twenty-two stops. Of course it does.`,
          `He's been reading Psalm 22 and Psalm 23 side by side — the valley and the still waters — and the numbers have started following him around. Twenty-two when trouble is coming. Twenty-three for rest. One night he lies awake afraid it's a countdown, that the Father is telling him his days are almost up, like Enoch, who walked with God and then was not. He even writes a "just in case" list.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Lying there at 2 a.m., the fear builds itself into a tower, one number at a time, like a scoreboard counting down.`,
        ],
        foe: 'The Countdown Tower',
        lie: '"Twenty-two. Twenty-three. It\'s a countdown. Your days are running out."',
        prompt: 'Which sword does John draw?',
        cards: [
          {
            ref: 'Psalm 139:16',
            text: '"Your eyes saw my substance, being yet unformed. And in Your book they all were written, The days fashioned for me, When as yet there were none of them."',
            tier: 1,
            why: 'The lie turned God\'s winks into a ticking clock. Psalm 139 says every one of John\'s days was written in God\'s book before the first one began. The numbers aren\'t a countdown. They\'re a Father paying attention.',
          },
          {
            ref: 'Psalm 31:15',
            text: '"My times are in Your hand; Deliver me from the hand of my enemies, And from those who persecute me."',
            tier: 2,
            why: 'Excellent — his times are in God\'s hand, not in a countdown. Very close. Psalm 139:16 adds that those days were lovingly written *before* he was born, which shows the Father\'s heart behind the numbers.',
          },
          {
            ref: 'Matthew 10:30',
            text: '"But the very hairs of your head are all numbered."',
            tier: 3,
            why: 'A perfect picture of a God who counts things because He cares. It reframes the numbers well. But it doesn\'t directly answer the fear about his *days.*',
          },
          {
            ref: 'Psalm 23:4',
            text: '"Yea, though I walk through the valley of the shadow of death, I will fear no evil; For You are with me; Your rod and Your staff, they comfort me."',
            tier: 4,
            why: 'Beloved, and part of the very psalm he\'s reading. It comforts him in the valley. But it accepts the shadow of death as the subject; the lie needs to be cut, not walked through.',
          },
        ],
        after: [
          `The countdown tower freezes, its numbers flickering, and then it simply goes dark like a scoreboard after the game.`,
          `John tears up the "just in case" list and laughs at himself in the dark. The Father isn't counting down. He's just paying attention. I have seldom enjoyed anything quite as much as watching John figure that out.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `The first Amazon route: Building 14 in a maze of apartments (a maintenance man on a golf cart rescues him). A dachshund named Goliath chases him onto the hood of his own Honda; Goliath's owner, a huge biker, laughs until he sees John's keychain from Ann — *Fear not. Isaiah 41:10* — and goes quiet. His late mother loved that verse.`,
          `A fifty-pound bag of dog food for a Chihuahua.`,
          `And at stop nineteen, a little house with a plywood ramp on its east side, and a tiny woman in a wheelchair waiting in the open door. Señora Inés Delgado, eighty-seven, widowed, her children in Texas and Colorado. She orders something small every single day.`,
          `"So someone will come," she says.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Señora Delgado holds out a plate of lemon bars. John has three stops left and a delivery window. What does he do?',
        options: [
          {
            label: 'Take one lemon bar, pray a blessing over her in Spanish, and promise to come back on his day off.',
            light: 30,
            p: [
              `He takes one lemon bar — the best he's ever eaten — and prays over her in Spanish with her small hand in his. She cries. "Que Dios te bendiga, mijo." He promises to come back Saturday afternoon. And he does make his window. *Be kind. And come back.* Ray's rules work for Amazon too.`,
            ],
          },
          {
            label: 'Sit down and visit. The packages can wait.',
            light: 15,
            p: [
              `He sits down. They talk for half an hour about her husband and Texas and lemon trees. It's beautiful. And his last three deliveries come in late, and the app flags him. He drives off thinking, *There's a way to do both.* Next time he'll find it.`,
            ],
          },
          {
            label: '"No thank you, ma\'am, I\'m running behind."',
            light: 5,
            p: [
              `She nods and pulls the plate back into her lap. John is three houses down before it hits him what she said: *So someone will come.* He turns around, goes back, takes a lemon bar, and prays for her in Spanish. He's late. It's worth it.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `His last stop is beside a still pond with willows. The clock on the dash reads 2:23. *He leads me beside the still waters.*`,
          `${DAYBREAK[1]}`,
          `Then, Friday, Sabbath supper for seven: Daniel, Ronnie and Tyler join. The clock reads 8:23. Ronnie's baptism is set. Gene has been seen talking with a widow named Dorothy at Wellspring.`,
          `And the next week, John's Honda dies on South Broadway, coughing steam, among the old motels. The odometer reads 142,222. It coasts to a stop right in front of Room 22 of the Prairie Star Motel.`,
          `The door opens. It's Travis Cutler. He's been hiding there eleven days from Dex, paying cash.`,
          `Travis looks under the hood and fixes the split radiator hose with duct tape and a clamp he pulls off the ice machine. He tells John about the snowy night back to back with Marcus. "It was never his fault. That's on me."`,
          `"Marcus would come get you," John says. "Tonight."`,
          `"Not yet."`,
          `As John drives away, the odometer rolls over: 142,223. Walt replaces the hose the next day for $22.30. He wants to talk about the Carpenter. That night, John writes the fifth line: *And one is burning low on South Broadway.*`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          `Every morning before the Mission's breakfast line, Marcus drives the south side. Under the bridges. Behind the grain elevators. The motels on South Broadway. He's looking for a thin young man with a scar from his ear to his jaw.`,
          `He doesn't find him. Not on Monday. Not on Tuesday. Not on any morning for two weeks.`,
          `The note is folded in his wallet. *Tell Marcus.* Tell Marcus what? He reads it at red lights.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Thursday, behind a boarded-up car wash on Pawnee, Marcus finds an empty sleeping spot: a flattened box, a crushed energy drink can. Cold. Days old. He sits on the curb, and a tired gray tower sits down next to him.`,
        ],
        foe: 'The Tower of Giving Up',
        lie: '"He doesn\'t want to be found. Quit looking. You\'re wasting your mornings."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: 'Galatians 6:9',
            text: '"And let us not grow weary while doing good, for in due season we shall reap if we do not lose heart."',
            tier: 1,
            why: 'The lie said quit. Galatians says don\'t grow weary — the harvest comes *in due season*, if you don\'t lose heart. Marcus isn\'t wasting his mornings. He\'s sowing them.',
          },
          {
            ref: '1 Corinthians 13:7',
            text: '"bears all things, believes all things, hopes all things, endures all things."',
            tier: 2,
            why: 'Love endures all things and hopes all things — a beautiful description of what Marcus is doing. But Galatians 6:9 speaks straight to the temptation to quit, with a promise attached.',
          },
          {
            ref: 'Proverbs 17:17',
            text: '"A friend loves at all times, And a brother is born for adversity."',
            tier: 3,
            why: 'True of Marcus and Travis, and it stirs his love. But it doesn\'t answer "you\'re wasting your time."',
          },
          {
            ref: 'Psalm 37:7',
            text: '"Rest in the LORD, and wait patiently for Him;"',
            tier: 4,
            why: 'A good word — and someday Marcus will need to rest more. But aimed here, it could sound like "stop searching," which is the lie\'s whole goal.',
          },
        ],
        after: [
          `The tower gets up off the curb and wanders off like a stray dog that lost interest. Marcus folds the flattened box neatly and puts it in the dumpster, the way he'd want someone to do for him. Then he drives to work. Tomorrow morning he'll look again.`,
        ],
      },
      {
        k: 'scene',
        p: DAYBREAK,
      },
      {
        k: 'choice',
        prompt: 'After coffee, John pulls Marcus aside. "My car broke down on South Broadway. I need to tell you something." What does Marcus do?',
        options: [
          {
            label: 'Stay calm and let John finish.',
            light: 30,
            p: [
              `Marcus holds very still. John tells him: Room 22 of the Prairie Star Motel. Travis fixed his radiator hose with duct tape. Travis remembers the snowy night. "He said it was never your fault. He said that's on him."`,
              `"Did he say he'd come?"`,
              `"He said 'not yet.'"`,
              `Marcus stands there a long time. Then a slow smile breaks across his face. "Not yet ain't no."`,
            ],
          },
          {
            label: '"Where is he? I\'m going right now."',
            light: 10,
            p: [
              `"Where?" Marcus has his keys out. John puts a hand on his arm. "He asked me not to bring anybody. He said 'not yet.'" Marcus's jaw works. He puts the keys back in his pocket, slowly. Then, quietly: "Not yet ain't no."`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Friday's Sabbath supper is seven people now, around John's little table on Ann's quilt. Daniel, Ronnie and Tyler have joined. The clock reads 8:23 when they say amen, and John grins at Caleb across the table.`,
          `Marcus doesn't say much. He keeps his phone face up beside his plate all night. He knows the number for the Prairie Star Motel by heart now. He hasn't called it. Not yet.`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: DAYBREAK,
      },
      {
        k: 'scene',
        p: [
          `Daniel's explanation is clever, and everybody looks at him, and then at John. Caleb wants to say something. He has a thought. It's about his dad, and the weather, and how a farmer learns to read signs nobody else sees, and how that isn't superstition, it's just paying attention.`,
          `But Daniel is so smart, and John is so good with words, and Marcus has lived so much. Caleb wipes a ring of coffee off the table with a napkin.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `A familiar tower rises over the table. It isn't loud. It is very, very quiet. That's its whole trick.`,
        ],
        foe: 'The Tower of the Quiet One',
        lie: '"You don\'t have anything to add. The others have the words. Just pour the coffee."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: '1 Peter 4:10',
            text: '"As each one has received a gift, minister it to one another, as good stewards of the manifold grace of God."',
            tier: 1,
            why: 'The lie said the others have the gifts. Peter says *each one* has received a gift — Caleb too — and is meant to minister it to the others. Keeping it to himself isn\'t humility. It\'s holding back grace his brothers need.',
          },
          {
            ref: '1 Corinthians 12:21',
            text: '"And the eye cannot say to the hand, \'I have no need of you\'; nor again the head to the feet, \'I have no need of you.\'"',
            tier: 2,
            why: 'Strong: the body needs every part, even the quiet ones. It answers "they don\'t need you." But 1 Peter 4:10 goes further — Caleb has a gift and a calling to *use* it.',
          },
          {
            ref: 'Exodus 4:12',
            text: '"Now therefore, go, and I will be with your mouth and teach you what you shall say."',
            tier: 3,
            why: 'God\'s answer to Moses, who also thought he had no words. A good, brave verse. But the lie isn\'t "you can\'t speak" — it\'s "you have nothing worth giving."',
          },
          {
            ref: 'James 1:19',
            text: '"So then, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath;"',
            tier: 4,
            why: 'True, and Caleb is wonderful at it. But swung here, it agrees with the lie and keeps him silent. Not every true verse cuts every lie.',
          },
        ],
        after: [
          `Caleb clears his throat. "My dad could read the sky for an hour before a storm," he says. "Nobody called it a coincidence. They called it paying attention. Maybe God's just... paying attention to John."`,
          `The table goes quiet. Then Daniel slowly nods. "I believe in coincidence," he says. "I just don't believe in that much of it." John looks at Caleb like he just handed him a gift. He did.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'At Sabbath supper, plans are being made to fix Señora Delgado\'s ramp next Saturday. What does Caleb offer?',
        options: [
          {
            label: 'His farm truck, his tools, and his know-how.',
            light: 30,
            p: [
              `"I've got a truck and a toolbox," Caleb says, "and I've built more ramps for more old cattle than I can count." Everybody laughs. And everybody is glad he's there.`,
            ],
          },
          {
            label: 'Nothing. Others will handle it.',
            light: 5,
            p: [
              `He keeps quiet, and the plans get made without him. On the drive home, he remembers the toolbox in the back of his truck, and texts the group: *I can bring tools.* Ronnie replies in four seconds: *LETS GOOO.*`,
            ],
          },
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: DAYBREAK,
      },
      {
        k: 'scene',
        p: [
          `Daniel explains the frequency illusion carefully. The brain is a pattern-finding machine. Once you notice the number 22, your attention catches it and ignores the hundreds of other numbers. It's well documented.`,
          `It is all true. And Daniel notices he wants it to be the whole truth, because then nothing has to mean anything.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Above the coffee cups, a sleek glass tower rises, full of charts. It doesn't look like a lie. It looks like an explanation.`,
        ],
        foe: 'The Tower of Mere Coincidence',
        lie: '"It\'s just pattern-seeking. Random chance. God isn\'t in the details."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Proverbs 16:33',
            text: '"The lot is cast into the lap, But its every decision is from the LORD."',
            tier: 1,
            why: 'The lie said random chance. Proverbs takes the most random thing in the ancient world — casting lots, rolling dice — and says every result is from the LORD. There\'s no such thing as "mere" chance under a sovereign God.',
          },
          {
            ref: 'Matthew 10:29',
            text: '"Are not two sparrows sold for a copper coin? And not one of them falls to the ground apart from your Father\'s will."',
            tier: 2,
            why: 'Lovely: not even a sparrow falls without the Father. It puts God in the smallest details. Proverbs 16:33 goes straight at the idea of randomness itself.',
          },
          {
            ref: 'Proverbs 16:9',
            text: '"A man\'s heart plans his way, But the LORD directs his steps."',
            tier: 3,
            why: 'True of John\'s routes and broken-down cars. But it\'s about God guiding plans, not about whether "coincidences" are really His.',
          },
          {
            ref: 'Psalm 19:1',
            text: '"The heavens declare the glory of God; And the firmament shows His handiwork."',
            tier: 4,
            why: 'Majestic — creation preaches. But the lie is about small details, not the sky. This blade swings high over its head.',
          },
        ],
        after: [
          `The glass tower doesn't shatter. It just turns out to have been a window all along, and on the other side is a Father, smiling.`,
          `Caleb says something about his dad reading the weather — paying attention. Daniel sets his cup down. "I believe in coincidence," he says. "I just don't believe in *that much* of it." He looks at John. "I think He's at the table."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'That night, Daniel opens his notebook. What does he write?',
        options: [
          {
            label: 'A list of every 22 and 23 John has told them about — to praise God for each one.',
            light: 30,
            p: [
              `He makes a list. Lamentations 3:22–23. Twenty-two stops. 2:23 at the still pond. 8:23 at supper. At the bottom he writes: *Not a proof. A Father.* Then he thanks God for each one, out loud. It's the most fun he's had in a notebook in years.`,
            ],
          },
          {
            label: 'A statistical model to estimate how likely it all is.',
            light: 15,
            p: [
              `He builds a rough model. The numbers are... improbable. Very improbable. He stares at the spreadsheet for a long time. Then he closes the laptop and says, "Okay. Thank You." That counts.`,
            ],
          },
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          `Ronnie's arm is out of the sling. He's in the group text now, and he types in all caps because he doesn't know how to turn it off and likes it that way.`,
          `John texts about his first Amazon route. Ronnie replies: *I DELIVERED A PACKAGE ONCE. I THREW IT. IT WAS BEFORE JESUS.*`,
          `Everybody laughs. Then Ronnie sits on his bed and doesn't laugh. Because it's funny, but it's also true, and some nights the old Ronnie seems very close.`,
          `Saturday, he drives past the garage on the south side where the crew used to meet. He doesn't stop. But he slows down.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `Sitting at the red light outside that garage, a tower rises in the rearview mirror. It looks just like the old coat — gray, heavy, a little smug.`,
        ],
        foe: 'The Shadow of the Old Coat',
        lie: '"Same old Ronnie. You\'ll slip back. Everybody does."',
        prompt: 'Which sword does Ronnie draw? (His first one.)',
        cards: [
          {
            ref: 'Philippians 1:6',
            text: '"being confident of this very thing, that He who has begun a good work in you will complete it until the day of Jesus Christ."',
            tier: 1,
            why: 'The lie said Ronnie would slip back. Paul says the One who began the work will *finish* it. Ronnie\'s new life doesn\'t depend on Ronnie holding on — it depends on God, who doesn\'t quit on His projects.',
          },
          {
            ref: 'Jude 24',
            text: '"Now to Him who is able to keep you from stumbling, And to present you faultless Before the presence of His glory with exceeding joy,"',
            tier: 2,
            why: 'Great — God is able to keep him from stumbling. Very strong. Philippians 1:6 adds the longer view: He will complete what He started, all the way.',
          },
          {
            ref: 'Psalm 37:24',
            text: '"Though he fall, he shall not be utterly cast down; For the LORD upholds him with His hand."',
            tier: 3,
            why: 'A comfort for when we fall. True. But it half-agrees that Ronnie will fall. The best sword answers that God is still working.',
          },
          {
            ref: 'Lamentations 3:22–23',
            text: '"Through the LORD\'s mercies we are not consumed, Because His compassions fail not. They are new every morning; Great is Your faithfulness."',
            tier: 4,
            why: 'New mercies every morning — wonderful. But it speaks of mercy after failure. Today Ronnie needs to know he isn\'t doomed to fail.',
          },
        ],
        after: [
          `"He who has begun a good work in me will complete it," Ronnie says out loud in the car, reading it off his phone, mispronouncing nothing. The light turns green. He drives on, and doesn't look in the mirror.`,
          `He did it himself. His first sword. I watched him swing it.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Friday, at his first Sabbath supper, Pastor Whitaker\'s word comes up: baptism. What does Ronnie say?',
        options: [
          {
            label: '"I want everybody there. EVERYBODY."',
            light: 30,
            p: [
              `"I want everybody there," Ronnie says. "My mom. Tyler's grandma. Officer Ortiz. Everybody." Earl laughs so hard he has to put down his spoon. The date is set. Seven people at the table, and the clock on the stove says 8:23.`,
            ],
          },
          {
            label: '"Maybe something small... I don\'t want to make a scene."',
            light: 15,
            p: [
              `"Maybe something small," Ronnie says. "I don't want to make a scene." John grins. "Brother, you're gonna make a scene. That's the point. You tell the whole world whose you are." Ronnie thinks about it. "Okay. Yeah. EVERYBODY."`,
            ],
          },
        ],
      },
    ],
  },
};
