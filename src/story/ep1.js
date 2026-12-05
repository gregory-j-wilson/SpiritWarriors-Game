// Episode One: "Lamps Left Burning" — April 2018
export default {
  num: 1,
  title: 'Lamps Left Burning',
  when: 'A week in April 2018',
  places: 'Lamplight Pizza · the Keeper of the Plains · Harbor Light Mission',
  song: 'Some lamps are lit for strangers walking by.',
  leaves: 1,
  closing: [
    `Late that night, let me take you up high. Wichita lies spread out under the April dark: Douglas Avenue running through downtown like a spine, the two rivers meeting at the feet of the Keeper, the fire pots cold now, the bridges black.`,
    `And here and there, small lights. Ray's brass lantern, blown out but still warm over the register at Lamplight Pizza. A kitchen light at the back of Harbor Light Mission where an old man named Earl is asleep with a harmonica on his chest. A porch light on a street south of the river, where Gene Hollis prayed out loud tonight for the first time in years. A window off 13th Street, where a young man is writing one line of a song.`,
    `Most people would call it a quiet night. I would not.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `Monday, before dawn. The radiator ticks. A train horn sounds far off, low and lonely, the way they do in Wichita at that hour.`,
          `John Perez sits in a worn secondhand armchair by his east window. He has lived in this apartment off 13th Street for three days. Through the glass he can see the sky going pale over the city, back toward Bradley Fair, back toward his mother's apartment, back toward everything he grew up in. Same road. New direction.`,
          `His Bible lies open on his knee to Isaiah 61, the margins crowded with his own handwriting. A blue leather bookmark from his mother says, in gold letters, *Beloved.*`,
          `"Abba," he whispers. "Here I am."`,
          `His phone buzzes. Ann: *Did you eat? Water that plant, mijo.*`,
          `The plant, a small green thing in a chipped pot, looks back at him reproachfully.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Lamplight Pizza is a narrow brick building downtown that used to be a hardware store. You can still see the ghost sign on the side wall if you know where to look. Inside, a wood-fired oven glows like the mouth of a cave, and over the register hangs an old brass lantern that the owner, Ray Castillo, lights every afternoon when he opens.`,
          `"People should be able to see you're open, Juanito."`,
          `Ray's rules for drivers are written on a card taped beside the time clock: *Hot food, fast. Be kind. Don't get lost. And come back.*`,
          `Tuesday night, the ticket says: *Hollis. Small sausage & mushroom, thin crust.* The house is on an elm-lined street south of the river. The porch chair faces the wall. The rosebushes along the walk are brown sticks. The man who opens the door is about eighty, in a Navy sweatshirt, and his eyes have the look of someone who has been alone in a house too long.`,
          `"My wife used to order this," Gene Hollis says, almost to himself. "Every Tuesday. Forty-one years."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'The pizza is in Gene\'s hands. Four more tickets are waiting back at the shop. What does John do?',
        options: [
          {
            label: 'Ask if he can pray for him — right here, thirty seconds — then get back to the shop.',
            light: 30,
            p: [
              `"Mr. Hollis, could I pray for you? Just real quick?"`,
              `The old man blinks. Then he nods. John keeps it short and true: thanks for forty-one years, comfort for an empty kitchen, that the Father would sit at this table on Tuesday nights. Thirty seconds. When John looks up, Gene's eyes are wet.`,
              `"Well," Gene says. "Well, now."`,
              `John is back at Lamplight before the next pie comes out of the oven. Ray sees the clock and says nothing, but he smiles. He thought nobody saw that either.`,
            ],
          },
          {
            label: 'Sit down on the porch and stay as long as Gene needs to talk.',
            light: 15,
            p: [
              `John sits on the porch step, and Gene talks about Margaret, about the roses, about the Navy. It is good, and it is kind. But twenty minutes later John's phone is buzzing with Ray's number, and two pizzas back at the shop are going cold.`,
              `He prays for Gene in a rush and drives back fast. "Juanito," Ray says, not angry, just tired. "Be kind. *And come back.* Both."`,
              `John nods. There is a time to linger, and the Father will make one. Tonight was a time to plant a seed and get back to the work he was given.`,
            ],
          },
          {
            label: 'Smile, say "God bless you," and hurry on to the next stop.',
            light: 5,
            p: [
              `"God bless you, sir." It is true and it is kind, and John is back in the Honda in ten seconds.`,
              `At the corner, he slows. He looks in the mirror at the porch chair facing the wall. He drives on — he has a job to do — but all night the words *forty-one years* follow him around like a dog.`,
              `Next Tuesday, he tells himself. Next Tuesday he will ask.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Friday. His first night off. Sundown comes in pink and gold over the west side, and John lights two candles on his little table, covered with the quilt his mother made. The Sabbath settles over the apartment like a held breath.`,
          `At 8:45 there is a nudge. Not a voice, exactly. More like a hand on the shoulder. *The river.*`,
          `He walks east to where the Little Arkansas meets the big Arkansas, and the Keeper of the Plains stands on his rock with his arms raised to the sky, forty-four feet of steel. The fire pots around the base are burning, and the river talks to itself in the dark.`,
          `John stands at the rail and prays the armor on, piece by piece, the way his mother taught him. The belt of truth. The breastplate. Shoes of peace. The shield, the helmet, the sword. Ephesians six. Nobody walking by sees anything but a young man with his eyes closed. But I saw it settle on him.`,
          `Then the fire pots go out, one by one, on their timer. And in the new dark, under the next bridge south, John hears laughing. The wrong kind.`,
          `Two teenagers are filming on their phones while they kick an old man's belongings across the concrete. A sleeping bag. A coffee can. A Bible with no cover. The old man has a white beard and a faded army jacket, and he is not fighting back.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `John's feet stop. And in the unseen, something rises up between him and that bridge — a dark tower, cold as a January wind, with a flag snapping at the top.`,
        ],
        foe: 'The Tower of Walking By',
        lie: '"Keep walking. He\'s nobody. This isn\'t your fight."',
        prompt: 'Which sword does John draw?',
        cards: [
          {
            ref: 'Matthew 25:40',
            text: '"And the King will answer and say to them, \'Assuredly, I say to you, inasmuch as you did it to one of the least of these My brethren, you did it to Me.\'"',
            tier: 1,
            why: 'The lie said "he\'s nobody." Yeshua says the opposite: whatever is done to the least is done to Him. That one verse cuts both halves of the lie — the old man is somebody, and this is John\'s fight, because it is his Lord\'s.',
          },
          {
            ref: 'Isaiah 41:10',
            text: '"Fear not, for I am with you; Be not dismayed, for I am your God. I will strengthen you, Yes, I will help you, I will uphold you with My righteous right hand."',
            tier: 2,
            why: 'A good, strong word against fear, and John will need courage. But the lie wasn\'t mainly "be afraid" — it was "he doesn\'t matter." This blade steadies John; it doesn\'t answer the lie about Earl.',
          },
          {
            ref: 'Proverbs 15:1',
            text: '"A soft answer turns away wrath, But a harsh word stirs up anger."',
            tier: 3,
            why: 'Wise counsel for how to talk to two angry teenagers, and John will use it. But it tells him how to speak, not why to step in. The tower is still standing.',
          },
          {
            ref: 'Psalm 46:1',
            text: '"God is our refuge and strength, A very present help in trouble."',
            tier: 4,
            why: 'True and precious — God is a present help. But aimed here it comforts John without moving his feet. The lie wanted him to walk by, and this card doesn\'t speak to that.',
          },
        ],
        after: [
          `The tower cracks down the middle and falls into the river without a sound. John is already walking toward the bridge.`,
          `But before he gets there, a young man steps out of the shadows on the other side — lean, early twenties, with a calm that seems to know exactly where every exit is. "Hey, Tyler. Devon." He uses their names. "Put the phones down. That's Earl. He's been under this bridge longer than you've been alive."`,
          `The boys back off, muttering. Then a car door slams up on the street. Then another. A bigger group is coming down the embankment, and they aren't coming to talk.`,
          `"Earl," the young man says quietly. "Can you run?" And to John: "You with us?"`,
          `"I'm with you."`,
          `They run. Through a narrow alley that smells of grease and rain, past dumpsters and a fire escape, Earl wheezing and laughing at the same time, to a steel door at the end with a keypad. The young man punches the code without looking. The door swings open on light and the smell of coffee. *Harbor Light Mission.*`,
          `His name is Marcus. Inside, Earl pulls a harmonica out of his jacket and plays "Amazing Grace," and the kitchen goes quiet.`,
          `Later, over coffee, Marcus says, "I slept under that bridge when I was sixteen." He says he works here day and night, that he gives it everything. John hears what he doesn't say: that he has never dared believe the Father is *pleased* with what he brings.`,
          `"You ever met a dad who didn't love the crayon drawing?" John says. "Romans twelve. A living sacrifice — *acceptable to God.* Not to pay Him back. You can't pay back grace. Just to love Him back."`,
          `They trade numbers. Marcus saves his as *John (Lamplight).*`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Back home, near midnight, John sits at his keyboard in the corner with the foam panels taped to the wall, and one line comes to him whole:`,
          `*Some lamps are lit for strangers walking by.*`,
          `Across town, a young man is lying awake on a cot at Harbor Light, holding a phone with a new name in it. He has given his life to the Lord, every inch of it, for years. Tonight is the first night he has wondered if the Father smiled when He received it.`,
          `The Father is pleased with it. I would know.`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          `Friday night at Harbor Light Mission. The long room smells of bleach and chili. Forty men are bedding down on cots, and Marcus Reed is walking the rows the way he does every night — counting, remembering names, noticing who's coughing and who is pretending not to cry.`,
          `He is twenty-four. At sixteen he ran from a foster home and slept under the bridge south of the Keeper, with an old man's blanket and a boy named Travis at his back. Now he has a key to this place. He has given it everything: his days, his nights, his whole paycheck some months. He gave his life to Yeshua years ago and he means it.`,
          `What he has never once dared to believe is that the Father is pleased with what he brings. It feels like crayon drawings handed up to a King.`,
          `At 9:40 he steps out the back door for air. The keypad beeps behind him. Down the alley, toward the river, he can see the Keeper's fire pots going out one by one on their timer.`,
          `And he hears it. Laughter under the bridge. Earl's bridge.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Marcus knows these streets. He knows trouble when he hears it. How does he go in?',
        options: [
          {
            label: 'Go quietly along the river wall, stay in the shadows, and see what he\'s dealing with first.',
            light: 30,
            p: [
              `Wise as serpents. Marcus moves along the wall without a sound, the way he learned at sixteen. Two boys — Tyler and Devon, he knows them both from the Mission's Saturday lunch — are filming while they kick Earl's things across the concrete. And on the far side, at the rail, stands a young man Marcus has never seen, with his eyes closed, praying.`,
              `Marcus counts the exits. He sees the headlights slowing up on the street. He sees everything. That's his gift.`,
            ],
          },
          {
            label: 'Run straight down the embankment shouting.',
            light: 10,
            p: [
              `"HEY!" Marcus comes down the slope fast, and the boys spin around. It works, sort of — they stop kicking. But up on the street, someone in a car hears the shout too, and headlights swing toward the bridge. Marcus winces. He knows better. Harmless as doves, and wise as serpents. Both.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `He's about to step out when the stranger at the rail opens his eyes and starts walking toward the bridge, straight toward the trouble, like he has somewhere to be.`,
          `And something old and cold rises up in Marcus. A dark tower he has lived beside for eight years. It has his own face on the flag.`,
        ],
        foe: 'The Tower of the Old Name',
        lie: '"Who are you to step in? You were one of them. You\'ll always be one of them."',
        prompt: 'Which sword does Marcus draw?',
        cards: [
          {
            ref: '2 Corinthians 5:17',
            text: '"Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new."',
            tier: 1,
            why: 'The lie was about identity: "you\'ll always be one of them." This verse answers with a new identity. Marcus isn\'t the boy under the bridge anymore — he is a new creation. The old has passed away.',
          },
          {
            ref: 'Romans 8:1',
            text: '"There is therefore now no condemnation to those who are in Christ Jesus, who do not walk according to the flesh, but according to the Spirit."',
            tier: 2,
            why: 'A mighty blade against the accuser, and very close. It answers guilt. But the lie wasn\'t mainly "you\'re guilty" — it was "you\'re still that kid." 2 Corinthians 5:17 speaks straight to who he is now.',
          },
          {
            ref: 'Micah 7:8',
            text: '"Do not rejoice over me, my enemy; When I fall, I will arise; When I sit in darkness, The LORD will be a light to me."',
            tier: 3,
            why: 'A good defiant word, the kind you shout back at the dark. But it\'s about getting up after falling, and tonight Marcus isn\'t fallen — he\'s being told he never really got up.',
          },
          {
            ref: 'Ephesians 6:11',
            text: '"Put on the whole armor of God, that you may be able to stand against the wiles of the devil."',
            tier: 4,
            why: 'Always right to stand in the armor. But this card names the battle without cutting this lie. The tower still has his old face on the flag.',
          },
        ],
        after: [
          `The tower shudders and goes down like a building imploding, folding in on itself. Marcus steps out of the shadows.`,
          `"Tyler. Devon." He uses their names, gently. "That's Earl. He's been under this bridge longer than you've been alive." The stranger has stopped beside him, and the two boys look from one to the other and back off.`,
          `Then car doors slam up on the street. A bigger group is coming down the slope — Marcus recognizes the walk of a crew. "Earl," he says. "Can you run?" And to the stranger: "You with us?"`,
          `"I'm with you."`,
          `They run the alley Marcus could run blindfolded, Earl wheezing and laughing, to the steel door. Marcus punches the code. Light. Coffee. Home, sort of.`,
          `Earl plays "Amazing Grace" on his harmonica in the kitchen. The stranger's name is John; he drives for Lamplight Pizza. Over coffee, Marcus hears himself say it: "I slept under that bridge when I was sixteen."`,
          `John doesn't flinch. He talks about Romans twelve — a living sacrifice, *acceptable to God.* "You ever met a dad who didn't love the crayon drawing?"`,
          `Marcus saves the number as *John (Lamplight).* He lies awake a long time.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `He has given the Lord everything for years. Tonight, for the first time, lying on a cot by the kitchen with Earl snoring two feet away, he lets himself wonder if the Father smiled when He received it.`,
          `He did. The Father is pleased with it. I would know.`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: [
          `Caleb Thompson's studio apartment is downtown, on the third floor of a building that used to be something else. It has a mattress on the floor, a lawn chair, a hot plate, and a window that looks at a brick wall. If he leans, he can see a slice of sky.`,
          `He is from a wheat farm out past Dodge City, the youngest of four boys. The farm was sold when his father's knees gave out. He has been in Wichita three months. He gets up at 4:30 to open Daybreak Coffee Co. on Douglas, and he is good at it. People like him. Nobody knows him.`,
          `On the farm you could see weather coming for an hour. Here you can't see anything coming at all.`,
          `It is Friday night. He has eaten a can of chili off the hot plate. He has tried Wellspring Chapel three Sundays now — sat in the back row, slipped out during the last song. Nobody noticed. Nobody was unkind. That was almost worse.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'The silence in the studio is loud. What does Caleb do with his Friday night?',
        options: [
          {
            label: 'Kneel on the floor by the mattress and pray the way he learned on the combine.',
            light: 30,
            p: [
              `He learned to pray at harvest, alone on the combine at two in the morning, under more stars than a city boy would believe. So he kneels on the cheap carpet and prays like he's riding the combine. For his dad's knees. For his brothers. For this city, which he doesn't understand. For "whoever's out there tonight who needs You, Lord." He doesn't know why he prays that last part. He will.`,
            ],
          },
          {
            label: 'Call home and pretend everything is fine.',
            light: 15,
            p: [
              `His mother answers on the second ring. "How's the city, baby?" "It's good, Mama. Real good." He tells her about the espresso machine and doesn't tell her about the back row. When he hangs up, the studio is quieter than before. Then he kneels anyway, because she would have.`,
            ],
          },
          {
            label: 'Scroll his phone until he falls asleep.',
            light: 5,
            p: [
              `He scrolls. Other people's weekends. Other people's friends. An hour goes by like water through a cracked trough. Finally he sets the phone face down and whispers, "Sorry, Lord. I'm here." He is not too late. Nobody ever is with Him.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Around ten, something comes into the room. He can't see it, but the farm taught him to feel a change in the air, and this is one. A dark tower rises over that little studio, and its shadow falls across the mattress and the lawn chair and the hot plate.`,
        ],
        foe: 'The Tower of the Back Row',
        lie: '"Nobody in this city would notice if you disappeared."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Psalm 68:6',
            text: '"God sets the solitary in families; He brings out those who are bound into prosperity; But the rebellious dwell in a dry land."',
            tier: 1,
            why: 'The lie said Caleb is alone and invisible. This verse says God takes solitary people and sets them in families. It doesn\'t just comfort the loneliness — it promises an answer to it. And it is about to come true.',
          },
          {
            ref: 'Hebrews 13:5',
            text: '"Let your conduct be without covetousness; be content with such things as you have. For He Himself has said, \'I will never leave you nor forsake you.\'"',
            tier: 2,
            why: 'A strong, true word: the Lord will never leave him. It cuts half the lie. But "nobody in this city" is about people too, and Psalm 68:6 answers that part — He sets the solitary in families.',
          },
          {
            ref: 'Psalm 147:3',
            text: '"He heals the brokenhearted And binds up their wounds."',
            tier: 3,
            why: 'Tender and true, and Caleb\'s heart is bruised. But this verse bandages the wound without answering the lie about being unnoticed.',
          },
          {
            ref: 'Isaiah 40:31',
            text: '"But those who wait on the LORD Shall renew their strength; They shall mount up with wings like eagles, They shall run and not be weary, They shall walk and not faint."',
            tier: 4,
            why: 'A good word for endurance, and Caleb has plenty of that. But tonight\'s lie isn\'t "you\'re tired." It\'s "you\'re invisible." This blade swings past it.',
          },
        ],
        after: [
          `The tower leans, and creaks, and falls over like an old windmill in a storm. The air in the studio warms.`,
          `Caleb doesn't know it, but a mile west, at that same hour, a young man named John is standing at the river with his eyes closed, and a young man named Marcus is stepping out of the shadows under a bridge. He doesn't know their names. He will.`,
          `He sleeps well for the first time in a month.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Saturday morning, he opens Daybreak at 5:00. The tall old windows go from black to blue to gold. Somewhere around seven, a thought comes to him while he's stacking cup sleeves: *You could write something on these.*`,
          `He laughs at himself. Then he picks up a Sharpie.`,
          `He doesn't know who the first one is for yet. I do.`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          `Daniel Kim's apartment is downtown and quiet. Books on the shelves, books on the floor, books holding up one corner of the couch. A Hebrew grammar lies open on the kitchen table, beside a mug of tea gone cold and a notebook titled, in small neat letters, *QUESTIONS (vol. 4).*`,
          `He is twenty-five, an engineer at Meridian Aeronautics on South Meridian — wings and fuselages, tolerances measured in thousandths of an inch. He grew up in a Korean church in another state, where his grandmother prayed every morning at five. He has been in Wichita two years, "kind of floating."`,
          `For three years he has been teaching himself Hebrew. Tonight he is on Genesis 2:7. *Vayyipach b'appav nishmat chayyim.* "And He breathed into his nostrils the breath of life."`,
          `It is beautiful. He can parse every word. And he cannot remember the last time he felt anything when he prayed.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'It\'s Friday night. A siren goes by on Douglas. What does Daniel do?',
        options: [
          {
            label: 'Close the grammar and actually talk to God — out loud, like his grandmother did.',
            light: 30,
            p: [
              `It feels foolish. He does it anyway. "I don't know if You're listening. I'm going to talk like You are." He tells Him about the floating. About the notebooks. About missing his grandmother's voice at five a.m. It isn't eloquent. It is the first honest prayer he has prayed in a year.`,
            ],
          },
          {
            label: 'Write the question down in the notebook to think about later.',
            light: 15,
            p: [
              `He writes: *If God breathed into Adam, why can't I feel Him breathing now?* It is a good question. It joins four volumes of good questions. Then, almost without meaning to, he adds under it: *Please.*`,
            ],
          },
          {
            label: 'Keep studying until it\'s late enough to sleep.',
            light: 5,
            p: [
              `He parses three more verses. They are perfectly parsed. Around midnight he closes the book and notices his own hand resting on the page, as if it were holding someone else's.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Above that quiet apartment, unseen, stands a tower Daniel built himself, brick by careful brick, out of good questions with no one to ask them to. It doesn't look evil. It looks like a library. That is how the enemy prefers it.`,
        ],
        foe: 'The Tower of the Empty Library',
        lie: '"You\'ve searched for three years. If He were real, you\'d have found Him by now."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Jeremiah 29:13',
            text: '"And you will seek Me and find Me, when you search for Me with all your heart."',
            tier: 1,
            why: 'The lie mocked his searching. This verse doesn\'t mock it — it redirects it. Not with all your mind, though that\'s good. With all your *heart.* That is exactly the door Daniel hasn\'t opened, and the promise is "you will find Me."',
          },
          {
            ref: 'Hebrews 11:6',
            text: '"But without faith it is impossible to please Him, for he who comes to God must believe that He is, and that He is a rewarder of those who diligently seek Him."',
            tier: 2,
            why: 'Strong and true: God rewards those who seek Him. It answers "you\'ll never find Him." But Jeremiah 29:13 goes further, naming *how* — with the heart, not just the head — which is Daniel\'s real wound.',
          },
          {
            ref: 'Proverbs 3:5',
            text: '"Trust in the LORD with all your heart, And lean not on your own understanding;"',
            tier: 3,
            why: 'Very close to Daniel\'s need, and a good word for a thinker. But it\'s a command to trust, not a promise to be found. Against "you\'ll never find Him," the promise cuts deeper.',
          },
          {
            ref: 'Psalm 119:105',
            text: '"Your word is a lamp to my feet And a light to my path."',
            tier: 4,
            why: 'Beautiful, and Daniel loves the Word. But the lie isn\'t about the Word being dark — he understands the Word. It\'s about the Speaker being absent. This blade lights the path but not the Person.',
          },
        ],
        after: [
          `The library-tower doesn't fall all at once. It cracks along one wall — a long, thin line of light running from the foundation to the roof. It will take a while. Some towers do.`,
          `Daniel doesn't feel it crack. He only notices, as he turns out the lamp, that the apartment feels a little less like a room he's alone in.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `That same night, a mile away, a pizza driver and a mission worker and an old man with a harmonica are drinking coffee in a kitchen. Next Sunday, a few blocks west, there's a diner in Delano with red vinyl booths and a pie case, where an old man is going to laugh too hard at lunch.`,
          `Daniel will be in the next booth. He doesn't know that yet. I have known it for a long time.`,
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          `Ronnie Hale is big. Thick neck, red cap, shoulders that made him a lineman at a high school across town until they kicked him off the team. Now he rides in the back seat of a car that isn't anybody's in particular, with Cutter's crew.`,
          `He doesn't think about why. Thinking was never what anybody wanted from Ronnie.`,
          `There is something on him he can't see — a coat, heavy and gray, much too heavy for a young man his age. He's worn it so long he thinks that's just how shoulders feel.`,
          `Friday night, 9:45. Devon calls: two of the younger kids are messing with some old homeless guy under the bridge by the Keeper, and some dude is stepping in. "Come back 'em up."`,
          `The car swings toward the river.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'They pile out on the street above the bridge. Down below, three figures are already running for an alley. What does Ronnie do?',
        options: [
          {
            label: 'Hang back. Something about that old man running bothers him.',
            light: 30,
            p: [
              `The old man is laughing as he runs. Wheezing and laughing, like this is the most fun he's had in years. Ronnie slows down at the mouth of the alley and lets the others go ahead. He doesn't know why. His grandmother used to laugh like that, in the kitchen, singing.`,
            ],
          },
          {
            label: 'Run hard. That\'s what he\'s here for.',
            light: 10,
            p: [
              `He runs. He's fast for a big man. The alley is narrow and smells like grease, and by the time he reaches the end, a steel door is clicking shut. He kicks it once. It doesn't move. Behind it, very faintly, he hears a harmonica start to play.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Ronnie stands in the alley, breathing hard, and the music comes through the steel door. "Amazing Grace." His grandmother sang that one. He hasn't heard it since her funeral.`,
          `The coat on his shoulders gets heavier. Ronnie isn't a SpiritWarrior. Not yet. Tonight he doesn't hold a sword at all. But the Father does, and sometimes He lays a word down in the dark, close enough for a man to trip over.`,
        ],
        foe: 'The Coat',
        lie: '"You\'re too far gone. Nobody comes back from where you are."',
        prompt: 'Which word does the Father lay in Ronnie\'s path tonight?',
        cards: [
          {
            ref: 'Luke 19:10',
            text: '"for the Son of Man has come to seek and to save that which was lost."',
            tier: 1,
            why: 'The lie said Ronnie is too lost to come back. This verse says lost is exactly who Yeshua came for. He isn\'t disqualified by being lost — he is the reason the Son came looking.',
          },
          {
            ref: 'Romans 5:8',
            text: '"But God demonstrates His own love toward us, in that while we were still sinners, Christ died for us."',
            tier: 2,
            why: 'Mighty — God loved us *while* we were still sinners. A beautiful answer to "too far gone." But Luke 19:10 speaks to the coming *back* — the Son is seeking Ronnie right now, tonight, in this alley.',
          },
          {
            ref: 'John 1:5',
            text: '"And the light shines in the darkness, and the darkness did not comprehend it."',
            tier: 3,
            why: 'True — the light is shining through that steel door right now. But it describes the battle; it doesn\'t speak to Ronnie\'s fear that he can\'t come home.',
          },
          {
            ref: 'Psalm 23:1',
            text: '"The LORD is my shepherd; I shall not want."',
            tier: 4,
            why: 'The most beloved verse there is, and someday Ronnie will say it with joy. But tonight he can\'t yet say "my" shepherd. He needs to hear first that the Shepherd is looking for him.',
          },
        ],
        after: [
          `Nothing happens that anyone can see. Ronnie walks back to the car. Dex is cussing about the old man; Devon is laughing. Ronnie doesn't say anything all the way home.`,
          `But a word has been dropped into the dark, and it has landed in him like a seed in hard ground. *Seek and save the lost.* He can't get it out of his head. He doesn't even know where he heard it.`,
          `I know. His grandmother read it to him when he was six.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `At home on the north side, his mother is asleep in front of the TV. Ronnie takes off his red cap and sits on the edge of his bed for a long time.`,
          `The coat is still there. But for the first time, he can feel how heavy it is. That is how it starts.`,
        ],
      },
    ],
  },
};
