import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and places. The Constitution and the judgments cited are real. */
export const DELACROIX = shortCase({
  id: "delacroix", jurisdiction: "us", court: "Circuit Court of Ames County, State of Franklin",
  title: "State of Franklin v. One 2019 Ford F-150 (Odile Delacroix, claimant)", short: "The grandmother's truck", number: "CV-2023-01188", heard: "October 2023",
  area: "Excessive fines, forfeiture, property", minutes: 25, difficulty: "Steady",
  question: "A grandson sold forty dollars of pills from his grandmother's truck. The State has taken the truck. She didn't know. Is that a punishment that fits?",
  intro: [
    "Odile Delacroix is 71. She bought a second-hand Ford F-150 with her husband's life insurance, and she uses it to get to dialysis three times a week, forty miles each way.",
    "In January 2023 her grandson Remy sold four pills to an undercover officer from the driver's seat. He pleaded guilty and was fined $500. Then the State brought a separate case against the truck.",
    "The truck is the defendant. She's here because she'd like it back.",
  ],
  names: { petitioner: "Mrs. Delacroix", respondent: "the State", petitionerCounsel: "Mr. Aaron Feld, legal aid", respondentCounsel: "Ms. Paige Hollis, Assistant County Attorney" },
  calls: { petitioner: "Counsel for Mrs. Delacroix", respondent: "Counsel for the State", allow: "Forfeiture denied", part: "Forfeiture limited", dismiss: "Forfeiture granted", judgment: "FINDINGS, CONCLUSIONS AND ORDER" },
  parties: [
    { name: "Odile Delacroix", about: "Owner of the truck. Retired seamstress. Her income is $1,412 a month." },
    { name: "Remy Delacroix", about: "Her grandson, 20. He isn't a party, because he doesn't own it." },
    { name: "State of Franklin", about: "Under State law the sheriff's department keeps 80 per cent of what forfeited property sells for." },
  ],
  chronology: [
    { when: "May 2021", what: "She buys the truck for $31,500." },
    { when: "November 2022", what: "Police stop Remy in the truck and find a small bag of marijuana. He gets a warning." },
    { when: "January 18, 2023", what: "He sells four hydrocodone pills for $40. The truck is seized." },
    { when: "March 2023", what: "He pleads guilty. Fine of $500 and a year's probation." },
    { when: "April 2023", what: "The State files to forfeit the truck." },
  ],
  documents: [
    doc("d1", "Complaint for forfeiture", "Ames County Attorney", "April 4, 2023", [
      "The defendant vehicle, a 2019 Ford F-150, was used on January 18, 2023 to facilitate the sale of a controlled substance, to wit, four (4) tablets of hydrocodone.",
      "The claimant knew or reasonably should have known that the vehicle was being so used.",
      "The State requests that the vehicle be forfeited and sold, and the proceeds distributed as provided by law.",
    ]),
    doc("d2", "Franklin Controlled Substances Act, section 31", "Fictional statute", "In force", [
      "(a) Any vehicle used to facilitate the sale of a controlled substance is subject to forfeiture.",
      "(b) A vehicle shall not be forfeited by reason of an act which the owner proves was committed without the owner's knowledge or consent.",
      "(c) The maximum fine for a first sale of fewer than ten tablets is $2,500.",
    ], { note: "This Act is invented for the case." }),
    doc("d3", "Judgment in State v. Remy Delacroix", "Circuit Court of Ames County", "March 14, 2023", [
      "Defendant pleaded guilty to one count of sale of a controlled substance. Fine: $500. Probation: twelve months.",
      "The court notes the small quantity, the defendant's age and the absence of any prior conviction.",
    ]),
    doc("d4", "Affidavit of Odile Delacroix", "Claimant", "May 2, 2023", [
      "I bought that truck with what Marcel left me. I do not have another one and I do not have the money for another one.",
      "Since January I have missed nine dialysis appointments. My neighbor takes me when she can.",
      "I did not know that Remy was selling pills. I have never known him to have anything to do with drugs.",
    ]),
    doc("d5", "Sheriff's department budget, page 7", "Ames County", "Fiscal year 2023", [
      "Projected revenue from forfeitures: $410,000. Used for: overtime, two patrol vehicles, training.",
      "Note to divisions: we are $96,000 under projection for the first half. Please keep this in mind.",
    ], { look: "typed", note: "Claimant's Exhibit F" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Thirty-one thousand dollars for forty", "The most a judge could have fined Remy was $2,500. The judge who saw him chose $500. This truck is worth twelve times the maximum, and it isn't even his.", "31,500|31500|2,500|500|twelve times|12 times|value|worth|maximum|forty dollars|40|proportion*|gross*", "The truck is worth about twelve times the largest fine. Any ruling for the State had to say why that isn't grossly out of proportion."),
      arg("p2", "She didn't do anything", "Nobody says she sold a pill. They say she should have guessed. {court}, she makes that boy his dinner. She doesn't search his pockets.", "didn't know|did not know|innocent|knowledge|knew|owner|blame*|nothing wrong|consent|not hers|should have known|unaware", "She says she didn't know. Whether that was proved, and why it matters, had to be decided."),
      arg("p3", "Look who gets the money", "Eighty cents of every dollar goes to the people who decided to take it. And their own budget says they're short.", "budget|80|eighty|revenue|money|sheriff|profit|incentive|under projection|keeps", "The department that seized the truck keeps most of the money. Whether that matters needed a word."),
    ],
    respondent: [
      arg("r1", "The truck was the shop", "He drove to the sale in it, he made the sale in it, and he'd have driven home in it. The legislature decided that if you lend a car to a dealer you may lose it.", "used|facilitat*|instrument*|legislat*|shop|drove|connection|tool|statute", "The truck was used in the crime, and the legislature chose this consequence. Both needed an answer."),
      arg("r2", "She'd been told", "Two months earlier the police stopped him in that truck with drugs. An officer rang her. She can say she didn't think he was selling. She can't say that nobody mentioned it.", "november|warning|marijuana|stop*|officer|called|rang|told|earlier|phone call|knew something|two months", "She'd had a warning in November. A ruling for her had to deal with it."),
      arg("r3", "The Supreme Court has never saved a truck like this", "Timbs sent it back. Bajakajian was about lawful cash and a form. Bennis took a car from a wife who knew nothing at all. There's no case that gets Mrs. Delacroix home.", "timbs|bajakajian|bennis|never|sent back|remand*|no case|precedent|innocent wife|lawful", "No Supreme Court case decides this one directly, and Bennis is uncomfortable for her. It had to be faced."),
    ],
  },
  provisions: split("us-8a us-14a csa-31 us-2a"),
  own: [{ id: "csa-31", name: "Controlled Substances Act, section 31", says: "A vehicle used in a drug sale may be forfeited, unless the owner proves that it happened without her knowledge or consent. The top fine for a small first sale is $2,500.", reality: "fictional" }],
  precedents: split("timbs bajakajian austin-us bennis mathews"),
  form: "live", examination: "There's no jury in a forfeiture case here. Two witnesses are in court and you may question both. You have five questions.",
  people: [{ id: "odile", name: "Mrs. Odile Delacroix", who: "The owner." }, { id: "kern", name: "Deputy Wade Kern", who: "Made the arrest and seized the truck." }],
  questions: [
    ask("q1", "odile", "What she knew", "Did anyone tell you about the stop in November?", "A man called. He said they'd found a little marijuana and let Remy go. I shouted at him for a week. Remy, I mean. He cried. I thought that was the end of it.", "november|stop*|told|call*|marijuana|police|warn*"),
    ask("q2", "odile", "What she knew", "Did you let him use the truck after that?", "He drives me to dialysis. I come out of there and I can't see straight. Who else was going to do it?", "let him|after that|use|drive*|borrow*|keys|allow*"),
    ask("q3", "odile", "What it means", "What happens if you don't get it back?", "I go when Mrs. Pratt can take me. The nurse says that nine is a lot to miss.", "don't get|without|back|happens|dialysis|hardship"),
    ask("q4", "odile", "The truck", "Whose idea was it to put the truck in your name only?", "Mine. Marcel said never to put a child's name on anything with wheels.", "name|title|own*|whose|registered"),
    ask("q5", "kern", "The sale", "Would the sale have happened without the truck?", "I guess he could have walked. It was two blocks from the house.", "without|truck|needed|walk*|happen*|necessary"),
    ask("q6", "kern", "The sale", "Had you any evidence of other sales?", "No, {court}. We had a tip about him, and we did the one buy.", "other sales|evidence|more|before|dealer|regular*"),
    ask("q7", "kern", "The seizure", "Who decided to ask for the truck to be forfeited?", "My sergeant. He asked what it was worth. I said thirty, and he said write it up.", "who decided|why|decision|sergeant|forfeit*"),
    ask("q8", "kern", "The seizure", "What happened to other vehicles used in small sales last year?", "We took the newer ones. We don't usually bother with anything over ten years old. It costs more to tow.", "other vehicles|others|cars|last year|usually|practice|small sales"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr. Feld, suppose she'd known. Would you still say it was excessive?", "I would, though with less of a spring in my step. It'd still be $31,500 for four pills. But I'd have lost the best thing about my case, and that's that she hasn't done anything.", "known|knew|still|suppose|if she"),
      say("h2", "Bennis took the car from an innocent wife. How do you get round that?", "By reading which part of the Constitution she argued, {court}. It was due process and takings. Nobody put the Excessive Fines Clause to the court, and the car was worth six hundred dollars.", "bennis|wife|innocent|get round|distinguish*"),
    ],
    respondent: [
      say("h3", "Ms. Hollis, the legislature's own maximum is $2,500. Doesn't that tell me what it thought the crime was worth?", "It tells you what it thought the seller should pay. Section 31(a) tells you what it thought about the car. They're in the same Act, a few lines apart, and I have to assume somebody read both.", "2,500|maximum|fine|legislature|worth"),
      say("h4", "Would you take a truck from a hospital if a porter sold a pill in it?", "No. We'd have discretion, and I hope we'd use it. I can see that's not much comfort to Mrs. Delacroix.", "hospital|discretion|limit|anyone|how far|where"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr. Feld, this is a case against a truck. Since when does a truck have rights under the Eighth Amendment?", "punish*|austin|owner|her|civil|called|label|takes from|substance|she pays", "Austin. It's a punishment whatever you call it, and she's the one who feels it. Yes.", "I know that it's sad. I asked why the clause applies.", "The case you wanted was Austin."),
      grill("She'd had a call from the police two months before. What did she think was going on?", "marijuana|small|one|told him off|shouted|not selling|different|using|possess*|not sale|over|let go|warning", "So she knew he'd smoked something and didn't know he was selling. There's a difference, I grant you.", "I'd like you to deal with the phone call, please.", "I'll have to weigh the call for myself."),
      grill("What number would be all right? Five thousand? Ten?", "2,500|maximum|fine|500|proportion*|gross*|not an exact|no number|close to|near", "Something in sight of the maximum. At least that's a place to start.", "You keep telling me that it's too much. Too much compared with what?", "I think the answer was the maximum fine."),
    ],
    respondent: [
      grill("Ms. Hollis, twelve times the maximum fine. What would be grossly disproportionate, if this isn't?", "harm|drugs|opioid*|deter*|legislat*|use of|instrument*|seriousness|gravity|sentence|range|statute|community|danger*", "So you look at the harm that pills do and not only at the fine. I follow, though there were four of them.", "I asked about the proportion. You've told me about the truck.", "I didn't hear a number, or anything like one."),
      grill("Your sergeant asked what the truck was worth before he asked anything else. What should I take from that?", "accept|unfortunate|motive|not relevant|irrelevant|statute|effect|doesn't matter|does not matter|lawful|concede|the test", "You say his reasons don't change whether the result is lawful. Perhaps not. They do make me look harder.", "That's about the grandson. I asked about the sergeant.", "I'll take from it what anyone would."),
      grill("Did she know, or didn't she? The Act makes it matter.", "november|call*|burden|prove|warned|should have|reasonably|she has to|her to prove|willful|shut her eyes", "It's for her to prove that she didn't, and she'd had a call. That's the best way of putting it.", "I need a yes or a no, and something to hang it on.", "The State put it in its complaint. I thought it might have a view."),
    ],
  },
  issues: [
    issue("i1", "Is taking the truck a fine at all, when the case is against the truck?", "a fine|punish*|civil|eighth amendment appl*|clause appl*|apply|applies|case against truck|penalty",
      { core: "us-8a us-14a", fine: "csa-31", lead: "timbs austin-us", also: "" }, "d1.1 d1.3 d2.1 d5.1 d5.2 q7",
      ["that the clause binds the States :: state|states|fourteenth|timbs|binds|appl*", "why a civil case can still punish :: punish*|civil|label|called|austin|penal*"]),
    issue("i2", "Would it be grossly out of proportion to what happened?", "proportion*|excessive|gross*|too much|fit*|fair|gravity|worth|deserve*|harsh",
      { core: "us-8a", fine: "csa-31", lead: "bajakajian", also: "timbs bennis" }, "d2.3 d3.1 d3.2 d4.1 d4.2 q3 q5 q6 q8",
      ["the value of the truck against the fine :: 31,500|2,500|500|twelve|maximum|value|worth|times", "how serious the crime was :: four|pills|small|one sale|forty|first|hydrocodone|minor", "what losing it does to her :: dialysis|appointment*|income|hospital|only truck|nine|health"]),
    issue("i3", "Did she know, and does the Act protect her?", "know|knew|knowledge|innocent|owner|consent|act protect*|section 31|aware|blame",
      { core: "csa-31", fine: "us-8a", lead: "bennis", also: "" }, "d1.2 d2.2 d4.3 q1 q2 q4",
      ["the call in November :: november|call*|marijuana|warning|stop*|told", "who has to prove it :: prove|burden|show|she has to|for her to|state has to"]),
  ],
  contradictions: [
    clash("d4.3", "q1", "She swore that she'd never known him to have anything to do with drugs. She told you about the call in November."),
    clash("d1.1", "q5", "The State says the truck made the sale possible. The deputy who made the buy says he could have walked."),
    clash("d5.2", "q7", "The department was short of money from forfeitures, and the sergeant's first question was what the truck was worth."),
  ],
  remedies: [
    order("return", "Return the truck to Mrs. Delacroix", "allow", "follows if the forfeiture is excessive, or if she didn't know"),
    order("fees", "Order the State to pay the towing and storage", "allow part", "stops her paying for something that shouldn't have happened"),
    order("limit", "Let her keep the truck if she pays a sum no greater than the maximum fine", "part", "cuts the penalty down to something in proportion"),
    order("conditions", "Return the truck on condition that Remy doesn't drive it", "part allow", "deals with the risk without taking her way of getting to hospital"),
    order("strike", "Strike the sheriff's budget", "", "has nothing to do with this truck, and the county isn't here to defend it"),
    order("forfeit", "Order the truck forfeited and sold", "dismiss", "goes with finding that the penalty is lawful and that she knew enough"),
  ],
  values: [
    { name: "fairness to someone who did nothing wrong", any: "fair*|innocent|owner|her|property|grandmother|nothing wrong|dialysis|poor|punish*".split("|") },
    { name: "the State's power to make drug dealing costly", any: "drug*|deter*|dealer*|crime|law|legislat*|harm|pills|state|police".split("|") },
  ],
  learning: {
    precedents: [
      { id: "timbs", say: "Almost the same story with a better car. The Supreme Court unanimously agreed that States are bound, and left the hard question to Indiana. Indiana's own courts ruled for Tyson Timbs in the end, in 2021, eight years after the police took his Land Rover." },
      { id: "bajakajian", say: "The first time the Court ever called a fine excessive. Notice how much turned on the money being lawful and the crime being a missing form." },
      { id: "bennis", say: "The hard one for her. It shows that the Constitution hasn't always had much time for the innocent owner." },
    ],
    readings: {
      allow: "Taking the truck punishes, so the clause applies. It's worth about twelve times the largest fine the legislature allowed, for one small sale by someone else, and it cost a sick woman nine hospital visits. If that isn't grossly disproportionate, the words don't mean much.",
      part: "She'd been warned once and she carried on lending him the truck, so she isn't wholly without blame. But the penalty has to stay within sight of the offence. A payment up to the maximum fine, or the truck back with conditions, does what the Act is for without taking everything she has.",
      dismiss: "The Act puts the burden on the owner to show that she didn't know. She'd had a call from the police, and she gave him the keys anyway. The truck was where the sale happened. Opioids have done enough harm in this county for the legislature to have meant what it said.",
    },
    history: [
      "The rule against excessive fines is older than the country. It's in the English Bill of Rights of 1689, and the idea goes back to Magna Carta, which said that a man shouldn't be fined so heavily that he lost his living.",
      "Cases against things and not people have their own long history. Early American courts heard suits against ships, since the ship was in the harbour and its owner was in Liverpool. The idea was revived on a large scale for drugs in the 1980s, when a change in federal law let police departments keep much of what they took.",
    ],
    philosophy: [
      "Cesare Beccaria argued in 1764 that a punishment should be just heavy enough to outweigh the gain from the crime, and that anything beyond that was tyranny. By his sums Remy's penalty should be a little over forty dollars, plus something for the chance of not being caught.",
      "There's another way to see it. Every owner who thinks twice before handing over the keys is a little bit of policing that costs nothing. The law has always asked people to take care with things that can do harm. The question is how much you may take from them when they don't.",
      "The judge can weigh the truck against the pills. What the judge can't do is say that forfeiture is a bad idea. Several States have now abolished it, and they did that by voting.",
    ],
    consequences: [
      "If she gets it back, prosecutors here will have to think about what a vehicle is worth before they ask for it, and for a better reason than the sergeant's.",
      "If she doesn't, the lesson for grandmothers is to hide the keys.",
    ],
  },
});
