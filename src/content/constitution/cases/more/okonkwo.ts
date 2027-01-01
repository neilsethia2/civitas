import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and places. The Constitution and the judgments cited are real. */
export const OKONKWO = shortCase({
  id: "okonkwo", jurisdiction: "us", court: "United States District Court for the District of Franklin",
  title: "Grace Okonkwo v. Village of Pell Harbor", short: "The sign in the front yard", number: "No. 3:24-cv-00490", heard: "March 2025",
  area: "Free speech, signs, property", minutes: 25, difficulty: "Steady",
  question: "A village lets you put up a sign for a yard sale but not one about the war. It says it's only thinking of the view. Can it fine her?",
  intro: [
    "Pell Harbor is a pretty village on a lake and would like to stay that way. Its sign rules run to nineteen pages. Real estate signs may be six square feet. Yard sale signs may be four. Any other temporary sign may be two, for no more than fourteen days.",
    "Grace Okonkwo's son was killed serving abroad. On the day his unit was sent back she put a sign on her lawn, three feet by two, that said MY SON IS NOT COMING HOME. BRING THE OTHERS. She left it there.",
    "The village fined her twenty-five dollars a day. By the time she sued, it had come to $2,150.",
  ],
  names: { petitioner: "the plaintiff", respondent: "the village", petitionerCounsel: "Ms. Hannah Liebowitz", respondentCounsel: "Mr. Scott Farrand, village attorney" },
  calls: { petitioner: "Plaintiff's counsel", respondent: "Counsel for the village", allow: "Judgment for the plaintiff", part: "Judgment for the plaintiff in part", dismiss: "Judgment for the defendant", judgment: "MEMORANDUM OPINION AND ORDER" },
  parties: [
    { name: "Grace Okonkwo", about: "Runs the village bakery. Has lived on Shore Road for nineteen years." },
    { name: "Village of Pell Harbor", about: "Population 3,100. Lives on summer visitors." },
    { name: "Roy Tillman", about: "The village's code enforcement officer, two days a week." },
  ],
  chronology: [
    { when: "2011", what: "The village adopts its sign ordinance after a fight over a car dealership." },
    { when: "May 6, 2024", what: "Mrs. Okonkwo puts up the sign." },
    { when: "May 21", what: "First notice of violation: too big, and up too long." },
    { when: "June 3 to August 27", what: "Fines of $25 a day for eighty-six days." },
    { when: "September 2024", what: "She sues. The village stops collecting until the court decides." },
  ],
  documents: [
    doc("d1", "Village Code, chapter 22, Signs (extracts)", "Village of Pell Harbor", "Adopted 2011", [
      "22-1. The purpose of this chapter is to preserve the scenic character of the Village and the safety of its roads.",
      "22-6. Real estate signs: one per lot, up to six square feet, until fourteen days after sale. Yard sale signs: up to four square feet, for three days. Contractor signs: up to six square feet, while work is in progress.",
      "22-7. All other temporary signs on residential property: one per lot, up to two square feet, for no more than fourteen days in any year.",
    ], { note: "Fictional ordinance" }),
    doc("d2", "Notice of violation", "Code Enforcement", "May 21, 2024", [
      "Violation of 22-7. Sign measures 6 sq ft. Maximum allowed 2 sq ft. Sign has been displayed more than 14 days.",
      "Description of sign: anti-war.",
    ], { look: "typed" }),
    doc("d3", "Email from a resident", "To the village clerk", "May 17, 2024", [
      "I have nothing but sympathy for Grace but there are people staying at the inn who have to walk past that every morning. It's upsetting. Can't something be done?",
      "I know about the ordinance because of the time I had my kitchen redone and the builder's sign was up for five months. Nobody said a word about that.",
    ], { look: "screen" }),
    doc("d4", "Declaration of the village manager", "Joan Petrie", "December 12, 2024", [
      "The sign ordinance is enforced evenly and without regard to what any sign says.",
      "In the summer of 2023 a driver looking at a cluster of signs on Shore Road struck a cyclist. The Village takes this seriously.",
      "Mrs. Okonkwo was offered the use of the community notice board outside the library.",
    ]),
    doc("d5", "Photographs of Shore Road", "Taken by the plaintiff", "July 4, 2024", [
      "Photo 1: a house two doors from the plaintiff's with a six square foot sign reading FOR SALE, LAKE VIEWS, CALL DENISE.",
      "Photo 2: the plaintiff's sign, the same size, set back eleven feet from the road.",
      "Photo 3: a banner across Shore Road, about forty square feet, reading PELL HARBOR LOBSTER DAYS.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Denise gets six square feet and Grace gets two", "Same street, same size, same summer. The only difference is the words. If you have to read the sign to know which rule applies, {court}, the rule is about what it says.", "denise|for sale|real estate|six|two square|same size|words|read*|what it says|content|category|categories|difference", "The code gives a bigger sign to a house for sale than to a mother in mourning. That difference had to be explained."),
      arg("p2", "It's her home", "She isn't asking for a billboard. Ladue says a sign at your own house is different, because it tells people who is speaking. Nobody reads a notice board and thinks of Grace's son.", "home|house|lawn|yard|ladue|notice board|who is speaking|own property|residen*", "Speech at home has special protection, and a notice board isn't the same. It needed an answer."),
      arg("p3", "They let the others go", "A builder's sign for five months. A banner for lobster. She's the first person fined under 22-7 in thirteen years.", "builder|kitchen|five months|lobster|banner|first|others|selective*|evenly|nobody|never enforced|only one", "The rule doesn't seem to have been enforced against anyone else. That needed dealing with."),
    ],
    respondent: [
      arg("r1", "We never looked at the message", "The officer measured it and counted the days. He'd have done the same if it had said VOTE or HAPPY BIRTHDAY. A rule about size isn't a rule about ideas.", "size|measure*|neutral|any message|same rule|not the message|days|viewpoint|regardless|all other", "The village says its rule turns on size and time and not on ideas. That argument had to be met."),
      arg("r2", "Austin says that reading a sign isn't fatal", "The Supreme Court has walked some of this back. An officer may read a sign to see what kind of thing it is. Every code in the country has a line for houses on the market.", "austin|read a sign|reading|location|walked back|premises|every code|house* for sale|category", "City of Austin softened the rule in Reed. A ruling for her had to say why it doesn't help the village."),
      arg("r3", "A man was hit on that road", "This isn't only a question of pretty. A cyclist was badly hurt because a driver was reading when he should have been looking.", "cyclist|safety|safe|driver|accident|road|hurt|traffic|scenic|beauty|view", "The village has real interests in safety and in how it looks. They had to be weighed."),
    ],
  },
  provisions: split("us-1a us-14a us-1983 vc-22 us-8a"),
  own: [{ id: "vc-22", name: "Village Code, sections 22-6 and 22-7", says: "For-sale and contractor signs may be six square feet. Any other temporary sign at a home may be two, for fourteen days a year.", reality: "fictional" }],
  precedents: split("reed austin-tx ladue uzuegbunam hazelwood"),
  form: "live", examination: "A short trial without a jury. Three witnesses, and you have five questions between them.",
  people: [{ id: "tillman", name: "Mr. Roy Tillman", who: "Code enforcement officer." }, { id: "petrie", name: "Ms. Joan Petrie", who: "Village manager." }, { id: "grace", name: "Mrs. Grace Okonkwo", who: "The plaintiff." }],
  questions: [
    ask("q1", "tillman", "The notice", "Why did you write anti-war under description?", "There's a box. I had to put something in the box. I suppose I could have put plywood.", "description|anti war|why|wrote|write|box"),
    ask("q2", "tillman", "Enforcement", "How many people have you fined under 22-7?", "Her. I've had a word with a few. Mostly they take it down when I ask.", "how many|others|fined|anyone else|before|ever"),
    ask("q3", "tillman", "Enforcement", "What would you have done if the sign had said For Sale?", "Nothing. Six feet's allowed for those.", "for sale|what would|different|instead|house"),
    ask("q4", "petrie", "Safety", "Which signs was the driver looking at in 2023?", "The report says the ones for the Lobster Days parking. Those were ours.", "driver|cyclist|accident|which signs|2023|crash"),
    ask("q5", "petrie", "Safety", "Is a six-foot sign about a son more distracting than a six-foot sign for a house?", "I don't think anybody studied that.", "distract*|dangerous|study|more|evidence|size|difference"),
    ask("q6", "petrie", "The decision", "What happened between the email on the seventeenth and the notice on the twenty-first?", "I forwarded it to Roy and asked him to take a look. I didn't tell him what to find.", "email|between|complain*|seventeenth|forward*|decision|led to"),
    ask("q7", "grace", "The sign", "Why didn't you use the notice board by the library?", "It's for lost cats. And I wanted them to know which house.", "notice board|library|why not|instead|offer*"),
    ask("q8", "grace", "The sign", "Would a smaller sign have done?", "I tried one. You couldn't read it from the sidewalk unless you stepped on my flowers.", "smaller|two feet|size|would have done|little"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Liebowitz, can a village have any sign rules at all?", "Of course, {court}. It can say that no sign on a lawn may be bigger than six feet, and that none may block a driver's view. It can say it to everyone. What it can't do is ask what you're talking about first.", "any rules|at all|allowed|village|can a|could they"),
      say("h2", "Would you be content if they cut everyone down to two feet?", "I'd have a harder case, but I'd still have Ladue. And I'd like to watch them try it on the estate agents.", "everyone|two feet|same for all|equal|cut"),
    ],
    respondent: [
      say("h3", "Mr. Farrand, how did the officer know that 22-7 applied and not 22-6?", "He read it, {court}. It wasn't for a house or a yard sale or a builder. But that's all he read it for. He didn't ask whether he agreed with it.", "how did|officer|know|which rule|22|read"),
      say("h4", "What's the reason for giving a house on the market three times the space?", "People need to sell their houses, and the signs come down when they do. I don't say it's a grand reason. It's the one the trustees had in 2011.", "reason|why|market|real estate|three times|more space"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Liebowitz, the village doesn't care if her sign is for the war or against it. Where's the discrimination?", "subject|topic|content|category|reed|for sale|real estate|what it's about|any other|less than|motive", "So a rule can pick on a subject without taking a side. That was Reed, as I recall.", "You've told me she was treated badly. I asked how the rule discriminates.", "The answer's in Reed, counsel."),
      grill("City of Austin came after Reed. Doesn't it cut it down?", "location|where|premises|not what|subject|topic|place|here|different|on or off", "That one was about where the sign stood. This one's about what it's for. I see.", "I've read it. I want to know why it doesn't apply.", "I'll have to tell the two apart without you."),
      grill("A man was hit by a car. Is that nothing?", "own signs|village|lobster|parking|no evidence|no study|same size|for sale|all signs|everyone|set back|eleven", "It isn't nothing, but it wasn't her, and a for-sale sign is just as easy to read. Fair enough.", "I asked about the cyclist.", "I won't treat it as nothing, whatever you say."),
    ],
    respondent: [
      grill("Mr. Farrand, your officer wrote anti-war on the form. Help me with that.", "box|description|form|accept|unfortunate|measured|would have|size|days|same|didn't matter", "So he filled in a box and then got out his tape measure. It doesn't look good, but I take the point.", "I was hoping you'd say something about the form.", "I think the form speaks for itself."),
      grill("Why does a real estate agent need six feet and a mother need two?", "sell|temporary|economic|come down|trustees|legislat*|reason|property|limited time|accept|no good", "Because one of them comes down when it's sold. It's a reason. I'm not sure that it's a compelling one.", "That's why the village likes the view. Denise has the same view.", "Nobody seems to know."),
      grill("If I strike this down, what's left of your sign code?", "sever*|rest|size|all signs|one limit|same for|22-1|other sections|rewrite|uniform|redraft", "You'd have to write one limit and give it to everybody. It doesn't sound so terrible.", "I know you'd rather keep it. I asked what's left without it.", "I expect the trustees will find out."),
    ],
  },
  issues: [
    issue("i1", "Does the sign code treat signs differently because of what they say?", "what they say|what it says|content|message|subject|differently|neutral|discriminat*|read the sign|based on|categor*",
      { core: "us-1a vc-22", fine: "us-14a", lead: "reed austin-tx", also: "ladue" }, "d1.2 d1.3 d2.1 d2.2 d4.1 d5.1 d5.2 q1 q3 q6",
      ["how the code sorts signs :: for sale|real estate|yard sale|contractor|category|categories|sorts|other temporary", "why size and time limits aren't the whole answer :: six|two|size|days|fourteen|measure*|neutral"]),
    issue("i2", "Has the village a good enough reason for the difference?", "good enough|reason|justif*|safety|beauty|scenic|interest*|compelling|necessary|view|road|strict",
      { core: "us-1a", fine: "vc-22 us-14a", lead: "ladue", also: "reed" }, "d1.1 d3.1 d3.2 d4.2 d4.3 d5.3 q2 q4 q5 q7 q8",
      ["road safety :: safety|driver|cyclist|accident|road|distract*", "how the village looks :: scenic|beauty|pretty|view*|look*|character|visitors", "that it's her home, and other places aren't the same :: home|house|lawn|yard|notice board|own"]),
    issue("i3", "What should happen to the fines and to the code?", "fines|relief|remed*|order|what should|strike|code|refund|cancel|2,150|damages|injunct*",
      { core: "us-1983", fine: "vc-22 us-1a", lead: "", also: "uzuegbunam reed" }, "d2.1 q2 q3",
      ["the $2,150 :: fine*|2,150|cancel|refund|owe*|pay|money", "how much of the code goes :: rest|22 7|whole code|section|only|sever*|part of|everyone|all signs"], { relief: true }),
  ],
  contradictions: [
    clash("d4.1", "d3.2", "The manager swears that the rules are enforced evenly. A resident says her builder's sign was up for five months and nobody said a word."),
    clash("d4.1", "q2", "The manager swears that it's enforced evenly. The officer has fined one person in his life under 22-7."),
    clash("d4.1", "d2.2", "The manager swears that nobody looks at what a sign says. The notice describes it as anti-war."),
    clash("d4.2", "q4", "The village relies on the cyclist. The driver was looking at the village's own signs."),
  ],
  remedies: [
    order("fines", "Cancel the fines", "allow part", "goes with finding that the rule couldn't be used against her"),
    order("enjoin", "Forbid the village to enforce section 22-7 against signs at people's homes", "allow", "goes with finding that the rule itself is bad"),
    order("nominal", "Award nominal damages of one dollar", "allow part", "marks a violation of her rights"),
    order("level", "Leave the code standing but let her have the same six square feet as a house for sale", "part", "cures the difference and nothing more"),
    order("signs", "Order the village to take down the Lobster Days banner", "", "punishes the village's own sign, which nobody has complained about"),
    order("nothing", "Enter judgment for the village", "dismiss", "goes with finding that the rule is about size and time"),
  ],
  values: [
    { name: "the right to speak from your own front lawn", any: "speech|speak|say|voice|express*|home|lawn|message|grief|opinion|free*".split("|") },
    { name: "a community's wish to look after the place it lives in", any: "village|community|look*|beauty|view|safe*|scenic|neighbo*|road|visitors|shared".split("|") },
  ],
  learning: {
    precedents: [
      { id: "reed", say: "A tiny church that met in a school and put up signs saying where. Its case rewrote the law on signs across the country, and a lot of villages had to get out their codes." },
      { id: "austin-tx", say: "Seven years later the Court drew back a little. It matters here because it shows that reading a sign isn't always fatal. What you're reading it for is the question." },
      { id: "ladue", say: "Margaret Gilleo's first sign was stolen and her second was knocked down. The one the city objected to was the size of a sheet of paper, in an upstairs window." },
    ],
    readings: {
      allow: "To know whether a six-foot sign is lawful in Pell Harbor you have to read it. A house for sale is, and a dead son isn't. That's a rule about content, and a code that exempts estate agents and builders can't be protecting the view from anything in particular.",
      part: "A village may limit the size of signs, and two square feet or six are both within reason. It can't give one subject three times as much room as another. She gets the same six feet as everyone else and her fines are cancelled, and the rest of the nineteen pages can stay.",
      dismiss: "The rule asks how big and how long. It applies to birthday signs and bake sales as much as to hers, and nobody had to agree or disagree with a word of it. Houses on the market are a practical exception that nearly every town makes, and after Austin, telling one kind of sign from another isn't censorship.",
    },
    history: [
      "Lawn signs are an old American habit. They were cheap, they stayed up when you went to work, and they told your neighbours where you stood without your having to bring it up at the grocery store.",
      "Cities began regulating them seriously in the twentieth century, when cars made signs bigger and tourists made views valuable. Courts have mostly let them do it, as long as the rule doesn't pick and choose among the things people want to say.",
    ],
    philosophy: [
      "John Stuart Mill worried less about governments than about neighbours. He thought that the quiet pressure to be agreeable could silence more people than any law. Read the email again. It's kind, and it's sorry, and it wants the sign gone.",
      "But a village is also a thing that people make together, and it can be spoiled one lawn at a time. Nobody in Pell Harbor is wicked for wanting to keep the lake in view.",
      "Courts deal with this by asking a dull question. They don't ask if the sign is worth reading, or if the view is worth keeping. They ask if the rule is the same for everybody. It's a modest question, and it saves a judge from having to weigh a grief against a holiday.",
    ],
    consequences: [
      "If she wins, Pell Harbor writes a shorter code with one size for everyone, and the estate agents may be sorry they came up.",
      "If she loses, she can have a sign that nobody can read, for two weeks in the year.",
    ],
  },
});
