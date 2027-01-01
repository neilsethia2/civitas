import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, city and by-law. The judgments cited are real. Set in 2010, before Parliament passed a law on street vendors. */
export const GULAB = shortCase({
  id: "gulab", jurisdiction: "india", court: "High Court of Arunika at Vasantpur",
  title: "Gulab Devi and others v. Vasantpur Municipal Corporation", short: "No carts before the summit", number: "W.P. (C) No. 6102 of 2010", heard: "November 2010",
  area: "Livelihood, trade, city streets", minutes: 25, difficulty: "Steady",
  question: "Forty heads of government are coming to Vasantpur. The city has taken 2,300 food carts off the streets so that they won't have to see them. May a city do that?",
  intro: [
    "Gulab Devi has sold chole kulche outside the High Court for nineteen years. You may have bought some. On 4 October 2010 a municipal lorry took her cart, two gas cylinders and a pot of chickpeas that was still hot.",
    "Two thousand three hundred carts went that week. The corporation says that the pavements have to be clear for a summit in December, and that the vendors can come back afterwards, if they have licences. It stopped giving out licences in 1998.",
    "She's come to court with sixty others. They don't claim to own the pavement. They'd like to know how they're supposed to eat until January.",
  ],
  names: { petitioner: "the vendors", respondent: "the corporation", petitionerCounsel: "Ms. Nandini Sen", respondentCounsel: "Mr. Farhan Qureshi, Standing Counsel" },
  calls: { petitioner: "Counsel for the vendors", respondent: "Counsel for the corporation", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Gulab Devi and sixty others", about: "Sell cooked food from carts in three wards." },
    { name: "Vasantpur Municipal Corporation", about: "Looks after the streets and licenses vendors, or used to." },
  ],
  chronology: [
    { when: "1998", what: "The corporation stops giving licences to street vendors." },
    { when: "August 2010", what: "The summit is announced for 12 to 14 December." },
    { when: "27 September", what: "The corporation resolves to clear three wards." },
    { when: "4 to 9 October", what: "2,300 carts are removed." },
    { when: "18 October", what: "The petition." },
  ],
  documents: [
    doc("d1", "Resolution No. 212", "Standing Committee, Vasantpur Municipal Corporation", "27 September 2010", [
      "Resolved that all handcarts and food vendors be removed from Wards 3, 7 and 11 in view of the forthcoming Summit and for the beautification of the city.",
      "Resolved further that vendors holding valid licences may apply to return after 31 January 2011.",
    ]),
    doc("d2", "Affidavit of the Deputy Commissioner", "Ms. Leela Krishnan", "1 November 2010", [
      "I say that the action was taken to keep the footpaths clear for pedestrians and on grounds of public health.",
      "I say that adequate notice was given by loudspeaker.",
      "I say that an alternative site has been provided at Transport Nagar.",
    ]),
    doc("d3", "Affidavit of Gulab Devi", "First petitioner", "18 October 2010", [
      "I say that I earn about Rs. 300 a day and that four people eat from it.",
      "I say that I have paid the municipal inspector Rs. 20 every day for nineteen years and that he has never given me a receipt.",
      "I say that I went to Transport Nagar. It is fourteen kilometres away and there is nobody there except some lorries.",
    ]),
    doc("d4", "Health inspection summary", "Municipal Health Officer", "July 2010", [
      "Food vendors inspected, Wards 3, 7 and 11: 340. Satisfactory: 291. Warned: 41. Unfit: 8.",
      "Registered restaurants inspected in the same wards: 85. Unfit: 9.",
    ], { look: "typed" }),
    doc("d5", "Traffic survey", "City Traffic Police", "March 2010", [
      "On Court Road and Station Road the carts reduce the footpath to less than one metre for most of the day, and pedestrians walk in the carriageway. Eleven were injured in the last year.",
      "On the other 26 roads surveyed no serious obstruction was noted.",
    ], { look: "typed" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "It's how they live", "Olga Tellis says that if you take away a man's work you take away his life, and that you have to do it fairly. They were given an afternoon and a loudspeaker.", "olga|livelihood|work|life|21|notice|loudspeaker|hearing|fair*|hours|heard", "The right to life includes livelihood and it can't be taken without a fair procedure. That needed an answer."),
      arg("p2", "They can't get the licence they're told to have", "They may come back if they hold a valid licence. The last one was given in 1998. {court}, it's like being told that you may come in by a door that's been bricked up.", "licen*|1998|stopped|can't get|impossible|valid|door|none|refus*", "The corporation asks for licences that it stopped giving in 1998. That had to be dealt with."),
      arg("p3", "It's two roads out of twenty-eight", "The police found a problem on two roads. The corporation cleared three wards. It wasn't for the people who walk here. It was for the ones who'll be driven past.", "two roads|court road|station road|26|three wards|28|too wide|beautif*|summit|all|visitors", "The real obstruction was on two roads. Why three wards were cleared needed explaining."),
    ],
    respondent: [
      arg("r1", "Nobody has a right to a pavement", "Olga Tellis says that too, a few pages on. Footpaths are for walking. Eleven people were knocked down last year because they had to walk in the road.", "no right|pavement*|footpath*|walk*|pedestrian*|eleven|injured|public street|olga|obstruct*", "Nobody has a right to trade on any particular piece of pavement, and people had been hurt. That had to be weighed."),
      arg("r2", "The Constitution allows reasonable limits on trade", "Article 19(6) speaks of the general public. That includes the people with prams, and it includes the city being fit to be seen.", "19(6)|reasonable|restriction*|general public|limit*|trade|interest*|allow*|regulat*", "Trade may be limited in the public interest. Whether this was reasonable had to be decided."),
      arg("r3", "It's three months", "They can go back in February. A summit comes once in a generation, and it'll bring work for everybody.", "three months|temporary|february|january|short|summit|once|return|back|security", "The removal is said to be temporary. Whether that makes a difference needed saying."),
    ],
  },
  provisions: split("in-19-1-g in-19-6 vmc-88 in-21 in-14 in-226 in-19-1-a"),
  own: [{ id: "vmc-88", name: "Vasantpur Municipal Act 1957, section 88", says: "No person shall sell goods on a public street without a licence. The Commissioner may remove anything that obstructs a street, after such notice as is reasonable.", reality: "fictional" }],
  precedents: split("olga chintaman maneka fatehgarh"),
  form: "written", examination: "You may direct the corporation to answer. You have five questions for its officers.",
  people: [{ id: "deputy", name: "Ms. Leela Krishnan", who: "Deputy Commissioner, Vasantpur Municipal Corporation." }, { id: "inspector", name: "Mr. Ramesh Gupta", who: "Licence inspector, Ward 7." }],
  questions: [
    ask("q1", "deputy", "The reasons", "Was the health report put before the Standing Committee?", "No. The Committee was shown photographs of Singapore.", "health|report|committee|shown|before"),
    ask("q2", "deputy", "The notice", "When was the loudspeaker announcement made?", "On 3 October at about five in the evening. The lorries were sent at six the next morning.", "loudspeaker|when|notice|announce*|time"),
    ask("q3", "deputy", "Transport Nagar", "How many vendors have moved to Transport Nagar?", "Nine. I believe that six of them have left.", "transport nagar|how many|moved|alternative|site"),
    ask("q4", "deputy", "Licences", "How many of the 2,300 vendors hold a valid licence?", "Fourteen. We've had about six thousand applications since 1998. They're in a room.", "licen*|how many|hold|valid|applications"),
    ask("q5", "deputy", "The carts", "Where are the carts now?", "In the municipal yard. About four hundred have been sold as scrap. I'm told that was a mistake.", "carts|where|now|property|scrap|yard"),
    ask("q6", "inspector", "Licences", "Did you collect money from vendors who had no licence?", "It was a daily fee. It wasn't entered. Everybody knows about it, sir.", "money|collect*|fee|twenty|rs. 20|receipt|paid"),
    ask("q7", "inspector", "The roads", "Which roads are really blocked by the carts?", "Court Road and Station Road. The rest are all right, except on festival days.", "roads|blocked|which|obstruct*|really"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Sen, could the city clear Court Road and Station Road?", "Yes, {court}, if it gave them proper notice and somewhere nearer than fourteen kilometres. I wouldn't be able to stand here and say that people should be knocked down.", "court road|station road|clear|two roads|could"),
      say("h2", "And for the three days of the summit itself?", "If the police say that a street has to be empty for security, they'd accept it. They'd lose three days. What they've lost is four months.", "three days|summit|security|itself|during"),
    ],
    respondent: [
      say("h3", "Mr. Qureshi, was it for the pedestrians or for the visitors?", "The resolution says the Summit, {court}, and I can't rewrite it. The pedestrians came in with the affidavit. They're real people, all the same.", "pedestrian*|visitors|summit|reason|really for"),
      say("h4", "How is anybody supposed to get a licence?", "At present they can't. I've told my clients that it isn't an easy thing to defend, and they've told me to do my best.", "licen*|how|get|supposed|apply"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Sen, my clerk was knocked down on Court Road in March. What do I tell him about your clients' rights?", "two roads|move|regulat*|agree|clear those|sorry|relocat*|zone*|not there|one metre|accept|space", "That you'd give up those two roads. He'll be glad to hear it, and it's a sensible answer.", "I asked about Court Road, and you've given me the whole city.", "I'll tell him that nobody had an answer."),
      grill("They've no licences. They've been breaking the law for years. Why should I help them?", "1998|can't get|refus*|stopped|six thousand|applications|paid|inspector|impossible|room|not their fault|collected", "They applied and the forms are in a room. And somebody's been taking twenty rupees a day. Yes.", "You say that they're poor. I asked why they've no licence.", "I might have been told about the six thousand applications."),
      grill("If I let them stay, every city in the State will lose control of its streets. Won't it?", "no|regulat*|licen*|zones|reasonable|notice|still can|control|rules|plan|scheme|number*|manage", "It can control them. It just has to do it properly and with a system. I'd settle for that.", "I'm asking about the next city.", "It's what the corporation is afraid of, and you've not put its mind at rest."),
    ],
    respondent: [
      grill("Mr. Qureshi, eight carts unfit and nine restaurants unfit. How many restaurants did you remove?", "none|accept|no|licensed|different|concede|notice*|not removed|fair point|health", "None. I thought so. I'll leave public health on one side, then.", "I didn't ask about the carts.", "It wasn't any, was it?"),
      grill("You gave them thirteen hours and a loudspeaker. Is that reasonable notice?", "short|accept|no|urgent|summit|could have|should have|concede|regret*|known|more", "You don't say that it was. I'm grateful.", "You've told me that notice was given. I asked if it was reasonable.", "It doesn't sound very reasonable to me."),
      grill("Transport Nagar is fourteen kilometres away and it's full of lorries. Who chose it?", "don't know|available|only land|accept|unsuitable|look again|nearer|not ideal|vacant|municipal|find", "It was empty, and now we know why. You'll look for somewhere nearer.", "I've been told that a site was provided. I'm asking about the site.", "Somebody who's never tried to sell a kulcha to a lorry."),
    ],
  },
  issues: [
    issue("i1", "Was it a reasonable restriction on their trade?", "reasonable|restriction|trade|occupation|pavement|public interest|footpath*|wide|19(6)|justif*",
      { core: "in-19-1-g in-19-6", fine: "in-14 vmc-88", lead: "chintaman", also: "olga" }, "d1.1 d2.1 d4.1 d4.2 d5.1 d5.2 q1 q7",
      ["what the carts were really removed for :: summit|beautif*|visitors|singapore|real reason|health|photograph*", "the two roads where there is a problem :: two roads|court road|station road|injured|eleven|one metre|pedestrian*", "the other twenty-six :: 26|twenty six|other roads|three wards|too wide|all|everywhere|no obstruction"]),
    issue("i2", "Was it done by a fair procedure?", "procedure|notice|fair*|hearing|loudspeaker|process|livelihood|done properly|how it was done",
      { core: "in-21 vmc-88", fine: "in-14", lead: "olga maneka", also: "" }, "d2.2 d2.3 d3.1 d3.2 d3.3 q2 q3 q4 q5 q6",
      ["that their living depends on it :: livelihood|300|eat|living|work|four people|earn*", "the notice they were given :: loudspeaker|notice|thirteen|evening|morning|hours|heard", "the licences that nobody could get :: licen*|1998|six thousand|applications|fourteen"]),
    issue("i3", "What should be done before the summit and after it?", "before the summit|after|what should|order|relief|return|direct*|remed*|scheme",
      { core: "in-226", fine: "vmc-88", lead: "", also: "olga" }, "d1.2 q4 q5 q7",
      ["the carts that were taken, and the ones that were sold :: carts|return*|scrap|sold|compensat*|four hundred|yard", "how the city should deal with vendors from now on :: licen*|scheme|zones|plan|applications|regulat*|system|policy"], { relief: true }),
  ],
  contradictions: [
    clash("d2.1", "d1.1", "The affidavit says pedestrians and public health. The resolution says the Summit and beautification."),
    clash("d2.1", "d4.2", "Public health was given as a reason. Restaurants did worse in the same inspection and none was touched."),
    clash("d2.2", "q2", "Adequate notice was a loudspeaker at five in the evening for lorries at six the next morning."),
    clash("d2.3", "d3.3", "The alternative site is fourteen kilometres away, and there's nobody there to sell to."),
    clash("d1.2", "q4", "Vendors with licences may come back. Fourteen people out of 2,300 have one."),
  ],
  remedies: [
    order("return", "Order the carts to be given back, and compensation for the four hundred that were sold", "allow part", "puts right what shouldn't have been done whatever else is true"),
    order("back", "Let the vendors go back at once to all three wards", "allow", "follows from finding the whole clearance unlawful"),
    order("two", "Let them go back to every road but Court Road and Station Road", "part", "takes account of where people were being hurt"),
    order("licences", "Direct the corporation to decide the six thousand applications within six months", "allow part", "gets at the cause of the trouble"),
    order("summit", "Cancel the summit", "", "isn't in the power of this court, and the vendors haven't asked"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that it was a reasonable and temporary measure"),
  ],
  values: [
    { name: "people being able to earn their own living", any: "living|livelihood|work|earn*|eat|poor|trade|cart*|feed|vendors".split("|") },
    { name: "streets that everyone can use", any: "street*|walk*|footpath*|pavement*|pedestrian*|everyone|public|city|space|safe*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "olga", say: "Both sides quoted it and both were right. It says that livelihood is part of life, and it says that nobody has a right to encroach on a pavement. You have to hold the two together." },
      { id: "chintaman", say: "A law stopped people in some villages from making beedis during the farming season. The Court said that it went much further than it needed to. Three wards for two roads is the same kind of mistake." },
      { id: "maneka", say: "Why it isn't enough to say that there was a procedure. Somebody has to ask if it was any good." },
    ],
    readings: {
      allow: "The carts went because of the visitors, and the resolution says so. Health and pedestrians were thought of afterwards. Thirteen hours isn't notice, a lorry park isn't an alternative, and a licence that nobody can get isn't a fair condition. The whole clearance was unreasonable and was carried out unfairly, and they should go back while the city does it properly.",
      part: "On two roads people were being knocked down, and the city has to be able to do something about that. On the other twenty-six there wasn't a problem, and a summit isn't one. Nobody should have lost a cart overnight. Clear the two with proper notice, let the rest go back, and open the room with the applications in it.",
      dismiss: "Nobody has a right to a particular bit of pavement, and a city may decide how its streets are to look and work. This is for about four months, for an event that's good for everyone. The notice was poor and the sale of four hundred carts was wrong, and the corporation should pay for those. But the decision to clear the wards was its own to make.",
    },
    history: [
      "In 1989 the Supreme Court said that hawking was an occupation protected by Article 19(1)(g), and that cities could regulate it but couldn't treat it as a nuisance. Most of them went on treating it as a nuisance.",
      "In 2014, after years of campaigning by vendors, Parliament passed a law to protect them. It calls for surveys, certificates and town vending committees, and says that nobody should be moved until the survey has been done. If this case were heard today it would begin with that Act.",
    ],
    philosophy: [
      "John Locke thought that you came to own things by mixing your labour with them. Nineteen years of chickpeas on the same spot is a good deal of labour. He was thinking of fields, and a pavement belongs to everyone, which is exactly the difficulty.",
      "Jane Jacobs wrote that a street is safe when there are people on it with a reason to be there. She'd have said that Gulab Devi was doing some of the corporation's work for nothing.",
      "Who is a city for? A great many cities have been cleaned up for visitors who stayed for three days. The ones who were moved had generally been there for longer.",
    ],
    consequences: [
      "If the vendors win, the delegates will see some carts. One or two may stop for lunch.",
      "If they lose, the twenty rupees a day will go up when they come back.",
    ],
  },
});
