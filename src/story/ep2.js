// Episode Two: "A Table for Three" — second week of April 2018
export default {
  num: 2,
  title: 'A Table for Three',
  when: 'The second week of April 2018',
  places: 'Daybreak Coffee Co. · Harvest Basket Market · John\'s Sabbath table',
  song: 'And some burn all night long for sons who wandered far.',
  leaves: 2,
  closing: [
    `Friday, 11:47 p.m. A phone lights up on John's little table, beside two candles burned down to stubs. A text from Tyler Brooks: *saturday. 10pm. under the keeper. cutter will be there.*`,
    `Marcus reads it over John's shoulder. He doesn't say anything for a long moment. Then: "We go together. After your Sabbath ends."`,
    `Across the city, Hattie Brooks is asleep in her chair with her Bible open. A man named Dale is driving home from the hospital, where his son Michael squeezed his mother's hand today. And somewhere on the south side, a young man with a long scar from his ear to his jaw is lying awake under a bridge with an old gray army blanket full of holes, the one he has carried for six years.`,
    `He doesn't know three people prayed for him tonight by name. I do. I heard every one of them, so I would know.`,
  ],
  routes: {
    // ───────────────────────────── JOHN
    john: [
      {
        k: 'scene',
        p: [
          `Tuesday morning, Daybreak Coffee Co. on Douglas. Tall old windows, the light coming through them in long gold bars, the hiss of the espresso machine. The barista is a quiet farm-looking kid with sunburned forearms. When he hands John his cup, there's something written on the sleeve in Sharpie: *Lam. 3:22–23.*`,
          `John turns it around in his hand and smiles. The barista is already wiping the counter.`,
          `Marcus is at the window table. He looks like he slept in his clothes, because he did. They talk about Earl, and the Mission, and then Marcus goes quiet and looks at his hands.`,
          `"When I was sixteen," he says, "I took a lady's purse at the bus station. To eat. She was old. She cried." He swallows. "Some Sundays I drive to a church and sit in the parking lot and drive away. I know I'm forgiven. I know that. I just... I give Him everything I've got, and I never once thought He liked it."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Marcus has just handed John the hardest thing he carries. What does John say?',
        options: [
          {
            label: '"You ever met a dad who didn\'t love the crayon drawing?" — then open Romans 12 and Ephesians 2 with him.',
            light: 30,
            p: [
              `John opens his worn Bible on the table between the coffee cups. Ephesians two first: by grace, through faith, a gift, not of works. "That's the foundation. You didn't earn it, and you can't." Then Romans twelve: present your bodies a living sacrifice, holy, *acceptable to God.* "And then you lay your life down. Not to pay Him back. Because you're His son, and sons bring their dad what they made."`,
              `Marcus reads it twice. "Acceptable," he says. Like he's never seen the word before.`,
            ],
          },
          {
            label: 'Tell him about the purse he once stole — make sure Marcus knows he\'s not alone.',
            light: 15,
            p: [
              `John hasn't stolen a purse, but he tells Marcus the worst thing he's done, which isn't nothing. Marcus laughs a little. It helps. Being known always helps. But the knot in Marcus's chest is about the Father, not about John, and they both feel it still sitting there.`,
              `So John opens his Bible to Romans twelve, and they read it together.`,
            ],
          },
          {
            label: 'Say, "Bro, you just need to pray more."',
            light: 5,
            p: [
              `It comes out before John thinks. Marcus nods politely, the way people do when a door has just closed. *More* is the one thing Marcus has never been short of.`,
              `John winces, and tries again. "No — I'm sorry. That's not it. You've been praying more for eight years. Can I show you something?" He opens to Romans twelve. Grace is patient with clumsy brothers too.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Friday afternoon, Harvest Basket Market on West Street. John has a list in his pocket in his own handwriting. The last line says: *Enough for three, just in case.*`,
          `In aisle seven, a contractor named Dale is shouting at a stock boy over a spilled display, and then, just as suddenly, sitting down on a pallet with his face in his hands. His son Michael is in the ICU after a motorcycle wreck on Kellogg. John kneels on the linoleum and prays with him.`,
          `In the soup aisle, an old man in a faded seed-company cap is counting coins. His name is Walt Pruitt; he's a retired shop teacher with no car. John buys his groceries. Walt squints at him. "You one of those Jesus fellas?" "Yes, sir. He was a Jewish carpenter, you know." Walt grunts. "Huh."`,
          `And in the parking lot, as the sun goes orange behind the grain elevators to the west, the stock boy from aisle seven is waiting by John's Honda. It's Tyler — one of the two boys from under the bridge.`,
          `"I'm sorry about the old man," Tyler says fast. "Cutter wants me to prove I'm in. Saturday night. He wants the code to the back door of the Mission. My grandma volunteers there. She knows it. He said if I don't..." He doesn't finish. "He said things about my grandma."`,
          `The sun touches the horizon. John's Sabbath is beginning.`,
        ],
      },
      {
        k: 'battle',
        p: [
          `John feels it — a thin, reasonable-sounding tower rising in the orange light. It even quotes Scripture. That's how you know it's clever.`,
        ],
        foe: 'The Tower of Holy-Sounding Delay',
        lie: '"Your Sabbath is starting. Remember it, keep it holy. This can wait until it\'s over."',
        prompt: 'Which sword does John draw?',
        cards: [
          {
            ref: 'Matthew 12:12',
            text: '"Of how much more value then is a man than a sheep? Therefore it is lawful to do good on the Sabbath."',
            tier: 1,
            why: 'The lie used the Sabbath against a frightened boy. Yeshua answered that exact lie Himself: it is lawful to do good on the Sabbath. A boy and his grandmother are worth more than a sheep in a ditch. This verse is the Lord of the Sabbath speaking.',
          },
          {
            ref: 'Mark 2:27',
            text: '"And He said to them, \'The Sabbath was made for man, and not man for the Sabbath.\'"',
            tier: 2,
            why: 'Very strong — the Sabbath is a gift for people, not a cage. It knocks the tower sideways. Matthew 12:12 goes one step further and says plainly that doing good on the Sabbath is lawful, which is exactly what this moment needs.',
          },
          {
            ref: 'Proverbs 3:27',
            text: '"Do not withhold good from those to whom it is due, When it is in the power of your hand to do so."',
            tier: 3,
            why: 'True, and it pushes John to act. But it doesn\'t answer the lie\'s twist about the Sabbath. A lie that quotes Scripture is best answered by the Lord\'s own word on that very subject.',
          },
          {
            ref: 'Exodus 20:8',
            text: '"Remember the Sabbath day, to keep it holy."',
            tier: 4,
            why: 'This is a holy command, and John keeps it gladly. But here it\'s the very verse the lie was bending. Swung back at the tower, it agrees with the tower. Scripture must be rightly divided.',
          },
        ],
        after: [
          `The tower falls flat, like a cardboard sign in the wind. John puts his hand on Tyler's shoulder. "Hey. You did the right thing telling me. Give me your number. Don't go anywhere alone. And tell your grandma what you told me."`,
          `Then he drives home through the sundown, prays the whole way, and sets three plates.`,
          `Marcus comes. Earl comes too, in a plaid shirt from the Mission closet, his beard combed. John lights the candles on his mother's quilt. Bread, soup, the good grape juice. "You can't have a Sabbath supper without a guest," Ann always said. John has two.`,
          `Around nine, Dale texts: *Michael squeezed Linda's hand.* Earl laughs out loud and plays a few bars on the harmonica, right there at the table.`,
          `That night John writes a second line under the first:`,
          `*And some burn all night long for sons who wandered far.*`,
        ],
      },
    ],

    // ───────────────────────────── MARCUS
    marcus: [
      {
        k: 'scene',
        p: [
          `Tuesday morning, Daybreak Coffee Co. Marcus got here first and took the window table, the one where he can see the door. Old habit.`,
          `John comes in with a cup that has something written on the sleeve. They talk about Earl, and the Mission. And then, because John just sits there being easy to talk to, Marcus says the thing.`,
          `"When I was sixteen, I took a lady's purse at the bus station. To eat. She was old. She cried." His hands are flat on the table. "Some Sundays I drive to a church and sit in the lot and drive away. I know I'm forgiven. I give Him everything. I just never once thought He *liked* it."`,
        ],
      },
      {
        k: 'battle',
        p: [
          `The moment the words leave his mouth, Marcus feels the old tower lean over the table. It's been standing over him since that bus station. It doesn't shout. It sighs, like it's disappointed in him.`,
        ],
        foe: 'The Tower of the Rejected Gift',
        lie: '"Everything you bring Him is dirty. The Father could never be pleased with you."',
        prompt: 'John is turning pages. Which sword does Marcus take up?',
        cards: [
          {
            ref: 'Romans 12:1',
            text: '"I beseech you therefore, brethren, by the mercies of God, that you present your bodies a living sacrifice, holy, acceptable to God, which is your reasonable service."',
            tier: 1,
            why: 'The lie said his offering could never please the Father. This verse calls the offered life "holy, acceptable to God" — offered *by the mercies of God*, not to earn them. It answers both the shame and the doubt in one stroke.',
          },
          {
            ref: 'Hebrews 13:16',
            text: '"But do not forget to do good and to share, for with such sacrifices God is well pleased."',
            tier: 2,
            why: 'A wonderful word — God is *well pleased* with good done and shared. Very close. But it speaks of deeds; Marcus\'s wound is that he thinks *he himself* is unacceptable. Romans 12:1 lays the whole person on the altar and calls it holy.',
          },
          {
            ref: 'Ephesians 2:8–9',
            text: '"For by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, lest anyone should boast."',
            tier: 3,
            why: 'The foundation of everything, and Marcus needs it under his feet. But he already believes he\'s saved by grace. His question is what comes after: does the Father welcome the life he lays down? That\'s Romans 12.',
          },
          {
            ref: 'Lamentations 3:22–23',
            text: '"Through the LORD\'s mercies we are not consumed, Because His compassions fail not. They are new every morning; Great is Your faithfulness."',
            tier: 4,
            why: 'Precious — it\'s even written on John\'s cup sleeve this morning. But it speaks of God\'s mercy toward us, and Marcus already trusts that. It doesn\'t touch the lie that his offering is rejected.',
          },
        ],
        after: [
          `"Acceptable," Marcus says, reading it twice. "To God."`,
          `"You ever met a dad who didn't love the crayon drawing?" John says. Marcus laughs, and it catches in his throat, and he looks out the window so nobody sees. The tower is a pile of gray stones on Douglas Avenue that no one walking to work will ever notice.`,
          `Then Marcus leans in. "There's something you need to know. There's a guy named Cutter. He recruits kids like Tyler. Gives them a family. A crew. Belonging." He pauses. "I knew him. A long time ago."`,
          `He doesn't say more. Not yet.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'John invites Marcus to two things: Sabbath supper Friday, and Wellspring Chapel on Sunday. What does Marcus say?',
        options: [
          {
            label: '"Friday, yes. Sunday... I\'ll try." (An honest answer.)',
            light: 30,
            p: [
              `"Friday, yes. Sunday, I'll try." John nods like that's the best answer anyone ever gave him. It is an honest one, and the Father loves honest ones.`,
            ],
          },
          {
            label: '"Yes to both," — even though he knows he\'ll probably sit in the parking lot again.',
            light: 10,
            p: [
              `"Yes. Both." John looks at him a second too long, and Marcus knows he knows. "Okay," John says. "I'll save you a seat either way." Somehow that's harder to hear than if he'd called him out.`,
            ],
          },
        ],
      },
      {
        k: 'scene',
        p: [
          `Friday at sundown, Marcus climbs the stairs off 13th Street with Earl behind him, combed and proud in a plaid shirt from the Mission closet. John has set three plates. He lights two candles on a quilt his mother made.`,
          `It is the first Sabbath supper Marcus has ever eaten. Earl plays harmonica between the soup and the bread. Somewhere in there, Marcus realizes he hasn't checked the door once.`,
          `At 11:47 John's phone buzzes. Tyler. *Saturday. 10pm. Under the Keeper. Cutter will be there.*`,
          `Marcus reads it, and something in him goes very still. Cutter. Under the Keeper. Under *their* bridge.`,
          `"We go together," he says. "After your Sabbath ends."`,
        ],
      },
    ],

    // ───────────────────────────── CALEB
    caleb: [
      {
        k: 'scene',
        p: [
          `Tuesday, 7:10 a.m., Daybreak Coffee Co. The rush hasn't started yet. A young man with dark hair and a guitar-player's calluses comes in and orders a plain coffee. He has the look of someone who prayed before he left the house.`,
          `Caleb has been writing on cup sleeves for four days. Mostly to himself. Nobody has said anything. He picks up the Sharpie and waits, the way you wait for a calf to stand up on its own.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'What does Caleb write on this stranger\'s cup sleeve?',
        options: [
          {
            label: '*Lam. 3:22–23* — the mercies that are new every morning.',
            light: 30,
            p: [
              `He writes *Lam. 3:22–23* in his neat farm-boy capitals and hands it over without a word. The young man turns the cup around, reads it, and smiles at Caleb like they're in on the same secret.`,
              `Caleb doesn't know it yet, but this is the most important sleeve he will ever write. It will turn out to be the hinge of a whole story: the place where valleys turn into still waters. Twenty-two, twenty-three.`,
            ],
          },
          {
            label: '*Have a blessed day!* with a smiley face.',
            light: 15,
            p: [
              `*Have a blessed day!* and a smiley face. The young man smiles politely. It's kind. It's fine. But Caleb's hand hovers over the next cup, and for the next customer he writes a verse instead. It feels truer.`,
            ],
          },
          {
            label: 'Nothing. Who is he to write on people\'s cups?',
            light: 5,
            p: [
              `He hands the cup over blank. The young man says thanks and goes to the window table, where another young man is waiting. Caleb watches them talk, and wishes he'd written something. Tomorrow, he tells himself.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `At the window table, the two young men are leaning over an open Bible between their cups. One of them, the lean one, looks like he's about to cry. Caleb wipes the counter that is already clean.`,
          `And over the counter a tower rises, small and sneering. Not every tower is big. Some just stand there and make you feel small.`,
        ],
        foe: 'The Tower of Small Things',
        lie: '"A Sharpie on a cup sleeve? That\'s nothing. Little things don\'t matter to God."',
        prompt: 'Which sword does Caleb draw?',
        cards: [
          {
            ref: 'Matthew 10:42',
            text: '"And whoever gives one of these little ones only a cup of cold water in the name of a disciple, assuredly, I say to you, he shall by no means lose his reward."',
            tier: 1,
            why: 'The lie mocked a cup. Yeshua Himself talked about a cup — *only* a cup of cold water — and said it would never be forgotten. It answers the lie in its own language: small things given in His name are seen and rewarded.',
          },
          {
            ref: 'Zechariah 4:10',
            text: '"For who has despised the day of small things?"',
            tier: 2,
            why: 'A sharp, direct answer: don\'t despise small beginnings. Very strong. But Matthew 10:42 is even closer — it\'s the Lord promising that a cup given in His name is never wasted.',
          },
          {
            ref: 'Luke 16:10',
            text: '"He who is faithful in what is least is faithful also in much; and he who is unjust in what is least is unjust also in much."',
            tier: 3,
            why: 'True — faithfulness in little things matters. But it\'s mostly about character being tested in small things, not about whether small kindnesses count with God.',
          },
          {
            ref: 'Galatians 6:9',
            text: '"And let us not grow weary while doing good, for in due season we shall reap if we do not lose heart."',
            tier: 4,
            why: 'A good word for keeping on, and Caleb will need it. But the lie wasn\'t "you\'re tired." It was "this is too small to matter." This blade swings past it.',
          },
        ],
        after: [
          `The little tower tips over like a stack of empty cups. Caleb caps the Sharpie, and he's smiling, and he doesn't know why.`,
          `When the two young men leave, the one with the guitar calluses lifts his cup toward the counter like a toast. Caleb nods back.`,
          `He doesn't know their names. He doesn't know he's already in their story. That's all right. He will.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `Friday night in the studio, the hot plate ticks as it cools. Caleb sits in the lawn chair with his Bible and reads Lamentations 3 all the way through, because he's curious why he wrote it.`,
          `It starts dark. *He has led me and made me walk in darkness.* And then, right in the middle, the turn: *Through the LORD's mercies we are not consumed.*`,
          `He sits with that a long time. Somewhere across the river, three people are eating a Sabbath supper by candlelight. He'll be at that table soon. I have the chair picked out.`,
        ],
      },
    ],

    // ───────────────────────────── DANIEL
    daniel: [
      {
        k: 'scene',
        p: [
          `Meridian Aeronautics, South Meridian. Wednesday. The plant is a hangar the size of a small town, and the air hums with compressors. Daniel is checking the tolerances on a wing spar — thousandths of an inch. Get it wrong, and something falls out of the sky. He doesn't get it wrong.`,
          `At lunch he eats in his car with a sandwich and his notebook. *QUESTIONS (vol. 4)*, page 31: *Why does God feel close to my grandmother and not to me?*`,
          `A coworker taps on his window. "Hey, Kim. You go to church?" Daniel hesitates. "I... used to."`,
        ],
      },
      {
        k: 'choice',
        prompt: 'The coworker is waiting. He looks like he actually wants to know. What does Daniel say?',
        options: [
          {
            label: 'Tell him the truth: "I believe. I\'m struggling to feel it right now."',
            light: 30,
            p: [
              `"I believe," Daniel says. "I'm just... struggling to feel it right now." The coworker nods slowly. "Yeah. Me too, man. My wife's been dragging me." They talk for ten minutes. It's the most honest conversation Daniel has had at work in two years.`,
            ],
          },
          {
            label: 'Give him a short theology lecture on the history of the church.',
            light: 10,
            p: [
              `Daniel gives an excellent seven-minute summary of the Reformation. The coworker's eyes glaze. "Cool, cool." He leaves. Daniel sits there feeling smart and lonely at the same time, which is a very particular feeling.`,
            ],
          },
          {
            label: 'Shrug and say, "Not really my thing anymore."',
            light: 5,
            p: [
              `"Not really my thing anymore." The coworker shrugs and goes. Daniel stares at the notebook in his lap. It isn't true, and he knows it isn't true, and something in him is sad that it came out so easily.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `That night the library-tower over his apartment has a new room. Doubt has moved in, and it has brought furniture.`,
        ],
        foe: 'The Tower of Doubt',
        lie: '"If you really believed, you wouldn\'t doubt. Your questions prove you were never really His."',
        prompt: 'Which sword does Daniel draw?',
        cards: [
          {
            ref: 'Mark 9:24',
            text: '"Immediately the father of the child cried out and said with tears, \'Lord, I believe; help my unbelief!\'"',
            tier: 1,
            why: 'The lie said doubt disqualifies you. But this father brought his belief *and* his unbelief to Yeshua in the same breath — and Yeshua healed his son. Honest doubt brought to Him is a prayer, not a disqualification.',
          },
          {
            ref: 'Psalm 42:11',
            text: '"Why are you cast down, O my soul? And why are you disquieted within me? Hope in God; For I shall yet praise Him, The help of my countenance and my God."',
            tier: 2,
            why: 'Strong — the psalmist talks back to his own downcast soul and chooses hope. It shows doubt and faith can live in one heart. But Mark 9:24 is the very cry Daniel needs to pray, word for word.',
          },
          {
            ref: 'James 1:5',
            text: '"If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him."',
            tier: 3,
            why: 'Good for a man of questions: God gives wisdom without reproach. But Daniel\'s problem isn\'t a lack of answers. It\'s fear that his doubts make him a fraud.',
          },
          {
            ref: 'Psalm 13:1',
            text: '"How long, O LORD? Will You forget me forever? How long will You hide Your face from me?"',
            tier: 4,
            why: 'An honest, holy lament — it\'s good to know the Bible has room for Daniel\'s feelings. But on its own, this card echoes the lie instead of cutting it. (Read to the end of Psalm 13, though. It turns.)',
          },
        ],
        after: [
          `"Lord, I believe," Daniel says out loud, in his kitchen, feeling foolish and not caring. "Help my unbelief."`,
          `The new room in the tower goes dark and quiet, and the furniture is gone. The crack of light from last week runs a little higher up the wall.`,
        ],
      },
      {
        k: 'scene',
        p: [
          `He writes it at the top of a fresh page: *Lord, I believe; help my unbelief. — Mark 9:24.* Underneath, he writes the Greek: *pisteuō; boēthei mou tē apistia.* Then, because he's Daniel, the Hebrew equivalent in the margin.`,
          `It's the first page in four notebooks that isn't a question. It's an answer he gave Someone.`,
        ],
      },
    ],

    // ───────────────────────────── RONNIE
    ronnie: [
      {
        k: 'scene',
        p: [
          `Thursday night, a garage on the south side that smells like gasoline and old pizza. Cutter is sitting on an overturned bucket. He's thin and pale, with a shaved head and a long scar that runs from his left ear down to his jaw. He doesn't raise his voice. He never has to.`,
          `"Tyler wants in," he says. "He can prove it. His grandma volunteers at Harbor Light. She knows the code to the back door. Mission keeps a cash box." He looks at Ronnie. "Saturday night, ten. Under the Keeper. You bring him. And you make sure he doesn't change his mind."`,
          `Dex laughs from the corner. Ronnie nods, because that's what Ronnie does.`,
          `The coat on his shoulders feels heavier than it did last week.`,
        ],
      },
      {
        k: 'choice',
        prompt: 'Later, Ronnie sees Tyler stocking shelves at Harvest Basket Market. The kid looks scared to death. What does Ronnie do?',
        options: [
          {
            label: 'Walk past without saying anything — but leave the door of his own heart cracked.',
            light: 20,
            p: [
              `He walks past. But he slows down by the soup aisle and watches the kid's hands shake as he stacks cans. Ronnie remembers being fifteen and wanting somebody to tell him he didn't have to.`,
            ],
          },
          {
            label: 'Tell Tyler, quiet: "You don\'t have to do this, man."',
            light: 30,
            p: [
              `It comes out low, almost a growl. "You don't have to do this, man." Tyler stares at him. Ronnie walks away fast before anybody sees. His heart is pounding like after a goal-line stand. He has no idea where that came from.`,
              `I do.`,
            ],
          },
          {
            label: 'Remind Tyler what Cutter said. Saturday, ten.',
            light: 5,
            p: [
              `"Saturday. Ten." Tyler nods without looking up. Ronnie leaves the store, and in the parking lot he sits in the car for a while without starting it. The coat is so heavy tonight.`,
            ],
          },
        ],
      },
      {
        k: 'battle',
        p: [
          `Friday night, Ronnie sits on his bed on the north side. His mother is watching a game show in the next room. He has the red cap in his hands, turning it around and around.`,
          `The tower over his life isn't tall. It's wide, like a fence, and the crew is painted all over it.`,
        ],
        foe: 'The Fence of the Crew',
        lie: '"The crew is all you\'ve got. They\'re your family. Do what they say."',
        prompt: 'Ronnie can\'t hold a sword yet. Which word does the Father lay down beside him tonight?',
        cards: [
          {
            ref: 'Proverbs 18:24',
            text: '"A man who has friends must himself be friendly, But there is a friend who sticks closer than a brother."',
            tier: 1,
            why: 'The lie said the crew is all he has. This verse says there is a Friend who sticks closer than a brother — closer than any crew. It doesn\'t just say "leave them"; it offers a better belonging.',
          },
          {
            ref: 'Proverbs 1:10',
            text: '"My son, if sinners entice you, Do not consent."',
            tier: 2,
            why: 'Sharp and right — don\'t go along. It\'s exactly what Ronnie should do. But the lie\'s hook is loneliness ("they\'re all you\'ve got"), and Proverbs 18:24 answers the loneliness with a Friend.',
          },
          {
            ref: 'Psalm 27:10',
            text: '"When my father and my mother forsake me, Then the LORD will take care of me."',
            tier: 3,
            why: 'A tender word for a young man who\'s been left. It\'s close. But it speaks of family that leaves, and the lie is about a "family" that holds on too tight.',
          },
          {
            ref: 'Proverbs 13:20',
            text: '"He who walks with wise men will be wise, But the companion of fools will be destroyed."',
            tier: 4,
            why: 'True as a warning, and someday Ronnie will walk with wise men. But tonight he only hears "you\'re a fool," and a man with a heavy coat already knows that. It pushes without pulling.',
          },
        ],
        after: [
          `Ronnie lies back on the bed. *A friend who sticks closer than a brother.* He doesn't know any friend like that. He wonders what it would feel like.`,
          `Tomorrow night he's supposed to bring Tyler to the bridge. He's going to do it. He doesn't know how not to.`,
          `But he sets the red cap on the nightstand, gently, the way you set down something you might need to give back.`,
        ],
      },
    ],
  },
};
