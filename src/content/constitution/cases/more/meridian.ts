import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional President, company, Act and emergency. The Constitution and the judgments cited are real. */
export const MERIDIAN = shortCase({
  id: "meridian", jurisdiction: "us", court: "United States District Court for the District of Franklin",
  title: "Meridian Electric Co. v. Secretary of Energy", short: "The President takes the factories", number: "No. 1:26-cv-01907", heard: "November 2026",
  area: "Presidential power, emergencies, Congress", minutes: 30, difficulty: "Hard",
  question: "Storms have knocked out the grid in six States and the only factories that make the parts are on strike. The President has sent in the Secretary of Energy to run them. Can she?",
  intro: [
    "In September 2026 two hurricanes in eleven days destroyed 214 large transformers across six States. Nineteen hospitals are on generators. Two factories in the country make transformers that big, both belong to Meridian Electric, and both have been shut by a strike since August.",
    "President Ellen Marsh declared an emergency and signed an order telling the Secretary of Energy to take possession of both plants and run them. The workers went back the next morning. They're now being paid what they asked for, out of the company's money.",
    "Meridian says the President has taken its factories without any law that lets her. She says people would be dying if she hadn't.",
  ],
  names: { petitioner: "the company", respondent: "the government", petitionerCounsel: "Mr. Julian Ashcombe", respondentCounsel: "Ms. Teresa Villanueva, Deputy Solicitor General" },
  calls: { petitioner: "Counsel for the company", respondent: "Counsel for the government", allow: "Judgment for the company", part: "Judgment for the company in part", dismiss: "Judgment for the government", judgment: "MEMORANDUM OPINION AND ORDER" },
  parties: [
    { name: "Meridian Electric Co.", about: "Owns plants at Galt and Harmon Creek. Made a profit of $340 million last year." },
    { name: "Secretary of Energy", about: "Has run both plants since October 2, by order of the President." },
    { name: "United Electrical Trades, Local 77", about: "The union. Not a party, and not complaining." },
  ],
  chronology: [
    { when: "August 11, 2026", what: "The strike begins at both plants." },
    { when: "September 9 and 20", what: "Hurricanes Ida May and Joaquin make landfall." },
    { when: "September 24", what: "A bill to let the President run the plants for 120 days fails in the Senate, 47 to 52." },
    { when: "October 1", what: "The President declares an emergency and signs the order." },
    { when: "October 2", what: "The Secretary takes possession. Work starts again." },
    { when: "October 9", what: "The company sues." },
  ],
  documents: [
    doc("d1", "Executive Order, Ensuring the Supply of Critical Grid Equipment", "The President", "October 1, 2026", [
      "By the authority vested in me as President by the Constitution and the laws of the United States of America, including the Grid Reliability Act of 2009, and as Commander in Chief of the Armed Forces, it is hereby ordered as follows:",
      "The Secretary of Energy is directed to take possession of such plants and facilities of the Meridian Electric Company as he or she may deem necessary, and to operate them for so long as the emergency continues.",
      "Terms and conditions of employment shall be such as the Secretary may prescribe.",
    ]),
    doc("d2", "Grid Reliability Act of 2009, extracts", "Fictional statute", "In force", [
      "Section 4(a). In a declared grid emergency the President may direct any manufacturer of critical grid equipment to give priority to orders designated by the Secretary.",
      "Section 4(b). The President may take such other action with respect to critical grid equipment as is necessary to carry out the priority.",
      "Section 7. A manufacturer shall be paid just compensation for any loss caused by an action under this Act.",
    ], { note: "This Act is invented for the case." }),
    doc("d3", "Senate debate on the emergency production bill", "Fictional debate", "September 24, 2026", [
      "Senator Hale: We gave the President power to put hospitals first in the line. We did not give her the factory. If she had it already, we would not be standing here voting on whether to give it to her.",
      "Senator Okoro: Everybody in this room knows she will do it anyway if we vote no, and a good many of us will be relieved.",
    ]),
    doc("d4", "Declaration of Dr. Simone Achterberg", "Department of Energy", "October 20, 2026", [
      "As of October 1, 19 hospitals and 64 nursing homes in the affected States were operating on generators. Generators of this type are not designed to run for more than three to four weeks.",
      "There was no alternative source of large power transformers. Foreign manufacturers quoted delivery times of 14 months or more.",
      "Meridian has delivered 31 units since October 2.",
    ]),
    doc("d5", "Letter to the White House", "Chief executive, Meridian Electric", "September 27, 2026", [
      "We can have a management crew running one line at Galt within five days if the Administration will guarantee safe passage through the picket.",
      "That line would supply the nineteen hospitals first. We would need no order and no money, only the police.",
      "I have not had a reply to my letter of the 22nd.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Truman tried this and lost", "A war, a strike and a President who took the mills. Youngstown is the same case with steel in it. {court}, that was during a shooting war, and it still wasn't enough.", "youngstown|truman|steel|1952|war|same case|korea*|mills", "Youngstown is the closest case there is. It had to be followed or told apart."),
      arg("p2", "Congress was asked, and said no", "Seven days before she signed it, the Senate voted on this very power. It failed by five votes. You can't be acting for Congress the week after Congress has turned you down.", "senate|vote*|failed|47|52|bill|refus*|said no|congress was asked|turned down|lowest", "The Senate had just refused this power. A ruling for the government had to say what that refusal means."),
      arg("p3", "There was another way", "My client offered her a running line in five days. Nobody wrote back. It wasn't the factory she needed. It was a settlement.", "letter|offer*|five days|management crew|another way|alternative|no reply|other option|galt|wage*|terms of employment", "The company offered to supply the hospitals itself. Whether that matters had to be addressed."),
    ],
    respondent: [
      arg("r1", "The Act says other action", "Section 4(b), {court}. Such other action as is necessary. A line that's shut can't put anybody first. To give priority to an order, somebody has to be making something.", "4(b)|other action|section 4|necessary|statute|act|priority|words|text", "The government has a text to point to, which Truman didn't. Its words had to be read and given a meaning."),
      arg("r2", "Nineteen hospitals", "The generators had about a week left in them. I don't ask the court to say that need makes law. I ask it to read the law knowing what the need was.", "hospital*|generator*|lives|emergency|urgent|nursing|people would|dying|week|need", "The danger was real and close. A ruling for the company had to face what would have happened."),
      arg("r3", "Congress has known for years that this is how it works", "Presidents have directed production in emergencies since before any of us were born, and section 7 pays the company for it. Nobody in Congress has objected to that until they needed a headline.", "acquiesc*|practice|known|section 7|compensation|paid|pay|history|past presidents|dames|temporary", "The government relies on long practice and on the promise of compensation. Both needed an answer."),
    ],
  },
  provisions: split("us-art1 us-art2 gra-4 gra-7 us-8a"),
  own: [
    { id: "gra-4", name: "Grid Reliability Act, section 4", says: "In a grid emergency the President may make manufacturers put certain orders first, and take such other action as is necessary to carry out the priority.", reality: "fictional" },
    { id: "gra-7", name: "Grid Reliability Act, section 7", says: "A manufacturer must be paid just compensation for loss caused by action under the Act.", reality: "fictional" },
  ],
  precedents: split("youngstown dames learning timbs"),
  form: "live", examination: "The facts are mostly agreed, and two witnesses came to be asked about the rest. You have five questions.",
  people: [{ id: "achterberg", name: "Dr. Simone Achterberg", who: "Department of Energy. Ran the emergency desk." }, { id: "lowell", name: "Mr. Grant Lowell", who: "Chief executive of Meridian." }],
  questions: [
    ask("q1", "achterberg", "The need", "How long did the hospitals have on October 1?", "Most had two weeks in them. Three of the nineteen had days. We'd moved patients out of one already.", "how long|hospital*|days|generators|left"),
    ask("q2", "achterberg", "Other ways", "Did anyone consider Mr. Lowell's offer?", "I saw it. I sent it up with a note saying that it was worth a call. I don't know if anyone made one.", "offer|letter|lowell|consider*|management crew|alternative"),
    ask("q3", "achterberg", "Other ways", "Could the priority power alone have got the parts made?", "Not with the gates shut. We did send priority orders on September 25. They came back marked received.", "priority|section 4|alone|first|without taking|orders"),
    ask("q4", "achterberg", "The Act", "Has the Act ever been used to take over a plant?", "Not that I know of. It's been used four times, always to change the order of the queue.", "ever been used|before|previous*|past|history|other times|plant"),
    ask("q5", "achterberg", "Now", "When will the emergency be over?", "The last hospital came off generators on October 29. We've kept the plants because the homes aren't done.", "over|end*|when|still|now|finish*|how much longer"),
    ask("q6", "lowell", "The offer", "Could one line really have supplied the hospitals?", "Yes, though it would have been slow. Two a week, perhaps three. It'd have taken us until Thanksgiving.", "one line|really|supply|supplied|how many|how fast|offer"),
    ask("q7", "lowell", "The strike", "What would it have cost to settle the strike?", "About eleven million a year. I know how that sounds.", "settle|strike|cost|union|wage*|demand*"),
    ask("q8", "lowell", "The loss", "What have you lost since October 2?", "We're selling everything we make, so on paper nothing. I've lost the right to say who works in my own building.", "lost|loss|damage*|cost you|harm"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr. Ashcombe, if I rule for you, do the lights go out in the nursing homes?", "They needn't, {court}. The company will finish those orders and put it in writing today. But I'd be misleading you if I said the rule had no cost. Youngstown had one as well.", "lights|nursing|homes|if i rule|consequence*|happens next"),
      say("h2", "What do you say other action means?", "It means things like shipping, inspecting, releasing parts that are on hold. It's other action to carry out the priority. Running the whole company and setting its wages is a good deal more than moving someone up the queue.", "other action|4(b)|mean*|section 4|words"),
    ],
    respondent: [
      say("h3", "Ms. Villanueva, the Senate voted this down. Doesn't that answer the question?", "It tells you what one House did with one bill, {court}. That bill was broader than this order, and some who voted no said on the record that she had the power already. I'd be careful about reading a law by counting who was cross in September.", "senate|vote*|bill|congress|refus*|said no"),
      say("h4", "The hospitals have been back on the grid since October. Why do you still have the plants?", "Because of the nursing homes. Forty-one are still on generators. But I accept that the reason gets thinner every week, and if the court were to set an end date, I don't think anyone would jump out of a window.", "still|hospitals|end|why do you|october|over|nursing"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr. Ashcombe, Truman had no statute. This President has one. Isn't that the whole difference?", "priority|other action|queue|orders|doesn't say|does not say|seize|possession|clear*|not clear|learning|words|never used|refused", "So she has a statute, and it gives her the queue and not the factory. That's how you'd put it.", "You've told me about Truman. I asked about section 4.", "There's a statute, counsel. I'll have to read it without you."),
      grill("There were three hospitals with days left. What was she supposed to do?", "offer|letter|line|congress|priority|settle|police|management|ask again|five days|call|phone", "Pick up the telephone. I did wonder about that.", "That's an argument about the law. I asked you about Tuesday morning.", "I don't think you've an answer, and I think you know it's a fair question."),
      grill("If I give you the plants back today, what do I do about the homes that are still waiting?", "finish|undertak*|time|suspend|stay|days|weeks|priority|complete|orders|promise|written", "A little time, and the company's word in writing. That might do.", "They're still on generators. I can't decide this as if they weren't.", "I'll have to protect them myself."),
    ],
    respondent: [
      grill("Ms. Villanueva, show me the word seize in the Act.", "other action|necessary|not there|isn't|does not|doesn't use|accept|4(b)|broad|carry out|concede", "It isn't there. You say that other action will carry the weight. We'll see.", "I asked for a word, and you've given me a hurricane.", "It isn't in the Act, and you might have said so."),
      grill("If such other action means anything that's necessary, what can't she take?", "critical|grid equipment|emergency|limit*|only|compensation|temporary|necessary|priority|declared|section 7|no more than", "So the limits are the emergency, the equipment and the bill at the end. They aren't nothing.", "I'm looking for the edge of this power. You keep showing me the middle.", "I couldn't find an edge, and I don't think you could either."),
      grill("Youngstown was decided in the middle of a war. Why should a storm get a President more than a war did?", "statute|act|congress|authori*|4|truman had no|no law|relied on|compensation|acquiesc*", "Because she has a law and he hadn't. It comes back to section 4, as I thought it might.", "I know that the storm was bad. So was Korea.", "It shouldn't, unless the Act says so."),
    ],
  },
  issues: [
    issue("i1", "Did Congress give the President power to take over the plants?", "congress|statute|act|section 4|other action|authori*|power to take|given|priority|law allow*|legislat*",
      { core: "gra-4", fine: "gra-7 us-art1", lead: "learning", also: "youngstown dames" }, "d1.1 d1.2 d2.1 d2.2 d2.3 d3.1 d3.2 q3 q4",
      ["what the words of section 4 cover :: priority|other action|necessary|queue|words|means|orders", "that the Senate had just voted on it :: senate|vote*|refus*|bill|47|failed", "how the Act has been used before :: never|four times|before|practice|used|past"], { fatal: false }),
    issue("i2", "If not, could she do it under the Constitution alone?", "constitution alone|own power*|inherent|without congress|commander|executive power|emergency power*|article ii|constitution|herself",
      { core: "us-art2 us-art1", fine: "", lead: "youngstown", also: "dames learning" }, "d1.1 d1.3 d4.1 d4.2 d5.1 d5.2 q1 q2 q7",
      ["how strong her position is when Congress has said no :: lowest|weak*|refus*|against congress|said no|senate|will of congress", "how real the emergency was :: hospital*|generator*|days|real|danger|urgent|lives"]),
    issue("i3", "What should the court order, with some homes still on generators?", "order|relief|remed*|now|what should|give back|return|hand back|generators|still|time",
      { core: "gra-7", fine: "us-art2", lead: "", also: "youngstown" }, "d4.3 q5 q6 q8",
      ["the homes that are still waiting :: nursing|homes|41|forty one|still|waiting", "whether the company gets its plants back now or later :: date|weeks|days|immediate*|at once|stay|suspend|later|time|finish"], { relief: true }),
  ],
  contradictions: [
    clash("d4.2", "d5.1", "The Department says there was no other source. The company had offered to start a line in five days."),
    clash("d1.1", "d3.1", "The order says that the 2009 Act gives this power. A week earlier the Senate had voted on whether to grant it, and didn't."),
    clash("d5.2", "q6", "The company told the White House it would supply the hospitals first. Its chief executive told you that would have taken until Thanksgiving."),
    clash("d1.2", "q4", "The order rests on the Act. In four uses the Act had only ever changed the order of a queue."),
  ],
  remedies: [
    order("return", "Order the Secretary to return the plants to the company", "allow", "follows if she never had the power"),
    order("stay", "Hold the order back for 21 days so that units for the nursing homes can be finished", "allow part", "looks after people who did nothing wrong"),
    order("end", "Allow the seizure for the worst of the emergency, and end it now that the hospitals are back on the grid", "part", "treats the power as real but tied to the need"),
    order("pay", "Declare that the company must be paid under section 7", "part dismiss", "is what the Act promises if the action was under it"),
    order("settle", "Order the company to settle with the union", "", "decides a labour dispute that nobody has brought to this court"),
    order("nothing", "Enter judgment for the government", "dismiss", "goes with finding that the Act allowed it"),
  ],
  values: [
    { name: "keeping power with the people's elected Congress", any: "congress|law|power|check*|separation|limit*|king|legislat*|constitution|vote*".split("|") },
    { name: "a government that can act when lives are at risk", any: "lives|hospital*|emergency|act|urgent|protect|people|save*|quickly|patients".split("|") },
  ],
  learning: {
    precedents: [
      { id: "youngstown", say: "Six justices ruled against Truman and wrote six opinions explaining why. The one that lasted is Jackson's, which sorts presidential power into three groups according to what Congress has said." },
      { id: "learning", say: "The newest word on emergencies. The President had a statute there too, with broad words in it, and the Court wanted clearer ones." },
      { id: "dames", say: "The government's best case. It shows that silence from Congress can sometimes amount to consent. It's less help when Congress has just spoken." },
    ],
    readings: {
      allow: "Section 4 lets the President reorder the queue. It doesn't mention possession, and Congress was asked for exactly that and refused. That leaves her own constitutional power, at its lowest point, which wasn't enough for Truman in a war. The danger to the homes goes to the timing of the order and not to the law.",
      part: "For a few days in early October there was no other way to keep three hospitals alive, and other action can bear that much. But the hospitals were back by the end of the month, and setting the workers' wages was never necessary to anything. The power ended when the need did.",
      dismiss: "A right to put hospitals first is worth nothing if the gates are shut. Congress used wide words because it couldn't know what the next emergency would need, and it promised compensation because it expected someone's property to be used. One House turning down a broader bill doesn't shrink a law that's been in force since 2009.",
    },
    history: [
      "Truman was told privately, or so the story goes, that the Court would back him. It ruled against him in 1952, and the mills went back to their owners the same day. The strike lasted another seven weeks.",
      "After Watergate, Congress tried to put emergency powers on a proper footing. It passed the National Emergencies Act in 1976 and the law at the centre of the 2026 tariff case a year later. Both were meant to limit what Presidents could do. Arguments about whether they've had the opposite effect haven't stopped since.",
    ],
    philosophy: [
      "John Locke thought that a ruler sometimes had to act for the public good without the law, and now and then against it. He called it prerogative, and he said that only the people could judge afterwards whether it had been abused. He didn't say much about what they should do if they decided it had.",
      "Madison's answer was to design the trouble in. If each branch wants to hold on to its own power, each will resist the others. A President who takes a factory and a company that runs to court are both doing what he expected them to do.",
      "The hard part is that both stories are true. Somebody had to act that week. And every power that's taken in a good week is still there in a bad one.",
    ],
    consequences: [
      "If the company wins, the next President in the same spot will have to persuade a few senators first, with the clock running.",
      "If the government wins, two words at the end of a subsection will have moved a good deal of power down Pennsylvania Avenue.",
    ],
  },
});
