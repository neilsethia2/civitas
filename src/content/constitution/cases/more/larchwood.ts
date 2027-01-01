import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, school and council. The law and the judgments cited are real. */
export const LARCHWOOD = shortCase({
  id: "larchwood", jurisdiction: "uk", court: "High Court of Justice, King's Bench Division, Administrative Court",
  title: "R (Nowak and others) v Westmere County Council", short: "The promise at Larchwood", number: "AC-2025-BHM-000092", heard: "May 2025",
  area: "Broken promises, fairness, disability", minutes: 25, difficulty: "Demanding",
  question: "A council told twenty-four families that their children's school would stay open until the youngest had left. Five years later it's closing it. Is a promise like that worth anything in court?",
  intro: [
    "Larchwood is a special school with a hydrotherapy pool and twenty-four pupils, none of whom can walk. In 2020 Westmere County Council wanted to shut its other special school and needed the Larchwood parents not to object. It wrote to each of them. Larchwood would stay open, the letter said, until the youngest child now on the roll had left.",
    "The youngest is called Piotr Nowak. He's eight, and he'll be there until 2036.",
    "In January 2025 the council decided to close Larchwood in the summer. The pool needs £1.9 million spent on it. The parents have come with the letter.",
  ],
  names: { petitioner: "the families", respondent: "the council", petitionerCounsel: "Mr Finbar Quill KC", respondentCounsel: "Ms Serena Blythe" },
  calls: { petitioner: "Counsel for the families", respondent: "Counsel for the council", allow: "Claim allowed", part: "Claim allowed in part", dismiss: "Claim dismissed", judgment: "Approved judgment" },
  parties: [
    { name: "Piotr Nowak and others", about: "Six pupils, who bring the claim through their parents." },
    { name: "Westmere County Council", about: "Overspent on special needs by £31 million." },
  ],
  chronology: [
    { when: "March 2020", what: "The council proposes to close its other special school, Fairmead." },
    { when: "18 May 2020", what: "The letter goes to the parents of all twenty-four Larchwood pupils." },
    { when: "July 2020", what: "Fairmead closes. The Larchwood parents don't object." },
    { when: "October 2024", what: "A survey finds that the pool needs £1.9 million." },
    { when: "21 January 2025", what: "The cabinet decides to close Larchwood in July." },
  ],
  documents: [
    doc("d1", "Letter to parents", "Director of Children's Services, Westmere", "18 May 2020", [
      "I know that some of you are worried that what is happening at Fairmead might one day happen at Larchwood.",
      "I want to give you my word that it will not. Larchwood will remain open, with its pool, until the youngest child now on the roll has left.",
      "With that assurance I hope you will feel able to support the council's plans for Fairmead.",
    ]),
    doc("d2", "Cabinet report", "Westmere County Council", "21 January 2025", [
      "The pool requires capital works of £1.9 million. The annual cost per pupil at Larchwood is £68,000 against a county average of £41,000.",
      "Each pupil will be offered a place at Ashdown, which opened in 2023. Ashdown does not have a pool. Sessions will be bought at a leisure centre 11 miles away.",
      "Members should note that a letter was sent to parents in 2020. Officers do not consider it to be binding.",
    ]),
    doc("d3", "Statement of Agnieszka Nowak", "Piotr's mother", "3 March 2025", [
      "We had a place for him at a school in Shropshire, where my sister is. We gave it up because of the letter. I still have it on the fridge.",
      "In the water he can move his legs by himself. It's the only time he can.",
    ]),
    doc("d4", "Report of a consultant paediatrician", "Dr Imogen Frayne", "20 February 2025", [
      "For 17 of the 24 pupils regular hydrotherapy is an important part of treatment. A break of several months is likely to cause loss of movement, which may not return.",
      "A leisure centre pool is usually kept at 28 degrees. These children need 34.",
    ]),
    doc("d5", "Minutes of a meeting of directors", "Westmere County Council", "11 May 2020", [
      "Concern that Larchwood parents will join the Fairmead campaign. Action: letter from DCS offering reassurance. Legal to check wording.",
      "Legal's comment: this reads as a firm commitment. Is that what we want? DCS: yes, it has to be or they won't believe it.",
    ], { look: "typed", note: "Disclosed in these proceedings" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "It's as plain as a promise gets", "I want to give you my word. It doesn't say we hope, or for the time being, or subject to budget. {court}, the council's own lawyer asked if they really meant it, and they said yes.", "clear|plain|my word|unambiguous|firm|no condition*|unqualified|commitment|lawyer|legal|letter says|until the youngest", "The letter was clear and carried no conditions. A ruling for the council had to get round that."),
      arg("p2", "They were only twenty-four, and they acted on it", "This wasn't a manifesto. It was a letter to two dozen families, to get something from them, and the council got it. Mrs Nowak gave up a place in Shropshire.", "twenty four|24|few|small group|relied|reliance|shropshire|gave up|acted on|fairmead|in return|bargain|kept quiet", "It was made to a small group in return for something, and they relied on it. That's what puts this near Coughlan."),
      arg("p3", "It can't be put right afterwards", "If Piotr loses the use of his legs in the water, nobody gets them back with an apology in 2027.", "movement|legs|pool|hydrotherapy|medical|doctor|frayne|34|28|harm|permanent|irrevers*|health", "The medical evidence is that the harm could be permanent. It had to be weighed."),
    ],
    respondent: [
      arg("r1", "A council can't tie its own hands until 2036", "Circumstances change. There's a pool that wants nearly two million pounds and a debt of thirty-one. The council has hundreds of other disabled children, and they were never sent a letter.", "change*|circumstances|31 million|1.9|money|budget|other children|fetter|tie|future|debt|cost|2036", "Councils have to be able to respond to change, and other children need the money too. It had to be answered."),
      arg("r2", "Bancoult shows how high the bar is", "A minister told the Chagos Islanders that they might go home, and the House of Lords wouldn't hold the government to it. Courts are slow to turn letters into law, and they should be.", "bancoult|high bar|slow|chagos|policy|not binding|strict|rare|clear and unambiguous|exceptional", "Bancoult set a high bar. The judgment needed to say on which side of it this falls."),
      arg("r3", "Nobody is being abandoned", "There's a place for every one of them at a new school. There's money for swimming. It isn't the same, and it isn't nothing.", "ashdown|new school|place for|alternative|leisure|swimming|offered|other provision|not abandoned|sessions", "The council has offered something in place of the school. Whether that's good enough had to be decided."),
    ],
  },
  provisions: split("uk-psed uk-sca-29 uk-sca-29a uk-sca-31 uk-art8 uk-hw137"), own: [],
  precedents: split("coughlan bancoult bracking gchq unison"),
  form: "written", examination: "The evidence is written. You may put five questions to the council's director and to the doctor.",
  people: [{ id: "harte", name: "Lorna Harte", who: "Director of Children's Services since 2022. She didn't write the letter." }, { id: "frayne", name: "Dr Imogen Frayne", who: "Consultant paediatrician." }],
  questions: [
    ask("q1", "harte", "The letter", "Did the cabinet see the letter before it voted?", "It was mentioned in the report. It wasn't attached. One member asked what it said and I told her that it was a letter of reassurance.", "cabinet|see|saw|letter|before|vote*|attached|members"),
    ask("q2", "harte", "The pool", "Did anyone look at other ways to pay for the pool?", "There's a national fund for school buildings. The deadline was in November. We missed it, because the post was vacant.", "other ways|pay|fund*|grant|pool|options|money"),
    ask("q3", "harte", "The pool", "Could the school stay open without the major works?", "For a while. The survey says the pool is safe for perhaps two years with £140,000 of repairs.", "stay open|without|major|repairs|how long|safe|two years|temporary"),
    ask("q4", "harte", "Ashdown", "What temperature is the leisure centre pool?", "Twenty-eight. They've said they can warm it up on Mondays if we give them the weekend to do it.", "temperature|warm|leisure|28|pool|hot"),
    ask("q5", "harte", "The assessment", "Was there an assessment of the effect on these twenty-four children?", "There was one for the county's special needs plan as a whole. It doesn't deal with Larchwood by name.", "assessment|effect|equality|impact|these children|considered"),
    ask("q6", "frayne", "The children", "What happens to a child like Piotr if the sessions stop for a term?", "He'd stiffen. Some of it would come back. In my experience, at his age, not all of it would.", "stop|term|happens|piotr|break|gap|effect"),
    ask("q7", "frayne", "The children", "Would one warm session a week at the leisure centre be enough?", "For the older ones it might do. The younger ones have three a week now and need them.", "one session|once a week|enough|monday|leisure|alternative"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr Quill, must Westmere keep a school open for one boy in 2036?", "It said it would, {court}. But I see the picture that's being painted. By then there'd be three or four children. If the council came back in 2032 with a proper plan, this court would listen to it very differently.", "2036|one boy|one child|how long|last|must"),
      say("h2", "What about the disabled children who never got a letter?", "They have a claim on the council's money and I don't deny it. What they haven't got is its word. That's the only thing that I'm relying on, and it ought to be worth something.", "other*|disabled children|never got|letter|hundreds|fair"),
    ],
    respondent: [
      say("h3", "Ms Blythe, your client's lawyer said that it read as a firm commitment. Was she right?", "She was right about how it read, {court}. I can't say that it was vague. My case is that even a clear promise can be outweighed, and that thirty-one million pounds is heavy.", "lawyer|firm|commitment|clear|read|right|vague"),
      say("h4", "Did the cabinet weigh the promise, or did it just mention it?", "The report told them that it wasn't binding. I accept that's not the same as telling them what it said. If that's a fault, it can be cured by asking them again.", "cabinet|weigh*|mention*|binding|report|consider*"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr Quill, Parliament can't bind its successors. Why should a county council?", "not parliament|fair*|abuse of power|promise*|unless|good reason|overrid*|small|coughlan|weigh*|justif*", "So it can change its mind, but it needs a good enough reason and the court decides if it is. That's Coughlan, as I understand it.", "I know that they're disappointed. I asked about the principle.", "I'll go back to Coughlan for the answer."),
      grill("How is this different from Bancoult?", "clear|unambiguous|considering|feasib*|small|letter|individual*|policy|defence|my word|no defence|specific", "That was a minister thinking aloud, and this was a letter to a named family. I can see the gap.", "It's a House of Lords decision against you. You'll have to do better than sympathy.", "I'll compare the words for myself."),
      grill("Two million pounds. Where do I tell them to find it?", "140,000|two years|repairs|fund|grant|not for the court|their choice|council's|time|november|bid", "They needn't find it this year. A hundred and forty thousand would buy some time, and there's a fund they forgot to apply to.", "You say that the promise matters. So does the money.", "There was evidence about repairs. I'd have welcomed some help with it."),
    ],
    respondent: [
      grill("Ms Blythe, what was the letter for?", "fairmead|reassur*|support|object*|campaign|accept|get them|persuade|honest|stop them", "To keep them quiet about Fairmead. It worked, too. Thank you for not dressing it up.", "That's what it says. I asked what it was for.", "The minutes say what it was for."),
      grill("How do you put a price on a child losing the use of his legs in water?", "can't|cannot|weigh|other children|limited|accept|serious|medical|alternative|ashdown|monday|sessions|no price", "You can't, and you've other children to think about who have needs of their own. It's a hard answer, and it's an honest one.", "I've got the budget, Ms Blythe. I asked about the boy.", "I didn't expect an easy answer. I did expect one."),
      grill("If I said that the cabinet has to look at this again with the letter in front of it, could you complain?", "no|accept|could not|reasonable|reconsider|fresh|time|july|same|fair|cured|prefer", "Not very loudly. I'll bear it in mind.", "That's why you'd rather win. I asked if you could complain.", "I'll assume that you couldn't."),
    ],
  },
  issues: [
    issue("i1", "Was it a promise of the kind that a court will take seriously?", "promise|letter|kind|seriously|clear|expectation|assurance|binding|word|commitment|rely|relied",
      { core: "uk-sca-29", fine: "uk-psed", lead: "coughlan bancoult", also: "gchq" }, "d1.1 d1.2 d1.3 d2.3 d3.1 d5.1 d5.2 q1",
      ["how clear it was :: clear|my word|plain|firm|unambiguous|no condition*|commitment", "how many people it was made to :: 24|twenty four|few|small|families|each", "what they did because of it :: gave up|shropshire|fairmead|object*|relied|acted|quiet"]),
    issue("i2", "Has the council a good enough reason to break it?", "reason|break*|justif*|outweigh*|overrid*|money|good enough|cost|fair|abuse|change* its mind|go back",
      { core: "uk-psed", fine: "uk-sca-29 uk-art8", lead: "coughlan", also: "bancoult bracking" }, "d2.1 d2.2 d3.2 d4.1 d4.2 q2 q3 q4 q5 q6 q7",
      ["the money, and other children's needs :: 31|1.9|money|million|cost|budget|other children", "what the children would lose :: pool|hydrotherapy|movement|legs|harm|treatment|34", "whether there was a cheaper way or more time :: 140|repairs|two years|fund|grant|cheaper|temporary|ashdown"]),
    issue("i3", "What should the court order, and until when?", "order|relief|quash|what should|until|remed*|reconsider|july|keep open|send back",
      { core: "uk-sca-29", fine: "uk-sca-29a uk-sca-31", lead: "", also: "coughlan bracking" }, "q1 q3",
      ["whether to hold the council to the promise or make it think again :: think again|reconsider|hold|keep|decide again|fresh|cabinet|quash", "what happens to the school in the meantime :: july|meantime|open|until|closing|september|summer"], { relief: true }),
  ],
  contradictions: [
    clash("d2.3", "d5.2", "The cabinet was told that the letter wasn't binding. When it was written the council's lawyer called it a firm commitment, and was told that it had to be."),
    clash("d2.2", "d4.2", "The report offers sessions at a leisure centre. The water is six degrees too cold for these children."),
    clash("d2.1", "q3", "The report says that the pool needs £1.9 million. £140,000 would keep it safe for two years."),
    clash("d1.2", "q1", "The letter gave the council's word. The cabinet was told that it was a letter of reassurance."),
  ],
  remedies: [
    order("quash", "Quash the decision to close Larchwood", "allow part", "follows if the council had no good enough reason, or didn't think about it properly"),
    order("declare", "Declare that the families have an enforceable expectation that the school stays open while the youngest is there", "allow", "holds the council to its word"),
    order("again", "Require the cabinet to decide again with the letter and the medical evidence in front of it", "part", "leaves the choice with the council, and makes sure that it's a real one"),
    order("fund", "Order the government to pay for the pool", "", "is an order against somebody who isn't here"),
    order("run", "Take the school out of the council's control", "", "isn't something that judicial review can do"),
    order("nothing", "Dismiss the claim", "dismiss", "goes with finding that the council's reasons are strong enough"),
  ],
  values: [
    { name: "public bodies keeping their word", any: "promise*|word|trust|honest*|keep|fair*|faith|rely|relied|letter".split("|") },
    { name: "the freedom to change course when things change", any: "change*|money|budget|other children|flexib*|future|circumstances|choice*|decide|priorit*|others".split("|") },
  ],
  learning: {
    precedents: [
      { id: "coughlan", say: "Pamela Coughlan's home stayed open for years after she won. The Court of Appeal sorted promises into kinds, and said that one made to a few people about something vital comes closest to a contract." },
      { id: "bancoult", say: "The limit. It's also one of the sadder cases in the book, and two of the five judges would have let the islanders go home." },
      { id: "bracking", say: "Worth having here because nobody told the cabinet what closing the school would do to these twenty-four children in particular." },
    ],
    readings: {
      allow: "The council gave its word to twenty-four families, in plain language, to get something that it wanted. Its own lawyer asked whether it meant it. They gave up other schools because of it. A shortage of money was foreseeable in 2020 and isn't a good enough reason now, when there's a repair that buys two years and a fund that nobody applied to.",
      part: "The promise was clear and it mattered. That doesn't mean it can never be broken. It means that the cabinet had to have it in front of them, with Dr Frayne's report, and weigh it. They were told that it was a letter of reassurance. They must decide again, and the school stays open until they have.",
      dismiss: "A council can't spend other children's money for eleven years because of one sentence in a letter. Things have changed: the pool is failing and the debt is thirty-one million. Every pupil has a place at a new school. The promise counts in the scales, and on these facts it's outweighed.",
    },
    history: [
      "English courts were slow to give promises by officials any weight. In 1948 Alfred Denning, as a young judge, held the Ministry of Pensions to a letter that it had sent to a soldier. His elders told him more than once that he'd gone too far.",
      "The phrase legitimate expectation first appears in a case of his in 1968. He said later that he'd made it up himself and hadn't got it from any European source.",
    ],
    philosophy: [
      "Kant thought that breaking a promise was wrong because it couldn't be made into a rule. If everybody did it, nobody would believe a promise, and there'd be no point in making one. The director of children's services saw the same thing from the other side. It has to be firm or they won't believe it.",
      "A public body isn't a person, though. Its money isn't its own, and the people it lets down by keeping one promise may be more than the people it lets down by breaking it. Jeremy Bentham would want to count them.",
      "The law takes a bit from each. You may break your word if you've a good enough reason, and you don't get to be the only judge of whether you have.",
    ],
    consequences: [
      "If the families win, councils will be more careful about what they put in letters. That might mean fewer promises, and truer ones.",
      "If they lose, the next director who writes I give you my word may find that people ask for it from a solicitor.",
    ],
  },
});
