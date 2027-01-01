import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and places. The law and the judgments cited are real. */
export const PRUITT = shortCase({
  id: "pruitt", jurisdiction: "us", court: "United States District Court for the District of Franklin",
  title: "Naomi Pruitt v. Gerald Stroud", short: "Blocked by the mayor", number: "No. 1:25-cv-00272", heard: "May 2025",
  area: "Free speech, social media, public officials", minutes: 30, difficulty: "Steady",
  question: "A mayor posts about potholes and his grandchildren on the same page, and blocks a woman who keeps asking about the water. Is that his page or the town's?",
  intro: [
    "Gerald Stroud runs a hardware store and is mayor of Alder Falls, population 9,400. He has one Facebook page. It's had his name on it since 2009, and there are more pictures of bass on it than you'd expect.",
    "In August 2024 the town's water turned brown. Stroud posted updates on his page. Naomi Pruitt, a school nurse, asked the same question under eleven of them. He deleted her comments and then blocked her.",
    "She says the mayor can't shut a citizen out. He says it's his page, and that he'd do the same to anyone who was rude about the fish.",
  ],
  names: { petitioner: "the plaintiff", respondent: "the mayor", petitionerCounsel: "Mr. Isaac Brandt", respondentCounsel: "Ms. Colleen Adair" },
  calls: { petitioner: "Plaintiff's counsel", respondent: "Counsel for the mayor", allow: "Judgment for the plaintiff", part: "Judgment for the plaintiff in part", dismiss: "Judgment for the defendant", judgment: "MEMORANDUM OPINION AND ORDER" },
  parties: [
    { name: "Naomi Pruitt", about: "School nurse. Two of her pupils came in with rashes that week." },
    { name: "Gerald Stroud", about: "Mayor since 2018. The job is part time and pays $14,000 a year." },
    { name: "Town of Alder Falls", about: "Not a party. It has its own website and its own Facebook page, which is updated about once a month." },
  ],
  chronology: [
    { when: "2009", what: "Stroud sets up his Facebook page." },
    { when: "2018", what: "He's elected, and changes the heading to \"Gerald Stroud, Mayor of Alder Falls. Husband, Papa, bass fisherman.\"" },
    { when: "August 6, 2024", what: "The water turns brown." },
    { when: "August 6 to 15", what: "Stroud posts nine updates about the water. Pruitt comments on eleven posts." },
    { when: "August 15", what: "He deletes her comments and blocks her." },
    { when: "February 2025", what: "She sues. He unblocks her in March." },
  ],
  documents: [
    doc("d1", "Posts from the page", "Gerald Stroud", "August 2024", [
      "Aug 6. Folks we have a main break on Cutler. Water may look brown. Boil it before you drink it until I say otherwise. Town crew is on it",
      "Aug 9. Grandbaby number three!! Seven pounds two ounces. Papa is a mess",
      "Aug 12. I have directed the water dept to open the hydrants on the east side tonight 9 to 11. Dont do laundry. Questions, put them here and I'll get to them",
      "Aug 14. Four pounds off the dock at Miller's. Not telling you the bait",
    ], { look: "screen", note: "Plaintiff's Exhibit 1" }),
    doc("d2", "Comments by Naomi Pruitt", "From her own screenshots", "August 6 to 15, 2024", [
      "Under the Aug 6 post: What is in it, Gerald? Has anyone tested it?",
      "Under the Aug 9 post: Congratulations. Would you bathe that baby in it?",
      "Under the Aug 14 post: Two kids in my office today with rashes. Was it tested. Yes or no.",
    ], { look: "screen", note: "Plaintiff's Exhibit 2" }),
    doc("d3", "Alder Falls Town Code, section 2-14", "Town of Alder Falls", "In force since 1987", [
      "The mayor shall be the chief executive of the town and shall keep residents informed in any emergency affecting public health or safety.",
      "In such an emergency the mayor may give directions to residents and to any department by any means likely to reach them.",
    ], { note: "Fictional ordinance" }),
    doc("d4", "Declaration of Gerald Stroud", "Defendant", "March 20, 2025", [
      "This is my personal page. I have had it since before I was in office and I will have it after.",
      "I do not use it for town business. If the town has something official to say, it goes on the town website.",
      "I blocked Ms. Pruitt because she brought my granddaughter into it. I would have done the same whatever she thought of the water.",
      "I unblocked her on March 3 on my lawyer's advice and have no plan to block her again.",
    ]),
    doc("d5", "Text messages between the mayor and the town clerk", "Produced by the clerk", "August 15, 2024", [
      "Stroud: that nurse is on every post. 300 people have liked the rash one",
      "Clerk: want me to put the test results on the website",
      "Stroud: not til they come back clean. Im going to block her",
    ], { look: "screen", note: "Plaintiff's Exhibit 7" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "He gave orders on it", "Boil your water. Don't do laundry. I have directed the water department. {court}, a bass fisherman can't direct a water department. That was the mayor talking.", "order*|direct*|boil|water department|water dept|hydrant*|laundry|instruct*|only a mayor|mayor talking|authority", "He used the page to give directions that only a mayor can give. A ruling for him had to explain that."),
      arg("p2", "He asked for questions and she asked one", "He wrote, put them here and I'll get to them. She put one there. It was the one question he didn't want.", "questions|invited|asked for|put them here|i'll get to them|open*|comment*", "He had invited questions on that very post. It needed dealing with."),
      arg("p3", "It wasn't about the baby", "He says it was the remark about his granddaughter. His text says it was the rash, and the three hundred people who liked it.", "text*|rash|300|three hundred|clerk|real reason|test results|embarrass*|viewpoint|criticis*|criticiz*", "His own text gives a different reason from his declaration. That had to be faced."),
    ],
    respondent: [
      arg("r1", "It's his page", "He's had it since 2009. It has his fish on it. Officials are citizens too, and the First Amendment protects him as well as her.", "personal|his page|2009|fish|citizen|private|own rights|grandchild*|family|mixed", "The page was personal long before it was anything else, and officials have speech rights of their own. That needed an answer."),
      arg("r2", "The town has its own page", "If you want the town, there's a website with a seal on it. Nobody gave him a password for this one and nobody can take it away.", "town website|own website|town page|official page|website|seal|elsewhere|other page|once a month", "There was an official page somewhere else. The judgment needed to say why that does or doesn't settle it."),
      arg("r3", "She's unblocked", "She's been back since March and has posted four times. What's left for {court} to do?", "unblock*|march|moot*|again|still|over|past|nominal|dollar|already", "He unblocked her before the hearing. Whether anything is left to decide had to be dealt with."),
    ],
  },
  provisions: split("us-1a us-14a us-1983 code-214 us-2a"),
  own: [{ id: "code-214", name: "Town Code, section 2-14", says: "The mayor shall keep residents informed in an emergency, and may give directions to residents and departments by any means likely to reach them.", reality: "fictional" }],
  precedents: split("lindke halleck uzuegbunam barnette youngstown"),
  form: "live", examination: "A trial without a jury. Three people have given evidence, and you may ask what counsel didn't. You have five questions.",
  people: [{ id: "stroud", name: "Gerald Stroud", who: "The mayor." }, { id: "pruitt", name: "Naomi Pruitt", who: "The plaintiff." }, { id: "clerk", name: "Ms. Dot Farris", who: "Town clerk for 22 years." }],
  questions: [
    ask("q1", "stroud", "The page", "When the water main broke, where else did you put the warning?", "Nowhere, that night. The website needs Dot's computer and she was at her sister's. Everybody in town's on my page anyway.", "where else|anywhere else|other|website|warning|only place"),
    ask("q2", "stroud", "The page", "Has anyone from the town helped you run this page?", "Dot put up the hydrant schedule a couple of times when I was on a ladder. She's got the password.", "help*|staff|run|password|anyone|clerk|dot|who else"),
    ask("q3", "stroud", "The block", "Have you blocked anybody else?", "Four people. One sells gutters. The others, I'd have to say they were on about the water.", "anyone else|anybody else|others|other people|how many ; block*"),
    ask("q4", "stroud", "The block", "What did blocking her stop her from seeing?", "I suppose all of it. I didn't think of that. The boil notice was still on when I did it.", "stop*|see|seeing|miss*|effect|notice|couldn't"),
    ask("q5", "pruitt", "The comments", "Why did you comment on the post about the baby?", "Because that was the one people were reading. I'm not proud of it. I've known Gerald thirty years and I sent a card.", "baby|grand*|why|rude|family"),
    ask("q6", "pruitt", "The block", "How did you find out the boil notice had ended?", "My neighbour told me. I'd been boiling it for six days longer than I needed to.", "find out|notice|end*|miss*|boil*|after"),
    ask("q7", "clerk", "The tests", "When did the test results come back?", "The fourteenth. They weren't clean. There was manganese in it, about twice what you'd want. I told Gerald that morning.", "test*|results|come back|when|clean"),
    ask("q8", "clerk", "The page", "Which page do people in town treat as the official one?", "Well, nobody looks at ours. When the phone rings and someone asks, I tell them to look at Gerald's.", "official|which page|people|treat|use|look"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr. Brandt, is every post on that page the government speaking?", "No, {court}, and we don't say so. He can keep the fish. What we say is that the nine posts about the water were the mayor using the mayor's authority, and that when he blocks someone he blocks her from those as well, because that's how the button works.", "every post|all of it|whole page|fish|personal"),
      say("h2", "She was rude about his granddaughter. Can't he have one rule about that?", "He could have deleted that comment and I'd have stayed home. He deleted all eleven. Ten of them asked if the water was safe.", "rude|granddaughter|baby|delete*|rule"),
    ],
    respondent: [
      say("h3", "Ms. Adair, who can tell the town water department to open the hydrants?", "The mayor can, {court}. But he'd done it by telephone an hour earlier. The post was telling his friends about it. People talk about their work.", "hydrant*|water department|who can|direct*|order"),
      say("h4", "If this was a private page, why does the clerk have the password?", "Because it's a town of nine thousand people and she's his cousin. I'd ask the court not to build a doctrine on it.", "password|clerk|dot|staff|private"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr. Brandt, Lindke says it isn't enough that he's an official. What's your evidence of authority?", "code|2 14|section|ordinance|keep residents informed|emergency|direct*|duty|town code|shall", "The town code. He was under a duty to tell people, and this is where he did it. That's the first half of the test.", "You've told me how the page looked. Lindke says that isn't where I start.", "It was in the exhibits, counsel. Section 2-14."),
      grill("And the second half? How do I know he was using it, and not just chatting?", "i have directed|directed|boil|until i say|orders|instruct*|questions|put them here|only place|nowhere else|post*", "He said I have directed. People don't usually chat like that.", "I have the code. I'm asking about the posts.", "I'll read the posts again."),
      grill("She's been unblocked. What do you want?", "nominal|dollar|declar*|injunct*|again|uzuegbunam|others|past|already happened|policy", "A dollar and a promise. All right.", "I asked what you want me to order, not why he was wrong.", "I'll have to think of something myself."),
    ],
    respondent: [
      grill("Ms. Adair, could your client tell people to boil their water if he weren't the mayor?", "anyone could|anybody|advice|advise*|no|accept|neighbour|neighbor|warn*|friend|concede|share", "Anyone can warn his neighbours. I'm less sure that anyone can say until I say otherwise. But I see the argument.", "That's about the website. I asked about the boil notice.", "I think we both know the answer."),
      grill("He texted that three hundred people liked the one about the rash. What am I to make of that?", "two reasons|both|also|mixed|baby|frustrat*|accept|private page|doesn't matter|does not matter|even if|his own", "You say that even if that was the reason, it was his page and he could have a bad one. That's a proper answer, if you're right about the page.", "I can see he was having a hard week. What about the text?", "I'll give the text the weight it seems to deserve."),
      grill("How is an official supposed to keep his own page and stay out of this court?", "label*|separate|disclaimer|two pages|personal|say so|town page|link|not use|keep town business", "Keep them apart, or say which is which. It would have saved us all a morning.", "I asked what he should do, and not what the plaintiff should have done.", "It would've helped the next mayor if you'd had an answer."),
    ],
  },
  issues: [
    issue("i1", "When he posted about the water, was he acting as the mayor or as himself?", "acting as|as mayor|mayor|official|personal|private|state action|government|authority|capacity|whose page|his page",
      { core: "us-1983 code-214", fine: "us-14a us-1a", lead: "lindke", also: "halleck" }, "d1.1 d1.2 d1.3 d1.4 d3.1 d3.2 d4.1 d4.2 q1 q2 q8",
      ["whether he had authority to speak for the town on this :: code|duty|section|authority|emergency|chief executive|inform*|shall", "whether these posts used it :: directed|boil|order*|instruct*|hydrant*|until i say|used it|water posts", "what to make of the personal posts :: fish|baby|grand*|family|personal|mixed|other posts"]),
    issue("i2", "Did he block her because of what she was saying?", "why he blocked|because of|what she said|viewpoint|criticis*|criticiz*|rude|reason|block*|delet*|censor*|silenc*|free speech|first amendment",
      { core: "us-1a", fine: "us-14a", lead: "", also: "lindke barnette halleck" }, "d2.1 d2.2 d2.3 d4.3 d5.1 d5.2 d5.3 q3 q5 q7",
      ["the reason he gives now :: grand*|baby|family|rude", "the reason he gave at the time :: text*|rash|300|clerk|test*|results|liked|likes", "that he deleted everything and not one comment :: eleven|all|every|delete*|whole|ten of them|one comment|blocked entirely"]),
    issue("i3", "She's been unblocked. What should the court do?", "unblock*|relief|remed*|order|moot*|what should|nominal|dollar|injunct*|declar*|anything left",
      { core: "us-1983", fine: "us-1a", lead: "uzuegbunam", also: "lindke" }, "d4.4 q3 q4 q6",
      ["whether there's anything left to decide :: moot*|nominal|past|already|over|dollar|still|six days|happened", "what would stop it happening again :: again|others|promise|separate|policy|declar*|injunct*|next time|four people"], { relief: true }),
  ],
  contradictions: [
    clash("d4.2", "d1.3", "He swore that he doesn't use the page for town business. On it he told the water department what to do and residents not to do laundry."),
    clash("d4.3", "d5.1", "He swore that he blocked her over his granddaughter. His text that day complains about the comment on the rash."),
    clash("d4.2", "q1", "He swore that official news goes on the town website. He told you the warning went nowhere but his page."),
    clash("d5.3", "q7", "He told the clerk to hold the results until they came back clean. They'd come back the day before, and they weren't."),
  ],
  remedies: [
    order("declare", "Declare that blocking her from the posts about the water violated the First Amendment", "allow part", "says what was wrong without touching the fish"),
    order("nominal", "Award nominal damages of one dollar", "allow part", "marks a violation that is over, as Uzuegbunam allows"),
    order("enjoin", "Forbid him to block residents from any page where he posts directions as mayor", "allow", "stops it happening to the other four"),
    order("handover", "Order him to hand the page over to the town", "", "takes away something that was his before he was mayor. Nobody asked for it, and Lindke points the other way"),
    order("remove", "Remove him as mayor", "", "is for the voters of Alder Falls"),
    order("nothing", "Enter judgment for the mayor", "dismiss", "goes with finding that the page was his own, or that there was nothing left to decide"),
  ],
  values: [
    { name: "people's right to question those who govern them", any: "question*|criticis*|criticiz*|citizen*|accountab*|speech|ask|answer*|voice|public|know".split("|") },
    { name: "an official's right to a life and a voice of his own", any: "private|personal|own|family|his page|human|life|home|grand*|himself".split("|") },
  ],
  learning: {
    precedents: [
      { id: "lindke", say: "Decided fourteen months before your case, and nearly the same story. The Supreme Court set the two-part test and then sent it back without saying who won, so the work was still there to be done." },
      { id: "halleck", say: "The mayor's best friend in the library. It says that hosting other people's comments doesn't turn you into the government." },
      { id: "uzuegbunam", say: "Why the unblocking in March didn't end it." },
    ],
    readings: {
      allow: "The town code made it his duty to inform people in an emergency, and he did it here and nowhere else. That's authority, and he was plainly using it. He shut out a critic because of what she was asking, and the button he pressed cut her off from a safety notice.",
      part: "The page is mostly his. But the water posts were the mayor's, and she should never have been cut off from those or had her questions under them deleted. He was entitled to take down what she said about the baby, and the order should go no further than the water.",
      dismiss: "People talk about their jobs on their own pages. The real orders were given by telephone, the town had an official page, and nothing on this one claimed to speak for it. Lindke warns against treating every mayor who posts about work as the town itself. This reading has to face the town code, and the text.",
    },
    history: [
      "For most of American history, if you wanted to shout at the mayor you went to the meeting. Courts worked out rules for that room slowly: officials can limit time and keep order, but they can't choose speakers by what they're going to say.",
      "Social media moved the room into the mayor's pocket. Courts spent about ten years disagreeing over what that meant. Some asked how the page looked and some asked who was in charge of it, until Lindke said to start with what the official had power to say.",
    ],
    philosophy: [
      "Alexander Meiklejohn, who wrote about free speech in the 1940s, began with the town meeting. What matters there, he said, isn't that everyone speaks but that everything worth saying gets said. Somebody had to ask whether the water had been tested.",
      "Against that is the plain idea that a person doesn't stop being one when he's elected. If every word a part-time mayor writes belongs to the town, fewer people who own hardware stores will run for mayor.",
      "The court can't make him a better mayor or make her more polite. It can say which hat he had on, and that turns out to matter a good deal when the water's brown.",
    ],
    consequences: [
      "If she wins, small-town officials will need two pages, or a habit of saying which hat they're wearing.",
      "If he wins, the quickest way to keep a question off the record is to post the news somewhere personal.",
    ],
  },
});
