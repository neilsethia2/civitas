import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, communities and State. The law and the judgments cited are real. */
export const BHALLA = shortCase({
  id: "bhalla", jurisdiction: "india", court: "High Court of Udaygiri at Karanpur",
  title: "Kiran Bhalla and others v. State of Udaygiri and another", short: "Sixty-two per cent", number: "W.P. (C) No. 5120 of 2024", heard: "January 2025",
  area: "Reservation, equality", minutes: 30, difficulty: "Hard",
  question: "Udaygiri has raised the share of government jobs kept for backward groups from 50 per cent to 62. The Supreme Court has said that half is the normal limit. Is Udaygiri normal?",
  intro: [
    "Two-thirds of Udaygiri is hills. The people there are called the Hill Communities in the State's papers, though they have eleven names of their own. In 2023 a survey found that they were 31 per cent of the population and held 9 per cent of government posts.",
    "In 2024 the Assembly passed an Act without a single vote against. It gave the Hill Communities another 12 per cent, on top of the 50 that was already reserved for others.",
    "Kiran Bhalla came 41st in the exam for 90 posts as junior engineers. Under the old rule she'd have had a job. Tashi Norden, from a village eleven hours from the capital, came 203rd and was given one. You'll find it hard to dislike either of them.",
  ],
  names: { petitioner: "Ms. Bhalla", respondent: "the State", petitionerCounsel: "Mr. Siddharth Bose, Senior Advocate", respondentCounsel: "Ms. Ngawang Lhamo, Advocate General" },
  calls: { petitioner: "Counsel for Ms. Bhalla", respondent: "Counsel for the State", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Kiran Bhalla and six others", about: "Candidates for the post of junior engineer who missed out." },
    { name: "State of Udaygiri", about: "Defends the Act of 2024." },
    { name: "Tashi Norden", about: "Appointed under the new quota. Heard as an affected person." },
  ],
  chronology: [
    { when: "1994", what: "Udaygiri reserves 50 per cent of posts, in three groups." },
    { when: "2023", what: "The Rao Commission surveys the State." },
    { when: "March 2024", what: "The Act is passed. The total goes to 62 per cent." },
    { when: "August 2024", what: "The junior engineers' list comes out." },
    { when: "September 2024", what: "The petition. Appointments are made subject to its result." },
  ],
  documents: [
    doc("d1", "Report of the Rao Commission, summary", "Justice (Retd.) P. Rao", "November 2023", [
      "The Hill Communities are 31.2 per cent of the population. Their share of posts under the State is 9.1 per cent overall, and 2.3 per cent in Group A.",
      "Of 412 habitations in the hill districts, 188 have no road that is open in winter. There are two colleges for a population of nine lakh.",
      "The Commission considers that the situation is extraordinary. It did not have time to examine whether the existing groups could be rearranged within 50 per cent.",
    ]),
    doc("d2", "Statement of objects and reasons", "Attached to the Bill", "March 2024", [
      "The Hill Communities live in remote areas and have remained outside the mainstream of the life of the State. It is necessary to make special provision for them.",
      "The existing reservation of 50 per cent for other groups is not disturbed.",
    ]),
    doc("d3", "Final list, junior engineers", "Public Service Commission", "9 August 2024", [
      "Posts: 90. Unreserved: 34. Reserved under existing heads: 45. Hill Communities: 11.",
      "Last rank appointed, unreserved: 36. Last rank appointed, Hill Communities: 238.",
    ], { look: "typed" }),
    doc("d4", "Affidavit of Kiran Bhalla", "First petitioner", "12 September 2024", [
      "I say that I secured rank 41 and that had the posts been filled as in earlier years I would have been selected.",
      "I say that my father drives an autorickshaw and that I have prepared for this examination for three years.",
    ]),
    doc("d5", "Affidavit of the Secretary, Personnel", "Government of Udaygiri", "4 November 2024", [
      "I say that every alternative was considered before the Act was brought.",
      "I say that the Hill Communities are practically absent from the services.",
      "I say that 64 per cent of the members of the Hill Communities now in service come from three towns in the foothills.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Half means half", "Nine judges said fifty per cent in 1992 and five said it again in 2021. {court}, a State doesn't get out of that by passing a Bill without any votes against it. It only shows that nobody wanted to be the one to object.", "50|fifty|half|limit|ceiling|sawhney|jaishri|nine judges|binding|unanimous*", "The fifty per cent limit binds the High Court. Crossing it had to be justified."),
      arg("p2", "They never tried it within the limit", "The Commission says in so many words that it ran out of time to look. They could have divided the existing fifty again. They didn't, because that would have upset people who vote.", "within|rearrang*|divide*|existing groups|alternative*|never tried|ran out|time to examine|first", "The State's own report says that nobody examined whether it could be done inside 50 per cent. That needed an answer."),
      arg("p3", "It helps the people who need it least", "Two-thirds of the Hill people already in service come from three towns in the foothills with a good road and a coaching centre. The boy from the village eleven hours away is the exception, which is why they brought him to court.", "three towns|foothills|64|who benefits|better off|creamy|coaching|needy|reach*|target*", "Much of the benefit may go to a better-off part of the group. That had to be considered."),
    ],
    respondent: [
      arg("r1", "This is what the exception was for", "Indra Sawhney said that the limit could be relaxed for people in far-flung and remote areas, outside the mainstream. I don't know how to describe the hills any better than that.", "extraordinary|exception*|far flung|remote|mainstream|hills|road*|relax*|sawhney", "The 1992 judgment left an exception for remote people outside the mainstream. Whether this is that had to be decided."),
      arg("r2", "Look at the numbers", "Thirty-one per cent of the people and nine per cent of the posts. In the senior grade it's two in a hundred. {court2} may ask who's been getting the unfair share.", "31|nine per cent|9.1|2.3|represent*|share|numbers|population|senior|under", "The Hill Communities are badly under-represented, and that had to be weighed."),
      arg("r3", "The Assembly knows its own State", "Every party voted for it. People who've never spent a winter up there should be slow to say that it isn't extraordinary.", "assembly|elected|legislat*|parties|vote*|policy|democra*|defer*|judges", "The legislature had a report and was unanimous. How much weight that carries had to be faced."),
    ],
  },
  provisions: split("in-14 in-15 in-16 in-226 in-21"), own: [],
  precedents: split("sawhney jaishri janhit garg"),
  form: "written", examination: "You may direct the State to answer on affidavit. Five questions, to the Secretary and to the Commission's own statistician.",
  people: [{ id: "secretary", name: "Mr. Harish Negi, IAS", who: "Secretary, Personnel." }, { id: "statistician", name: "Dr. Meher Irani", who: "Statistician to the Rao Commission." }],
  questions: [
    ask("q1", "secretary", "Alternatives", "Which alternatives were considered before the Act?", "We discussed dividing the existing 50 per cent. The Minister felt that it would cause agitation in the plains. There's no written record.", "alternative*|considered|other options|divide|within"),
    ask("q2", "secretary", "The hills", "What has the State done about roads and colleges there?", "A third college was sanctioned in 2011. The land has been identified.", "road*|college*|done|hills|school*"),
    ask("q3", "statistician", "The figures", "How do the other reserved groups compare with their share of the population?", "Two are about level. The third is 8 per cent of the population and has 17 per cent of the posts.", "other|groups|compare|existing|population|share"),
    ask("q4", "statistician", "The figures", "Are all eleven Hill Communities in the same position?", "No. Three of them are close to the State average. The other eight are very far below it, and two of those haven't a single gazetted officer.", "all eleven|same|differ*|each|communities|within"),
    ask("q5", "statistician", "The report", "Why was the question of 50 per cent not examined?", "We asked for three more months. We were told that the session was ending.", "why|not examined|time|50|fifty|months"),
    ask("q6", "secretary", "The posts", "How many posts in the hill districts are vacant?", "About four in ten. People from the plains get themselves transferred out within the year.", "vacant|vacanc*|posts|hill districts|empty|unfilled"),
    ask("q7", "secretary", "The appointments", "How many people have been appointed under the new quota?", "1,306. They've all been told that it depends on this case.", "how many|appointed|quota|under the act|new"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr. Bose, if this isn't extraordinary, what would be?", "I accept that the hills are as near as one gets, {court}. What I can't accept is a State that reaches for the exception before it's tried the rule. If they'd looked at the 50 per cent and it couldn't be done, I'd have a harder brief.", "extraordinary|what would|exception|isn't"),
      say("h2", "What should happen to the 1,306 who've already been appointed?", "My clients don't want to see anyone thrown out. They want to be considered for what's left. {court2} can protect the one without upholding the other.", "1,306|appointed|already|happen to|protect"),
    ],
    respondent: [
      say("h3", "Ms. Lhamo, why wasn't the existing fifty per cent looked at?", "Because the Commission was hurried, {court}, and I'd rather say so than have it dragged out of me. I do say that nothing it could have found would have made room for 31 per cent.", "existing|fifty|50|looked at|why|within"),
      say("h4", "Would you accept a limit in time, or to the eight communities that are furthest behind?", "I've no instructions to agree. But I can see that it'd be a different sort of order from striking it down, and it would reach the people that the Act was meant for.", "limit|time|eight|furthest|accept|review"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr. Bose, Indra Sawhney speaks of far-flung and remote areas. Have you seen a map of Udaygiri?", "accept|concede|extreme caution|special case|first try|within|still|not enough|examined|three towns|caution|even so", "You say that being remote opens the door and that they still have to walk through it carefully. All right.", "You've told me what the limit is. I asked you about the exception.", "I have seen the map."),
      grill("Your client came 41st. The boy from the hills came 203rd. Does the exam tell me who'll be the better engineer in the hills?", "not entirely|vacan*|no|rank|only|equal|rules|same chance|merit|agree|don't say|four in ten|opportunity", "Thank you for not pretending that it does. I'm told that four posts in ten up there are empty.", "I didn't ask who did better in the exam. I can read.", "I suspect that it doesn't."),
      grill("If I strike this down, when will a child from those villages sit in an office in the capital?", "roads|college*|rearrang*|redo|again|within 50|data|proper|assembly can|third college|scholarship*|eight", "So the State can do it again and do it properly, and might build the college too. I'd like to believe that.", "That's an answer about your client.", "You don't know, and nor do I."),
    ],
    respondent: [
      grill("Ms. Lhamo, the Commission says that it didn't have time to look inside the fifty per cent. Why isn't that the end of your case?", "couldn't|wouldn't|31|never fit|even if|impossible|accept|no room|numbers|17 per cent|not enough|would not", "You say that it wouldn't have been enough in any case. Somebody should have done the sum.", "I know that they're poor. I asked about the sum that wasn't done.", "It may well be the end of it."),
      grill("Maharashtra had a commission and a unanimous House as well. It lost. What's different about you?", "remote|hills|mainstream|road*|dominant|represent*|far flung|9|nine|politically|not in the services|geograph*|well represented", "They were well represented and powerful, and your people aren't. It's a real difference.", "Every State tells me that it's special. Tell me how.", "I've not heard a difference yet."),
      grill("Two-thirds of those who benefit come from three towns. Is the Act reaching the people in the speech you've just made?", "not yet|eight|sub|accept|limit*|divide|improve|refine|over time|some|concede|norden|fair point", "Not well enough, you say. I appreciate that. It helps me to think about what to order.", "You've given me the average. I asked about the villages.", "I think that it's mostly reaching the towns."),
    ],
  },
  issues: [
    issue("i1", "May a State ever reserve more than half?", "more than half|fifty|50|ever|limit|ceiling|rule|binding|rigid",
      { core: "in-16 in-14", fine: "in-15", lead: "sawhney", also: "jaishri janhit" }, "d2.2 d3.1 d3.2 d4.1",
      ["the fifty per cent rule and where it comes from :: fifty|50|half|rule|nine judges|limit", "that there's an exception, and how narrow it is :: extraordinary|exception*|far flung|remote|narrow|caution|rare"]),
    issue("i2", "Has Udaygiri shown that its situation is extraordinary?", "extraordinary|udaygiri|situation|exceptional|shown|hills|evidence|special|prove*|justified",
      { core: "in-16", fine: "in-14 in-15", lead: "jaishri sawhney", also: "janhit" }, "d1.1 d1.2 d1.3 d2.1 d5.1 d5.2 d5.3 q1 q2 q3 q4 q5 q6",
      ["how remote and how under-represented they are :: remote|road*|31|nine per cent|9.1|2.3|represent*|college*|winter", "whether the State looked at doing it within the limit :: within|rearrang*|divide|existing|examined|alternative*|time|inside", "who inside the group really benefits :: three towns|foothills|64|eight|eleven|communities|benefit*"]),
    issue("i3", "What should happen to the Act and to the people already appointed?", "happen|already appointed|appointments|act|strike|order|relief|1,306|protect|remed*",
      { core: "in-226", fine: "in-16", lead: "", also: "jaishri" }, "d4.1 q7 q4 q5",
      ["the 1,306 people already in their posts :: 1,306|already|appointed|posts|protect*|keep|disturb*", "what the State can do next :: again|fresh|commission|months|data|eight|reconsider|assembly|time|redo"], { relief: true }),
  ],
  contradictions: [
    clash("d5.1", "q1", "The Secretary swore that every alternative was considered. One was mentioned, dropped because of the politics, and never written down."),
    clash("d1.3", "d5.1", "He says that they looked at everything. The Commission says that it had no time to look at the most obvious one."),
    clash("d5.2", "d5.3", "The Hill Communities are said to be practically absent from the services. Most of the ones who are there come from three towns, so some of them aren't absent at all."),
    clash("d2.2", "q3", "The Bill left the other groups alone as if nothing could be moved. One of them has twice its share of posts."),
  ],
  remedies: [
    order("strike", "Strike down the Act so far as it goes above 50 per cent", "allow", "follows if nothing extraordinary has been shown"),
    order("protect", "Leave the 1,306 people already appointed in their posts", "allow part", "separates people who did nothing wrong from a law that did"),
    order("fresh", "Give the State six months to study the matter again, including what can be done within 50 per cent", "allow part", "asks for the work that was skipped"),
    order("narrow", "Uphold the extra quota for the eight communities that are furthest behind, for a limited time", "part", "fits the exception to the people it was made for"),
    order("seventy", "Order the State to raise the figure to 69 per cent", "", "isn't something that anybody asked for or that a court can do"),
    order("nothing", "Dismiss the petition and uphold the Act", "dismiss", "goes with finding that the hills are the exception that was left open"),
  ],
  values: [
    { name: "everyone being considered on the same terms", any: "same|equal*|merit|rank|fair*|exam*|chance|everyone|limit|individual".split("|") },
    { name: "putting right what has been unequal for a very long time", any: "history|unequal|left out|excluded|backward|remote|represent*|hills|correct|disadvantage*|generation*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "sawhney", say: "Nine judges and hundreds of pages. The passage about far-flung and remote areas is a few lines long, and States have been arguing about it ever since." },
      { id: "jaishri", say: "The Maratha case. The judges agreed that the limit stood and that Maharashtra hadn't shown anything extraordinary. It wasn't a remote community or one without influence, and that's where the State here tries to get a hold." },
      { id: "janhit", say: "Gives both sides something. The majority said that the limit wasn't set in stone, and said so in a case about an amendment to the Constitution, which a State can't make." },
    ],
    readings: {
      allow: "Half is the rule, and a High Court can't change it. There's an exception for the truly extraordinary, and the hills may be it. But it has to be used with extreme caution, and the State's own Commission said that it hadn't been given time to see whether the thing could be done inside the limit. That isn't caution. Those already appointed should keep their posts, and the State may try again.",
      part: "The hills are remote, the roads close in winter, and nine in a hundred posts isn't thirty-one. For the eight communities that are furthest behind, this is the exception that was written in 1992. For the three that are near the average it isn't. The extra quota can stand for the eight, for a few years, while the State does the work it skipped.",
      dismiss: "If far-flung areas outside the mainstream means anything, it means villages without a winter road. The figures were collected by a proper commission and every party in the Assembly was persuaded. Even if the old fifty per cent had been divided again, it couldn't have held another 31 per cent of the people. The uneven benefit is a reason to improve the Act and not to end it.",
    },
    history: [
      "Dr Ambedkar told the Constituent Assembly in 1948 that reservation must be confined to a minority of seats, or equality of opportunity would be eaten up by the exception. The fifty per cent rule goes back to that speech, through a judgment of 1962 about Mysore's colleges.",
      "Tamil Nadu has had 69 per cent since the early 1990s, under a law that Parliament placed in the Ninth Schedule of the Constitution. Other States have tried to go above half without that, and most have been stopped by the courts.",
    ],
    philosophy: [
      "Aristotle said that equals should be treated equally and unequals unequally, which everyone agrees with until they're asked who's equal. Ms. Bhalla and Mr. Norden sat the same exam. They didn't have the same eleven years before it.",
      "John Rawls thought that a fair society was one that you'd choose without knowing where you'd be born in it. You might be born to an autorickshaw driver in the capital, or eleven hours up a road that shuts in November. Try to write the rule before you find out.",
      "There's a worry on the other side that's just as honest. If a limit gives way each time the need is real enough, it isn't a limit, and need is never hard to find. Somebody always pays for the exception, and it's usually someone like Ms. Bhalla and not someone with an uncle in the ministry.",
    ],
    consequences: [
      "If Ms. Bhalla wins, the State will have to look hard at how the first fifty per cent is shared, which is what it was trying to avoid.",
      "If the State wins, other States with hills will read the judgment closely, and so will some that haven't any.",
    ],
  },
});
