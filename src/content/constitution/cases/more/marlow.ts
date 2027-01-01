import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, commission and Act. The judgments cited are real. */
export const MARLOW = shortCase({
  id: "marlow", jurisdiction: "uk", court: "High Court of Justice, King's Bench Division, Administrative Court",
  title: "R (Marlow) v Overseas Service Compensation Commission", short: "The clause that kept judges out", number: "AC-2024-LON-003077", heard: "January 2025",
  area: "Judicial review, sovereignty of Parliament", minutes: 30, difficulty: "Hard",
  question: "An Act says that nobody may question this Commission's decisions in any court. The Commission has made a mistake about the law. Can the court say so?",
  intro: [
    "Between 1958 and 1965 about nine thousand people who worked at British bases overseas were exposed to something they weren't told about. In 2021 Parliament set up a Commission to pay them, quickly and without lawyers. Section 12 of the Act says that its decisions shall not be questioned in any court.",
    "Edwin Marlow is 86. He was a cook at one of the bases. The Commission turned him down because the Act covers people who served there, and it decided that a civilian cook hadn't served.",
    "He thinks that's wrong. The Commission says that even if it is, there's nobody he's allowed to tell.",
  ],
  names: { petitioner: "Mr Marlow", respondent: "the Commission", petitionerCounsel: "Ms Isolde Farrant KC", respondentCounsel: "Mr Gareth Penhale KC" },
  calls: { petitioner: "Counsel for Mr Marlow", respondent: "Counsel for the Commission", allow: "Claim allowed", part: "Claim allowed in part", dismiss: "Claim dismissed", judgment: "Approved judgment" },
  parties: [
    { name: "Edwin Marlow", about: "Civilian cook at Tarn Island, 1960 to 1962. He has a blood cancer." },
    { name: "Overseas Service Compensation Commission", about: "A chair and six members. None of them needs to be a lawyer." },
    { name: "Attorney General", about: "Has asked to be heard, in support of the clause." },
  ],
  chronology: [
    { when: "1960 to 1962", what: "Mr Marlow works in the canteen on Tarn Island." },
    { when: "2021", what: "The Overseas Service (Compensation) Act is passed." },
    { when: "March 2024", what: "The Commission refuses his claim." },
    { when: "May 2024", what: "It refuses to reconsider." },
    { when: "August 2024", what: "He asks the High Court for judicial review." },
  ],
  documents: [
    doc("d1", "Overseas Service (Compensation) Act 2021, extracts", "Fictional statute", "In force", [
      "Section 3(1). The Commission shall pay compensation to any person who served at a listed site during the relevant period and who suffers from a listed condition.",
      "Section 12(1). A determination of the Commission shall not be questioned in any court of law.",
      "Section 12(2). The Commission may reconsider a determination where new evidence is provided.",
    ], { note: "This Act is invented for the case." }),
    doc("d2", "Refusal letter", "The Commission", "19 March 2024", [
      "You have shown that you were at Tarn Island during the relevant period and that you have a listed condition.",
      "However, the Commission takes the view that only members of the armed forces can have served. You were employed by a contractor.",
      "This decision is final.",
    ]),
    doc("d3", "House of Lords, committee stage", "Fictional debate", "8 June 2021", [
      "Lord Ashdene asked why the Bill needed section 12 at all. The Minister said that these were elderly people, and that the last thing they needed was years in the courts. The clause was there to make payments final and not to let the Commission get the law wrong.",
      "Asked who counted as having served, the Minister said that it was meant to be read generously.",
    ]),
    doc("d4", "Commission guidance to caseworkers", "Internal", "January 2022", [
      "Served: armed forces only. Civilians employed by the Crown to be referred to the chair. Contractors to be refused.",
      "Reason: the fund is limited to £120m. Including contractors would add an estimated 1,400 claims.",
    ], { look: "typed" }),
    doc("d5", "Statement of Edwin Marlow", "Claimant", "31 July 2024", [
      "I wore a uniform. It was white. I had a number, and when the siren went I stood on the beach with everyone else and turned my back like they told us.",
      "Corporal Dent stood next to me. He got his money in 2022.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "A wrong answer about the law isn't a determination", "That's Anisminic. Nearly the same words, and the House of Lords said that they protect real decisions, and that a decision made on a mistake of law isn't one. {court}, Parliament used the old words knowing what the courts had done with them.", "anisminic|not a determination|nullity|mistake of law|error of law|old words|same words|1969|knew|1968", "Anisminic read almost the same words. A ruling for the Commission had to explain why that isn't the end of it."),
      arg("p2", "If they'd meant it, they'd have said it", "Privacy International asks for the clearest words. Parliament can find them when it wants to. It did in 2022, and it took a page. This took fourteen words.", "clear*|privacy international|2022|albania|express|a page|plain*|if parliament|detailed|short|fourteen words", "Recent clauses spell out what they exclude. This one doesn't, and it needed explaining."),
      arg("p3", "The minister said what it was for", "To make payments final. Not to let the Commission get the law wrong. Those are his words.", "minister|debate|hansard|lords|final|purpose|payments|said|promised|ashdene", "The minister told Parliament that the clause wasn't there to protect mistakes of law. It had to be considered."),
    ],
    respondent: [
      arg("r1", "Any court means any court", "It isn't a difficult sentence. If a judge can read shall not be questioned as may be questioned, then Parliament isn't sovereign, and there's no point in its passing Acts.", "any court|sovereign*|parliament|plain|words|mean what|supreme|shall not|obey|democra*", "The words look plain and Parliament is sovereign. A ruling for Mr Marlow had to answer that head on."),
      arg("r2", "The point was speed", "Two hundred claimants have died waiting. Every case that comes here takes a year and pays a lawyer. Parliament chose quick and rough over slow and perfect, and it was entitled to.", "speed|quick*|died|elderly|lawyers|delay|final*|years|slow|rough|time", "There was a good reason for the clause. It needed to be given weight."),
      arg("r3", "And the Commission was right", "Nobody says that the man who delivered the post served in the navy. Served is a service word. There's £120 million and it was meant for the people who were ordered there.", "served|contractor|civilian|armed forces|fund|120|limited|meaning|ordered|right about|navy", "The Commission's reading might be correct. The judgment had to decide what served means, if it got that far."),
    ],
  },
  provisions: split("osc-12 osc-3 uk-sca-29 uk-hra4 uk-sca-31"),
  own: [
    { id: "osc-3", name: "2021 Act, section 3", says: "The Commission shall pay any person who served at a listed site in the period and has a listed condition.", reality: "fictional" },
    { id: "osc-12", name: "2021 Act, section 12", says: "A determination of the Commission shall not be questioned in any court of law.", reality: "fictional" },
  ],
  precedents: split("anisminic privacyint albania jackson ziegler"),
  form: "written", examination: "The case is about what words mean, and it's argued on paper. You may put five questions to the Commission and to the claimant's solicitor.",
  people: [{ id: "chair", name: "Sir Alan Thewlis", who: "Chair of the Commission. A retired admiral." }, { id: "solicitor", name: "Ms Beth Crane", who: "Mr Marlow's solicitor." }],
  questions: [
    ask("q1", "chair", "The meaning", "Did you take legal advice on the meaning of served?", "We did, in 2021. The advice was that it was arguable either way, and that we were unlikely to be challenged because of section 12.", "legal advice|advice|lawyer*|meaning|served"),
    ask("q2", "chair", "The meaning", "Have any civilians been paid?", "Forty-one, all employed directly by the Crown. I looked at each of them myself.", "civilians|any|paid|crown|others|exceptions"),
    ask("q3", "chair", "The fund", "How much of the fund is left?", "£67 million. Far fewer people came forward than we'd expected. I'm afraid a good many had died.", "fund|left|money|how much|120|spent"),
    ask("q4", "chair", "Other ways", "If Mr Marlow is right, could you put it right yourselves?", "Only on new evidence. He hasn't any. He told us everything the first time.", "yourselves|reconsider*|put right|review|new evidence|other way"),
    ask("q5", "chair", "The delay", "How long does a claim take now?", "About four months. It was nearer two years at the start.", "how long|time|take|delay|months|quick*"),
    ask("q6", "solicitor", "The others", "How many contractors have been refused?", "The Commission says 318. Nineteen of them worked in the same canteen.", "how many|contractors|refused|others|same position"),
    ask("q7", "solicitor", "The claimant", "Was Mr Marlow subject to military orders?", "Yes. His contract says so. He could be confined to barracks, and he was once, for burning the porridge.", "orders|military|discipline|contract|subject|command"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms Farrant, what words would have kept me out?", "Something like the 2022 clause, {court}. It names the court, it names the errors, and it says what's left open. Whether even that should be enough is an argument for another day and a bigger building.", "what words|kept me out|enough|would have|clear*"),
      say("h2", "If I let you in, am I not doing what the minister said shouldn't happen? Years in court?", "One day in court, on one word. After that the Commission will know what served means, and three hundred people can have an answer in four months.", "years|minister|court*|delay|floodgates|what the minister"),
    ],
    respondent: [
      say("h3", "Mr Penhale, suppose the Commission had refused him because he had red hair. Could nobody say anything?", "I think that the court would find that it wasn't a determination at all. I know where {court} is going with this. I'd say that there's a line between a body doing something absurd and a body taking a view on a difficult word.", "red hair|suppose|absurd|anything|limit|bad faith|nobody"),
      say("h4", "Who checks the Commission, if it isn't the court?", "Parliament. It gets a report every year and it can change the Act. I accept that isn't much use to a man of eighty-six.", "who checks|accountab*|else|parliament|oversight|control"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms Farrant, shall not be questioned in any court. Which of those words don't you understand?", "determination|not a determination|anisminic|nullity|real|purported|mistake|law", "Determination. It's always that one. Yes, I've read Anisminic as well.", "You've told me why it's unfair. I'm asking you to read me the section.", "The word that you wanted was determination."),
      grill("Parliament is sovereign. Who am I to pick and choose?", "interpret*|intend*|intention|clear*|presum*|parliament knew|privacy|rule of law|not disobey*|meaning|read", "So you say that I'm not defying Parliament, I'm presuming that it meant well. It's an old argument and quite a good one.", "That's why you'd like me to. Tell me why I may.", "I'd have to find my own way round that."),
      grill("Was the Commission actually wrong? A contractor's cook?", "orders|uniform|confined|contract|generous*|minister|same risk|beach|served at|listed site|ordinary meaning|any person", "Uniform, orders and the same beach. And the Act says any person who served at a site. I see it.", "He was there, I know. Being there isn't what the Act says.", "I'd have liked an argument on the word itself."),
    ],
    respondent: [
      grill("Mr Penhale, the 2022 clause ran to a page. Why did this one get a sentence?", "simple|plain|no need|enough|different|short|any court|covers everything|clear|before|2021", "Because it meant everything, so it didn't need a list. It's a bold submission.", "I asked about the drafting and not the policy.", "I think that somebody was hoping nobody would notice."),
      grill("Your client was advised that it was arguable either way and that nobody could challenge it. What should I make of that?", "honest|candid|accept|arguable|still right|relevant|doesn't matter|unfortunate|parliament|had to choose", "You say that it had to choose and it chose. I'd have been happier if the second half of that advice hadn't been there.", "I'm asking about the advice, Mr Penhale.", "I'll make of it what most people would."),
      grill("If I'm against you on the clause, do you still say you were right about served?", "yes|armed forces|ordered|contractor|fund|meaning|service|crown|natural|context|limited", "So there's a second line of defence, and it's the word itself. Good. I'd rather decide it on that.", "You're back on the clause. I've left the clause.", "I'll take that as a no, though you didn't say it."),
    ],
  },
  issues: [
    issue("i1", "Does section 12 stop the court from looking at a mistake of law?", "section 12|stop*|ouster|clause|any court|jurisdiction|look at|question* in|power to hear|shut out|review at all|hear this",
      { core: "osc-12", fine: "uk-sca-29", lead: "anisminic privacyint", also: "albania jackson" }, "d1.2 d3.1 d5.1 q1 q4 q5",
      ["what determination has been held to mean :: determination|real decision|anisminic|nullity|not a decision|mistake of law", "how clear the words are :: clear*|plain*|any court|2022|express|spell*|short", "why Parliament put the clause there :: final|speed|quick*|minister|elderly|delay*|lawyers|purpose"], { fatal: true }),
    issue("i2", "Was the Commission wrong about who served?", "served|who counts|meaning|civilian|contractor|cook|wrong about|section 3|commission wrong|interpret*",
      { core: "osc-3", fine: "", lead: "", also: "anisminic" }, "d1.1 d2.1 d2.2 d3.2 d4.1 d4.2 d5.1 d5.2 q1 q2 q3 q6 q7",
      ["the word itself :: any person|served at|word|meaning|natural|ordinary|armed forces|generous*", "what Mr Marlow did there :: uniform|orders|beach|cook|contract|canteen|confined|same", "what was behind the Commission's reading :: fund|money|120|67|guidance|cost"], { fatal: true }),
    issue("i3", "If he's right, what should the court do?", "if he's right|what should|order|relief|quash|send back|pay|others|remed*|318",
      { core: "uk-sca-29", fine: "osc-3 uk-sca-31", lead: "", also: "" }, "q3 q4 q6",
      ["whether to decide his claim or send it back :: send back|commission|decide again|reconsider|quash|itself|pay him", "the others who were refused :: 318|others|contractors|nineteen|same position|guidance"], { relief: true }),
  ],
  contradictions: [
    clash("d3.2", "d4.1", "The minister said that served was to be read generously. The guidance tells caseworkers to refuse contractors without looking."),
    clash("d2.2", "q2", "The letter says that only the armed forces can have served. Forty-one civilians have been paid."),
    clash("d4.2", "q3", "The guidance leaves contractors out because the fund is limited. More than half of it hasn't been spent."),
    clash("d3.1", "q1", "The minister said that the clause wasn't there to let the Commission get the law wrong. The Commission was advised that the clause made a challenge unlikely."),
  ],
  remedies: [
    order("quash", "Quash the refusal and send the claim back to be decided on the right meaning of served", "allow", "is what a court usually does when a body has got the law wrong"),
    order("meaning", "Declare that civilians under military orders at a listed site served there", "allow part", "gives the other 318 their answer"),
    order("clause", "Declare that the court may review a mistake of law in spite of section 12", "allow part", "settles the point for next time"),
    order("pay", "Order the Commission to pay Mr Marlow £85,000", "", "decides the amount, which the Act leaves to the Commission"),
    order("strike", "Strike down section 12", "", "is something no court in the United Kingdom can do. It can only decide what the section means"),
    order("nothing", "Dismiss the claim", "dismiss", "goes with finding that the clause means what it says, or that the Commission was right"),
  ],
  values: [
    { name: "the rule of law, and someone to check those with power", any: "rule of law|check|courts|judge*|power|accountab*|mistake|law|unchecked|rights".split("|") },
    { name: "respect for what an elected Parliament has written", any: "parliament|sovereign*|elected|democra*|words|act|obey|wrote|final|said".split("|") },
  ],
  learning: {
    precedents: [
      { id: "anisminic", say: "Probably the cleverest sentence in English public law. It's been taught for fifty years both as a triumph for the rule of law and as a piece of cheek." },
      { id: "privacyint", say: "Seven justices and no agreement. Lord Carnwath went further than he had to and suggested that no clause could ever keep the High Court out completely. Lord Sumption thought that the words were plain." },
      { id: "albania", say: "What happened when Parliament learned the lesson and wrote it all down. It's the best evidence that the drafter in 2021 could have done better." },
    ],
    readings: {
      allow: "For more than fifty years courts have read these words to protect real determinations and not mistakes of law, and Parliament used them again knowing that. The minister said that the clause was for finality. Served at a site, in an Act meant to be read generously, covers a man in uniform under orders on the same beach as Corporal Dent.",
      part: "The court can look at a mistake of law, because the words aren't clear enough to stop it. But what served means at the edges is partly for the Commission, which has to apply it to thousands of people. Tell it that civilians aren't ruled out and let it decide who among them was under orders.",
      dismiss: "Any court means any court. Parliament weighed a quick, rough scheme against a slow, perfect one and chose the first, for people in their eighties. If judges won't read plain words plainly then drafters will have to write a page where a line should do. And the Commission's reading of served is a fair one in any case.",
    },
    history: [
      "Judges have disliked clauses like this since at least the seventeenth century, when Parliament began adding them to Acts to stop the King's Bench from interfering with magistrates. The judges generally found a way to interfere.",
      "In 2003 the government proposed a clause to keep courts out of asylum appeals altogether. It was so sweeping that the Lord Chief Justice made a speech against it, and it was withdrawn. The cases in your library are partly the story of what came after.",
    ],
    philosophy: [
      "A. V. Dicey put two things at the centre of the British constitution: Parliament can make any law it likes, and everyone is under the law. Most of the time they get along. Section 12 makes them look at each other across a table.",
      "Jeremy Waldron argues that judges have no special claim to the last word on hard questions, and that elected people disagreeing in public is a better way to settle them. On that view section 12 is Parliament settling who decides, and a judge ought to take the hint.",
      "The usual compromise is a polite fiction. The court says that Parliament can't have meant to let a body break the law, and Parliament could say otherwise and generally doesn't. It isn't very logical, and it has kept the peace for a long time.",
    ],
    consequences: [
      "If Mr Marlow wins, 318 people may get an answer, and the next Bill will have a longer clause in it.",
      "If he loses, there'll be a public body that can be wrong about the law for as long as it likes, and everyone will know it.",
    ],
  },
});
