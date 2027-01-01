import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and university. The law and the judgments cited are real. */
export const NAYAR = shortCase({
  id: "nayar", jurisdiction: "india", court: "High Court of Arunika at Vasantpur",
  title: "Meera Nayar and others v. Arunika State University and others", short: "Back by half past seven", number: "W.P. (C) No. 406 of 2024", heard: "April 2024",
  area: "Equality, freedom of movement", minutes: 25, difficulty: "Steady",
  question: "Women in a State university's hostel have to be in by 7.30 in the evening. Men don't have to be in at all. The university says it's keeping them safe. Is that allowed?",
  intro: [
    "Arunika State University has two hostels on the same road. At Sarojini Hostel the gate is locked at 7.30 pm and a woman who comes late has to bring a letter from her father. At Tagore Hostel, across the road, the gate doesn't have a lock.",
    "The library shuts at midnight. Meera Nayar is twenty-two and is writing a thesis on groundwater. In January she was locked out at 7.50 and spent the night at the railway station, which nobody thinks is the safest place in Vasantpur.",
    "She and eleven others say that the rule treats them like children. The university says that it would rather be sued than have to ring somebody's parents.",
  ],
  names: { petitioner: "the students", respondent: "the university", petitionerCounsel: "Ms. Ritu Deshpande", respondentCounsel: "Mr. K. Raghunath, Senior Advocate" },
  calls: { petitioner: "Counsel for the students", respondent: "Counsel for the university", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Meera Nayar and eleven others", about: "Postgraduate students, aged 21 to 26." },
    { name: "Arunika State University", about: "Set up and funded by the State, so bound by fundamental rights." },
    { name: "Warden, Sarojini Hostel", about: "Dr. Sulochana Pai. Has run it for fourteen years." },
  ],
  chronology: [
    { when: "2009", what: "The university sets the 7.30 rule after an assault near the back gate." },
    { when: "2021", what: "The library starts staying open until midnight." },
    { when: "18 January 2024", what: "Ms. Nayar is locked out." },
    { when: "2 February", what: "212 residents sign a letter asking for the same rules as the men." },
    { when: "20 February", what: "The university refuses. The petition follows." },
  ],
  documents: [
    doc("d1", "Rules of residence, Sarojini Hostel", "Arunika State University", "2009, last revised 2017", [
      "Rule 4. Residents shall be inside the hostel by 7.30 pm. The gate shall thereafter be locked.",
      "Rule 5. Late entry, on not more than two occasions a month, shall be allowed on production of a letter from the father or local guardian.",
      "Rule 11. These rules are in the interest of the safety and good name of the residents.",
    ]),
    doc("d2", "Rules of residence, Tagore Hostel", "Arunika State University", "2009, last revised 2017", [
      "Rule 4. Residents returning after 11 pm should enter their names in the register at the gate.",
      "Rule 5. Residents are requested not to disturb others.",
    ]),
    doc("d3", "Affidavit of the Registrar", "Dr. V. S. Kulkarni", "18 March 2024", [
      "I say that in 2009 a resident was assaulted near the back gate at about 9 pm and that the rule was made at the request of parents.",
      "I say that there has been no such incident since, which shows that the rule is effective.",
      "I say that 340 parents have written in support of the rule.",
      "I say that the University cannot provide security on public roads at night.",
    ]),
    doc("d4", "Affidavit of Meera Nayar", "First petitioner", "26 February 2024", [
      "I say that I was at the library until 7.35 and reached the gate at 7.50. The guard said he had no orders to open it. I sat in the ladies' waiting room at the station until six.",
      "I say that my supervisor holds his research group at 8 pm. There are nine of us. I am the only woman and the only one who has never been.",
      "I say that my father died in 2016.",
    ]),
    doc("d5", "Minutes of the hostel committee", "Arunika State University", "14 February 2024", [
      "Proposal: street lights on Hostel Road, a guard at the back gate and a shuttle from the library. Estimated cost Rs. 18 lakh a year.",
      "Resolved that the proposal be noted. Resolved that the existing timing is satisfactory and has the advantage of costing nothing.",
    ], { look: "typed" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Same road, same night", "If the road is dangerous at eight it's dangerous for the men as well. {court}, the only thing that changes when you cross it is which hostel you live in.", "men|same road|tagore|across the road|different rule*|only women|sex|equal*|article 15|discriminat*", "The men's hostel has no curfew. A ruling for the university had to explain the difference."),
      arg("p2", "They're adults", "They can vote, marry and sign a contract. They can't borrow a book after half past seven without a letter from their father. Ms. Nayar's father has been dead for eight years.", "adult*|vote|father|letter|guardian|children|choice|autonomy|decide for themselves|twenty two|grown", "The rule asks adults for a father's permission. It had to be defended or condemned."),
      arg("p3", "There was another way and it cost money", "Lights, a guard and a bus. Eighteen lakh. The committee wrote down that locking the gate has the advantage of costing nothing.", "lights|guard|shuttle|bus|18 lakh|cost*|other way|alternative|less restrictive|cheaper|proposal", "The university had a less restrictive plan and turned it down because of the cost. That needed an answer."),
    ],
    respondent: [
      arg("r1", "Something did happen", "A girl was attacked. I won't read the details. It's easy to call a rule old-fashioned if you didn't have to speak to her mother.", "2009|assault*|attack*|incident|real danger|safety|happened|risk|crime", "There was a real assault and the danger isn't imaginary. It had to be taken seriously."),
      arg("r2", "The Constitution allows special provision for women", "Article 15(3) says so in terms. The State may treat women differently in order to look after them, and that's what this is.", "15(3)|special provision|article 15|protect*|favour|benefit|allow* the state|look after", "Article 15(3) allows special provision for women. Whether this counts had to be decided."),
      arg("r3", "A hostel has to have rules", "It's four hundred people under one roof. Somebody has to decide when the gate shuts, and it's better that it's the warden and not {court}.", "hostel|rules|discipline|manage*|warden|timing*|order|administration|somebody has to|gate", "Running a hostel involves rules, and courts are slow to set gate times. That needed dealing with."),
    ],
  },
  provisions: split("in-14 in-15 in-19-1-d in-21 in-226 in-356"), own: [],
  precedents: split("garg anjitha modern-dental puttaswamy sawhney"),
  form: "written", examination: "It's a writ petition, so the evidence is on affidavit. You can direct the university and the warden to answer. You have five questions.",
  people: [{ id: "registrar", name: "Dr. V. S. Kulkarni", who: "Registrar of the university." }, { id: "warden", name: "Dr. Sulochana Pai", who: "Warden of Sarojini Hostel." }],
  questions: [
    ask("q1", "registrar", "The men", "Has there been any crime against residents of the men's hostel?", "Four robberies and a stabbing since 2009. They were all after 9 pm.", "men|tagore|crime|robber*|incident*|hostel"),
    ask("q2", "registrar", "The men", "Was a curfew considered for the men after that?", "No. It was felt that they wouldn't accept it.", "curfew|considered|same|men|why not|rule for"),
    ask("q3", "registrar", "The parents", "How were the 340 letters from parents collected?", "We sent out a form with the fee receipt. It had one box to tick.", "letters|parents|340|collected|how|support"),
    ask("q4", "registrar", "The plan", "Why was the plan for lights and a shuttle turned down?", "There was no budget head for it. The stadium lights were approved at the same meeting.", "lights|shuttle|plan|guard|why|turned down|cost|noted"),
    ask("q5", "warden", "The gate", "How often are women locked out?", "It happens most weeks. I let them in when I'm awake. I'm not supposed to.", "how often|locked out|late|how many|happens"),
    ask("q6", "warden", "The gate", "Where do they go if they can't get in?", "Friends, if they have one in town. The station. One of them slept in the chemistry lab.", "where|go|locked out|station|can't get in"),
    ask("q7", "warden", "The rule", "Does the rule make them safer, in your view?", "Inside, yes. It doesn't do much for the one who's ten minutes late.", "safer|view|opinion|work*|help*|effective"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Deshpande, may a hostel have any closing time at all?", "Of course, {court}. Say eleven, or midnight when the library shuts, with a register after that. Say it to both hostels. We'd have nothing to come here about.", "any time|closing|at all|any rule|what time|allowed"),
      say("h2", "What would you say to the parents?", "That they're right to worry, and that their daughters are grown up. I'd show them the plan for the lights.", "parents|say to|worry|340|families"),
    ],
    respondent: [
      say("h3", "Mr. Raghunath, if the road isn't safe, why not lock up the men?", "{court2} has me there. I suppose the honest answer is that nobody rang us about the men. It doesn't make the danger to the women any less.", "men|lock up|why not|road|danger*"),
      say("h4", "Would the university accept a later time for everyone?", "I've no instructions, and I doubt that I'd get them today. If {court} were to suggest ten o'clock, with a shuttle, I don't think that the heavens would fall.", "later|accept|time|everyone|ten|compromise"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Deshpande, Article 15(3) lets the State make special provision for women. Isn't this special provision?", "for women|benefit|against|restrict*|garg|stereotyp*|not for|favour|disadvantage|protect* by|limits", "So it's meant to open doors and not to lock them. I rather like that.", "You say that it isn't equal. 15(3) is an exception to that. Why doesn't it apply?", "Anuj Garg would have helped you."),
      grill("If I strike this down and somebody is hurt next week, what then?", "lights|guard|shuttle|duty|safe road*|police|terrible|still have to|same for|men|risk|locked out", "The university would still have to make the road safe. That was always its job.", "I've read what happened to Ms. Nayar. I'm asking about the next one.", "I shall have to live with that question, and so should you."),
      grill("Why should a High Court be setting the hours of a hostel gate?", "not asking|same rule|equal*|principle|not the time|leave|university decide|men|whatever|rights", "You don't want me to pick a time. You want them to pick one for everyone. I can do that.", "I know that it's inconvenient. I asked what it's got to do with me.", "I won't be choosing the time, whatever else I do."),
    ],
    respondent: [
      grill("Mr. Raghunath, four robberies and a stabbing at the men's hostel. What did you do for them?", "nothing|register|accept|no curfew|different|concede|risk|nature of|sexual|not the same", "Nothing, or next to it. Thank you. You see how it looks.", "I asked about the men.", "You gave them a register."),
      grill("A letter from the father. What's that for?", "outdated|accept|concede|2009|local guardian|parents|trust|can't defend|drop|reconsider|tradition", "I don't think you wanted to defend that one, and I don't blame you.", "I understand about safety. How does the letter make her safe?", "I couldn't see what it was for either."),
      grill("What's wrong with the eighteen-lakh plan?", "money|budget|public road|police|not our|time|nothing wrong|accept|takes time|phased|could be done", "It costs money and the road isn't yours. Those are reasons, though not very strong ones next to a locked gate.", "I didn't ask if the gate works. I asked what's wrong with the lights.", "I don't believe there's anything wrong with it."),
    ],
  },
  issues: [
    issue("i1", "Does the rule discriminate against women, or is it special provision for them?", "discriminat*|women|men|special provision|15|sex|equal*|treated differently|stereotyp*",
      { core: "in-15 in-14", fine: "in-21", lead: "garg", also: "anjitha" }, "d1.1 d1.2 d1.3 d2.1 d2.2 d3.1 d3.3 q1 q2 q3",
      ["the different rules for the men :: men|tagore|register|other hostel|across", "whether protecting women can justify it :: protect*|safe*|special provision|15(3)|stereotyp*", "the letter from a father :: father|guardian|letter|permission|adult*"]),
    issue("i2", "Is it a reasonable limit on their freedom to come and go?", "reasonable|freedom|movement|come and go|limit|necessary|proportion*|restrict*|too early|move",
      { core: "in-19-1-d in-21", fine: "in-14", lead: "anjitha modern-dental", also: "garg puttaswamy" }, "d3.2 d3.4 d4.1 d4.2 d5.1 d5.2 q4 q5 q6 q7",
      ["the danger and whether the rule meets it :: danger*|assault|safe*|2009|risk|station|locked out", "other ways of keeping people safe :: lights|guard|shuttle|bus|alternative|18 lakh", "what it costs the students :: library|research|group|thesis|study*|night|station"]),
    issue("i3", "What should the court order?", "order|direct*|relief|what should|strike|new rule|remed*|time",
      { core: "in-226", fine: "in-15", lead: "", also: "anjitha" }, "d5.1 q4 q5",
      ["whether to set a time or leave it to the university :: leave|university|set|time|decide|same for both|own rule", "what should be done about safety :: lights|guard|shuttle|safe*|security|plan"], { relief: true }),
  ],
  contradictions: [
    clash("d3.2", "q1", "The Registrar says that there's been no incident since the rule was made. There've been four robberies and a stabbing at the hostel across the road, where there's no rule."),
    clash("d1.3", "d4.1", "The rule is for the safety of residents. It put one of them in a railway station all night."),
    clash("d3.3", "q3", "340 parents are said to support the rule. They ticked the only box on a form that came with the fees."),
    clash("d3.4", "d5.1", "The Registrar says that the university can't do anything about the road. Its own committee had a costed plan for lights and a guard."),
  ],
  remedies: [
    order("strike", "Strike down Rules 4 and 5 of the Sarojini Hostel rules", "allow", "follows from finding that they discriminate"),
    order("same", "Direct the university to make one set of rules for both hostels within four weeks", "allow part", "leaves the hours to the university and insists that they're the same"),
    order("letter", "Strike down the requirement of a father's letter, and leave the closing time to be reconsidered", "part", "removes the worst of it and lets the warden run the hostel"),
    order("lights", "Direct the university to put its plan for lights, a guard and a shuttle into effect", "allow part", "deals with the danger directly"),
    order("men", "Order that the men be locked in at 7.30 as well", "", "makes things equal by making them worse, and nobody has asked for it"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that the rule is a reasonable protection"),
  ],
  values: [
    { name: "a grown woman's right to decide where she goes", any: "adult*|freedom|choose|choice|decide|equal*|women|autonomy|dignity|free|move*".split("|") },
    { name: "the duty to keep young people in your care safe", any: "safe*|care|protect*|danger|parents|risk|responsib*|worry|harm|attack*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "garg", say: "About waitresses and a law from 1914. Justice Sinha wrote that women would be as vulnerable without State protection as by the loss of freedom because of it. It is a sentence that people on both sides of these cases like to quote." },
      { id: "anjitha", say: "The nearest case on the facts, from a High Court. It wouldn't bind this one, but it would be read with respect. Notice that it left the actual timing mostly to the college." },
      { id: "modern-dental", say: "Helpful for its four steps. The lights and the shuttle matter at the third one." },
    ],
    readings: {
      allow: "Two hostels on one road have two sets of rules, and the difference is the sex of the people inside. Article 15(3) lets the State open doors for women and doesn't let it lock them. The men have been robbed and stabbed and nobody thought of a curfew. There was a plan that would have made everyone safer, and it was noted.",
      part: "A hostel may have a closing time, and after an assault it was right to think about one. What can't stand is the father's letter and the gap between 7.30 for one side of the road and no time at all for the other. Let the university choose again, for both, with its own safety plan on the table.",
      dismiss: "The rule was made after a real attack, at the request of families, by people who would have to answer for the next one. Article 15(3) allows the State to look after women in particular. Courts aren't wardens. The letter from a father is out of date, and the university should drop it, but a closing time is the kind of thing that a hostel decides.",
    },
    history: [
      "In 1949 the Constituent Assembly put sex on the list of things that the State can't discriminate about, and then added a clause allowing special provision for women and children. Some of the women in the Assembly didn't want it. Hansa Mehta said that they had never asked for privileges. They had asked for justice.",
      "In 2015 students in Delhi started a campaign called Pinjra Tod, which means break the cage, against hostel curfews. Universities in several cities changed their rules afterwards, some because of courts and more because of the students.",
    ],
    philosophy: [
      "John Stuart Mill thought that the only good reason for controlling adults was to stop them harming others. Their own safety wasn't enough. He'd have had no time for Rule 4, though he might have asked the university why the road was dark.",
      "Martha Nussbaum asks what people are actually able to do and be. A woman with a right to use the library and a gate that shuts at 7.30 has the right and not the library.",
      "The warden isn't a villain in this. She lets them in when she's awake. Care and control can look very alike, and one way of telling them apart is to ask who was consulted.",
    ],
    consequences: [
      "If the students win, the university will have to spend something on the road or else worry more.",
      "If they lose, there'll go on being nine people in the research group and one of them will go on reading the notes.",
    ],
  },
});
