import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and places. The law and the judgments cited are real. */
export const ANSARI = shortCase({
  id: "ansari", jurisdiction: "india", court: "High Court of Arunika at Vasantpur",
  title: "Salim Ansari and another v. Devgaon Municipal Corporation and others", short: "The house on Tank Road", number: "W.P. (C) No. 2207 of 2025", heard: "August 2025",
  area: "Demolition, fair procedure, shelter", minutes: 30, difficulty: "Demanding",
  question: "Two days after a riot the city knocked down two houses. It says they'd been built without permission. So had the other ninety in the street. Was this planning or punishment?",
  intro: [
    "On 11 April 2025 there was a fight in the market at Devgaon over a loudspeaker. Shops were burnt. The police arrested forty people from both sides. Among them were Salim Ansari's son Faiz and Rukmini Bai's son Deepak.",
    "On 13 April a bulldozer came to Tank Road at seven in the morning. By nine there was nothing left of the Ansaris' house or of Rukmini Bai's, three doors down. The families were given twenty minutes to fetch their things.",
    "The corporation says that both houses were illegal. That's true. It says that the timing was a coincidence.",
  ],
  names: { petitioner: "the families", respondent: "the corporation", petitionerCounsel: "Mr. Yusuf Merchant, Senior Advocate", respondentCounsel: "Ms. Anjali Rathore, Additional Advocate General" },
  calls: { petitioner: "Counsel for the families", respondent: "Counsel for the corporation", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Salim Ansari", about: "A tailor. Seven people lived in his house, which he built in 1998." },
    { name: "Rukmini Bai", about: "A widow who sells vegetables. Her house dated from 2004." },
    { name: "Devgaon Municipal Corporation", about: "Has the power to remove unauthorised buildings." },
  ],
  chronology: [
    { when: "November 2024", what: "The Supreme Court lays down rules for demolitions." },
    { when: "11 April 2025", what: "The riot. Forty arrests." },
    { when: "12 April, afternoon", what: "The Minister for Urban Affairs speaks to the press." },
    { when: "13 April, 7 am", what: "Both houses are demolished." },
    { when: "28 April", what: "The families come to the High Court." },
  ],
  documents: [
    doc("d1", "Demolition order", "Devgaon Municipal Corporation", "Dated 20 March 2025", [
      "Whereas the structure at H. No. 41, Tank Road has been found to be constructed without sanctioned plan, the occupier is hereby directed to remove the same within 15 days, failing which the Corporation shall remove it at his cost.",
      "Notice affixed at site on 20.03.2025 in the presence of witnesses.",
    ], { note: "An order in the same words was made for No. 44." }),
    doc("d2", "Report in the Devgaon Mail", "Front page", "13 April 2025", [
      "\"Those who throw stones should remember that they also live in houses,\" the Minister for Urban Affairs told reporters on Saturday evening. \"The bulldozers are full of diesel.\"",
    ]),
    doc("d3", "Affidavit of the Commissioner", "Mr. R. K. Saxena, IAS", "2 June 2025", [
      "I say that both structures were unauthorised and that action was taken in the ordinary course as part of a drive against encroachments.",
      "I say that due notice was given on 20 March 2025 and that no reply was received.",
      "I say that the action had no connection with the events of 11 April.",
      "I say that the structures stood partly on a municipal drain, and that the directions of the Supreme Court do not apply to such cases.",
    ]),
    doc("d4", "Affidavit of Salim Ansari", "First petitioner", "28 April 2025", [
      "I say that I never saw a notice. There are seven of us in the house and somebody is always at home.",
      "I say that I have paid house tax every year since 1998 and have the receipts, except those which were in the house.",
      "I say that my wife asked the officer for time to take out the sewing machines. He said he had orders to finish by nine.",
    ]),
    doc("d5", "Work order for hire of machinery", "Devgaon Municipal Corporation", "12 April 2025", [
      "Two JCB excavators with operators. Site: H. Nos. 41 and 44, Tank Road ONLY. Report 06:30 hrs 13.04.2025. URGENT.",
      "Approved by telephone 12.04.2025 at 19:45 hrs.",
    ], { look: "typed" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Two houses out of ninety-two", "The whole street was built without permission. The corporation came for the two whose sons had been arrested. {court}, if it's a drive against encroachments, it's a very short one.", "two|ninety|92|whole street|others|selective*|picked|arrested|sons|only|same street", "Only two houses were taken, and both belonged to families of men who'd been arrested. That had to be explained."),
      arg("p2", "Nobody saw the notice", "It's dated the 20th of March. Nobody in either house saw it, nobody in the street saw it, and the work order is marked urgent on the evening of the 12th of April.", "notice|20 march|never saw|backdat*|affixed|fifteen|15 days|urgent|work order|served|hearing", "Whether the notice was ever given is the centre of the case. It needed a finding."),
      arg("p3", "Faiz hasn't been convicted of anything", "And if he had been, his sisters haven't. You don't punish a family for what a son is said to have done, and you don't do it with a bulldozer.", "convicted|family|sisters|punish*|collective|accused|son|innocent|guilt*|trial|judge", "Punishing a household for one person's alleged crime is what the Supreme Court condemned. It had to be addressed."),
    ],
    respondent: [
      arg("r1", "The houses were illegal", "There's no dispute about that. There was no plan and no permission, and a good part of both was on top of a drain. Nobody gets a right to keep an illegal building by having a relative arrested.", "illegal|unauthori*ed|permission|no plan|drain|sanction*|encroach*|no right|built without", "The houses had no permission. A ruling for the families had to say what follows from that."),
      arg("r2", "The Supreme Court left out drains", "Read the judgment to the end. The directions don't apply to structures on a road, a footpath or a water body. A drain is public land in the same way.", "drain|does not apply|don't apply|exception|public place|road|water|excluded|municipal land", "The corporation relies on the exception for public places. Whether it covers this had to be decided."),
      arg("r3", "You can't put back an illegal house", "If {court} orders them to be rebuilt, it's ordering the corporation to break its own by-laws. At the most there might be something for the furniture.", "rebuild|put back|restore|by laws|compensat*|illegal to|money|furniture|order to build", "A court can hardly order an unlawful building to be put up again. What relief is possible needed thought."),
    ],
  },
  provisions: split("in-21 in-300a in-14 in-226 in-19-1-a"), own: [],
  precedents: split("demolition olga maneka nilabati sawhney"),
  form: "written", examination: "You may direct the officers to file further affidavits and to produce their registers. You have five questions.",
  people: [{ id: "commissioner", name: "Mr. R. K. Saxena, IAS", who: "Municipal Commissioner." }, { id: "engineer", name: "Mr. Dinesh Pawar", who: "Junior engineer. His name is on the notice." }],
  questions: [
    ask("q1", "engineer", "The notice", "When did you sign the notice?", "I put my signature on it on 12 April in the evening. I was told that the date should be the date when the file was opened.", "sign*|notice|when|date*|20 march|backdat*"),
    ask("q2", "engineer", "The notice", "Who were the witnesses to its being put up?", "Two sweepers of the ward. They signed a blank sheet. I regret it.", "witness*|who|put up|affixed|saw"),
    ask("q3", "commissioner", "The street", "How many other houses on Tank Road had no permission?", "Ninety. No action has been started against any of them.", "how many|other houses|others|tank road|street|ninety"),
    ask("q4", "commissioner", "The decision", "Who telephoned at 7.45 on the evening of the 12th?", "The call came from the office of the Minister. I don't recall the exact words.", "telephone*|call*|who|7.45|19:45|minister|orders"),
    ask("q5", "commissioner", "The drain", "How much of each house was on the drain?", "A strip at the back, about three feet wide, where the washing place was.", "drain|how much|part|which part|strip"),
    ask("q6", "commissioner", "The families", "Where have the families been living since?", "I'm told in a school until June, and after that with relations. The corporation has a night shelter, but it doesn't take children.", "living|where|since|families|shelter|now"),
    ask("q7", "engineer", "The houses", "What were the houses worth?", "To build again, No. 41 would be about eleven lakh and No. 44 about six. I'm speaking of the structure only.", "worth|value|cost|how much|lakh"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr. Merchant, they were illegal houses. What exactly did your clients lose?", "Fifteen days, {court}, and the chance to say something. They might have paid to regularise it. They might have lost the washing place and kept the rest. At the very least they'd have got the sewing machines out.", "illegal|lose|lost|what did|entitled|right"),
      say("h2", "Can I order an officer to pay out of his own pocket?", "The Supreme Court has said so since November. I'd ask {court2} to think about whose pocket. The junior engineer signed what he was told to sign.", "officer|pocket|personal*|pay|who should"),
    ],
    respondent: [
      say("h3", "Ms. Rathore, when was that notice really put up?", "I've read Mr. Pawar's affidavit, {court}, as {court2} has. I don't think that I can properly say that it was put up on the 20th of March.", "notice|really|when|put up|march|true"),
      say("h4", "If the notice goes, what's left of your case?", "That the houses were unlawful and can't be restored. Any compensation should be for what could lawfully have been saved, and not for a house that should never have been there.", "left|what's left|if the notice|case|remain*"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr. Merchant, your client built a house without permission and kept quiet for twenty-seven years. Why should I help him?", "procedure|notice|hearing|even|illegal|everyone|entitled|law|tax|shelter|punish*|others", "Because even an illegal house has to be dealt with legally. Yes. It's an old idea.", "I asked about what he did, and you've told me about what they did.", "I think the answer was notice and a hearing."),
      grill("The Supreme Court said that its rules don't cover public land. Why isn't a drain public land?", "strip|three feet|only part|most of|road|footpath|listed|washing|narrow|exception|rest of|not the whole", "Three feet at the back. So perhaps they could have taken the washing place and left the house.", "That's about the riot. Deal with the drain, please.", "The corporation has a point about the drain, and you haven't answered it."),
      grill("What do you want? I can't give him back a house he had no right to.", "compensat*|money|declar*|shelter|officer*|responsible|belongings|sewing|rehabilit*|regularis*|value|nilabati", "Money, a declaration and somebody to answer for it. I can do all of those.", "I understand that they're homeless. What's the order?", "I'll have to draft it myself."),
    ],
    respondent: [
      grill("Ms. Rathore, ninety-two illegal houses and two demolished. How were the two chosen?", "can't say|cannot|accept|arrest*|concede|no explanation|complaint|drain|unable|difficult|minister", "I'm grateful to you for not telling me that it was the alphabet.", "I didn't ask if they were illegal. I asked how they were chosen.", "I think that I know how they were chosen."),
      grill("The Minister said that the bulldozers were full of diesel. What am I to make of that?", "unfortunate|political|not the corporation|separate|accept|commissioner|independent|regret*|statement|not evidence", "You say that he's a politician and the decision was the Commissioner's. Then there's the telephone call.", "I asked about the Minister.", "I'll make of it what the newspaper readers did."),
      grill("If I award compensation, how do I value an illegal house?", "belongings|materials|reduced|structure|eleven|six|procedure|loss of chance|furniture|nominal|alternative|less than", "Something for the belongings and something for the chance that they never had. That's a sensible place to begin.", "You'd prefer nothing. Help me in case I don't.", "I'll find a figure somehow."),
    ],
  },
  issues: [
    issue("i1", "Was a fair procedure followed before the houses came down?", "procedure|notice|hearing|fair*|fifteen|15 days|followed|served|rules|process|before",
      { core: "in-21 in-300a", fine: "in-14", lead: "demolition maneka", also: "olga" }, "d1.1 d1.2 d3.2 d3.4 d4.1 d5.2 q1 q2 q5",
      ["whether the notice was real :: notice|backdat*|20 march|12 april|signed|witness*|never saw", "whether the drain takes it outside the rules :: drain|strip|exception|public land|three feet|washing", "that an illegal building still needs a lawful process :: illegal|unauthori*ed|even|permission|still|law"]),
    issue("i2", "Was it really a punishment for the riot?", "punish*|riot|real reason|motive|coincidence|arrest*|targeted|revenge|collective|chosen|singled",
      { core: "in-14 in-21", fine: "in-300a", lead: "demolition", also: "maneka" }, "d2.1 d3.1 d3.3 d5.1 d5.2 q3 q4",
      ["that only these two houses were taken :: two|ninety|92|only|others|street|neighbour*", "the timing and the telephone call :: 12 april|13 april|two days|telephone|call*|urgent|minister|timing|diesel", "that families can't be punished for one member :: famil*|sisters|son|collective|convicted|accused|innocent"]),
    issue("i3", "The houses are gone. What can the court do?", "gone|relief|compensat*|rebuild|what can|order|remed*|pay|responsible|officers",
      { core: "in-226", fine: "in-21 in-300a", lead: "nilabati", also: "demolition olga" }, "d4.3 q6 q7",
      ["what an unlawful house is worth in compensation :: compensat*|lakh|value|worth|belongings|structure|money|sum", "who should be made to answer for it :: officer*|personal*|commissioner|engineer|minister|responsible|inquiry|pocket"], { relief: true }),
  ],
  contradictions: [
    clash("d3.2", "q1", "The Commissioner swore that notice was given on 20 March. The engineer signed it on the evening of 12 April."),
    clash("d3.1", "d5.1", "The Commissioner swore that it was an ordinary drive against encroachments. The machines were hired for two house numbers only, and marked urgent."),
    clash("d3.3", "q4", "He swore that it had nothing to do with the riot. The night before, his office had a call from the Minister."),
    clash("d3.4", "q5", "He says that the houses stood on a drain. It was a three-foot strip at the back."),
  ],
  remedies: [
    order("declare", "Declare that the demolitions were unlawful", "allow part", "says what happened"),
    order("compensation", "Order the corporation to pay compensation for the houses and what was in them", "allow", "follows if it was done as a punishment"),
    order("belongings", "Order compensation for belongings and for the loss of a hearing, but not for the structures", "part", "allows for the fact that the houses had no permission"),
    order("officers", "Direct an inquiry into who ordered it, with the cost to be recovered from those responsible", "allow part", "is what the Supreme Court's directions call for"),
    order("rebuild", "Order the corporation to rebuild the houses where they stood", "", "would have the court ordering something that has no permission"),
    order("minister", "Dismiss the Minister", "", "isn't for a court. He isn't a party, and he answers to the Assembly"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that unlawful buildings on public land were lawfully removed"),
  ],
  values: [
    { name: "nobody losing their home without the law being followed", any: "home|house|law|fair*|hearing|notice|shelter|rule of law|family|families|punish*".split("|") },
    { name: "a city's need to enforce its rules and keep order", any: "rules|order|illegal|permission|city|enforce*|planning|riot|public|corporation".split("|") },
  ],
  learning: {
    precedents: [
      { id: "demolition", say: "Written after several years of scenes like this one. Justice Gavai began by quoting a poem about what a house means to a family, and then set out a procedure in numbered paragraphs that any clerk could follow." },
      { id: "olga", say: "The pavement dwellers won the argument and lost the pavement. It's still the reason that a court will ask where people are supposed to go." },
      { id: "nilabati", say: "Why a High Court can award money in a writ petition without sending people off to a civil court for ten years." },
    ],
    readings: {
      allow: "The notice was signed the night before the demolition and dated three weeks earlier. Two houses out of ninety-two were chosen, and what they had in common was a son in custody. It was a punishment without a trial, of people who weren't accused of anything. That the houses had no permission doesn't make it lawful, and it doesn't make it cheap.",
      part: "There was no real notice and no hearing, and the corporation has to answer for that. But the houses had no permission, and a part of each was on a public drain. The families lost a fair chance and their belongings. Compensation should be for those and not for a building that might have had to come down in any case.",
      dismiss: "Nobody has a right to keep a building that was put up without permission over a municipal drain. The Supreme Court's directions leave such places out. The corporation's paperwork is a disgrace and its officers should answer for it in their department. But what was removed was something that the law never protected. This reading has to face the false date, and it isn't an easy thing to face.",
    },
    history: [
      "The right to property was a fundamental right until 1978, when Parliament took it out and put a plainer promise in Article 300A. It was done to help with land reform. Few people imagined then that the ones who'd come to rely on it most would be people with very little.",
      "The phrase bulldozer justice came into the newspapers around 2017. Houses and shops of people accused of crimes were pulled down in several States, under governments of more than one party.",
    ],
    philosophy: [
      "Thomas Hobbes would have asked whether Devgaon was quieter afterwards. For a while it probably was. Fear is quick and it's cheap.",
      "The older idea is that a punishment without a trial is only force. B. R. Ambedkar told the Assembly that constitutional morality wasn't a natural sentiment and had to be cultivated. A false date on a notice is what it looks like when it hasn't been.",
      "The judge is in an awkward place. The houses were illegal, and so are millions of others that people live in because they have to. The court can't legalise them. It can only insist that when the city comes to the door, it should knock.",
    ],
    consequences: [
      "If the families win, the next commissioner who gets a telephone call in the evening will have a judgment to read out.",
      "If they lose, a building without papers will mean a family that had better not annoy anybody.",
    ],
  },
});
