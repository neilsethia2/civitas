import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, programme and software. The Constitution and the judgments cited are real. */
export const HALLORAN = shortCase({
  id: "halloran", jurisdiction: "us", court: "United States District Court for the District of Franklin",
  title: "Beth Halloran and others v. Director, Franklin Department of Human Services", short: "The computer that cut the hours", number: "No. 2:24-cv-01033", heard: "January 2025",
  area: "Due process, welfare, automated decisions", minutes: 30, difficulty: "Demanding",
  question: "A computer has cut the home care of 4,100 disabled people. Nobody at the department can say why it picked them. Is a letter enough?",
  intro: [
    "Beth Halloran has multiple sclerosis. For six years the State paid for a carer to come for eight hours a day, which is why she could live in her own flat. In March 2024 a letter told her that it would now be four.",
    "The letter gave one reason: her score had changed. A nurse used to decide these things by visiting. Now the nurse fills in 212 boxes and a program called CarePath works out the hours.",
    "Her hours dropped ten days after the letter. Her hearing was listed for eleven weeks after that. She and 4,100 others say that's the wrong way round.",
  ],
  names: { petitioner: "the plaintiffs", respondent: "the department", petitionerCounsel: "Ms. Priya Raman", respondentCounsel: "Mr. Douglas Hale, Assistant Attorney General" },
  calls: { petitioner: "Plaintiffs' counsel", respondent: "Counsel for the department", allow: "Judgment for the plaintiffs", part: "Judgment for the plaintiffs in part", dismiss: "Judgment for the defendant", judgment: "FINDINGS OF FACT AND CONCLUSIONS OF LAW" },
  parties: [
    { name: "Beth Halloran", about: "52. She can't get out of bed without help. She used to teach maths." },
    { name: "The class", about: "4,100 people whose hours were cut between March and September 2024." },
    { name: "Department of Human Services", about: "Runs the home care programme. It bought CarePath in 2023 for $3.8 million." },
  ],
  chronology: [
    { when: "2018", what: "Ms. Halloran is assessed by a nurse. Eight hours a day." },
    { when: "January 2024", what: "CarePath goes live." },
    { when: "February 20, 2024", what: "A nurse visits and fills in the form. He tells her nothing has changed." },
    { when: "March 11", what: "The letter: four hours from March 21." },
    { when: "April 9", what: "She falls in the bathroom and is on the floor for five hours." },
    { when: "June 6", what: "Her hearing. The hours are put back to eight." },
  ],
  documents: [
    doc("d1", "Notice of change in services", "Department of Human Services", "March 11, 2024", [
      "Your authorized hours will change from 8.0 to 4.0 per day effective March 21, 2024.",
      "Reason for change: Your assessment score has changed.",
      "If you disagree you may ask for a hearing. Your hours will change on the date above whether or not you ask for one.",
    ]),
    doc("d2", "Nurse's assessment notes", "R. Dunleavy, RN", "February 20, 2024", [
      "Client unable to transfer, toilet or prepare food without assistance. No change from 2018 except weaker on left side.",
      "Told client I would expect hours to stay the same or go up.",
    ], { look: "typed" }),
    doc("d3", "CarePath contract, schedule B", "Department and Veridian Analytics", "June 2023", [
      "The Department acknowledges that the scoring formula is a trade secret and agrees not to disclose it to any person, including recipients of services.",
      "The Contractor does not warrant that outputs are free from error.",
    ]),
    doc("d4", "Declaration of the program director", "Helen Marsh", "November 4, 2024", [
      "CarePath makes decisions fairer. Before it, two people with the same needs in different counties could receive very different hours.",
      "Recipients who ask for a hearing receive a full explanation of their score.",
      "Keeping everyone's hours unchanged while hearings are pending would cost about $2.1 million a month.",
    ]),
    doc("d5", "Internal email, CarePath support", "Department of Human Services", "April 2, 2024", [
      "Veridian confirms the diabetes field and the MS field were swapped in the January release. Affects about 600 clients. Patch is scheduled for May.",
      "Do we tell them? Legal says hold until patch is in.",
    ], { look: "screen", note: "Plaintiffs' Exhibit 12" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "You can't answer a number", "Your score has changed. That's the whole reason. {court}, she taught maths for twenty years and she couldn't tell you what was wrong with it, because they won't say how it's done.", "score|reason*|explain*|notice|letter|number|why|trade secret|formula|understand|understood", "The letter gave no reason that anyone could answer. Whether that's proper notice had to be decided."),
      arg("p2", "First you take away the carer, then you listen", "Ten days to lose the help and eleven weeks to be heard. Goldberg says that when it's what you live on, the hearing comes first. She was on a bathroom floor in between.", "before|first|eleven weeks|ten days|goldberg|floor|fell|wait*|pending|in between|after", "She lost her hours long before she was heard. The timing needed a proper answer."),
      arg("p3", "Most of them won", "Of the people who got as far as a hearing, seven in ten had their hours put back. If a thermometer were wrong seven times in ten, you'd stop taking your temperature with it.", "seven in ten|70|most|won|error*|mistake*|wrong|reversed|put back|swapped|600|rate", "The error rate was very high among those who appealed. Mathews makes that count, and it needed dealing with."),
    ],
    respondent: [
      arg("r1", "Eldridge lost this argument", "He was disabled, his payments were stopped on paper, and his hearing came later. The Supreme Court said that was fine. Mathews and not Goldberg is the rule for disability.", "mathews|eldridge|disability|paper|later hearing|after|goldberg|welfare|need*|difference|not based on need", "Mathews v. Eldridge allowed disability payments to stop before a hearing. It had to be followed or told apart."),
      arg("r2", "It costs two million a month", "That money comes out of the same programme. Every hour we keep paying for someone who doesn't need it is an hour that somebody on the waiting list doesn't get.", "2.1 million|two million|cost*|money|budget|waiting list|burden|expens*|afford", "Keeping hours in place would cost a lot, out of money meant for others. It had to be weighed."),
      arg("r3", "Nurses weren't consistent either", "Before CarePath, your hours depended on which county you lived in and which nurse turned up. A formula treats everybody the same. That's a kind of fairness too.", "consisten*|nurse*|county|counties|same|formula|fairer|before carepath|human|uniform|equal*", "The old system had its own unfairness. A ruling against the program had to recognise that."),
    ],
  },
  provisions: split("us-14a us-1983 hs-9 us-2a"),
  own: [{ id: "hs-9", name: "Home Care Act, section 9", says: "A person who meets the criteria shall receive the hours of care that are reasonably necessary to live safely at home.", reality: "fictional" }],
  precedents: split("goldberg mathews mullane goss carpenter"),
  form: "live", examination: "A trial without a jury. Three witnesses have given evidence. You may put five questions of your own.",
  people: [{ id: "marsh", name: "Ms. Helen Marsh", who: "Program director at the department." }, { id: "dunleavy", name: "Mr. Ray Dunleavy, RN", who: "The nurse who assessed Ms. Halloran." }, { id: "sethna", name: "Dr. Arun Sethna", who: "Computer scientist. Called by the plaintiffs." }],
  questions: [
    ask("q1", "marsh", "The reasons", "Can you tell me why Ms. Halloran's hours went from eight to four?", "I can tell you that her score went from 71 to 38. I can't tell you which answers did that. We're not allowed to see that part.", "why|halloran|eight to four|reason|tell me|explain"),
    ask("q2", "marsh", "The hearings", "How many people asked for a hearing, and how did they do?", "Of 4,100, about 900 asked. We've heard 612. The hours were restored in 437 of them.", "how many|hearing*|appeal*|restored|won|outcome"),
    ask("q3", "marsh", "The error", "When were people told about the swapped fields?", "They weren't. We fixed it in May. People who'd been affected were to be picked up at their next annual review.", "swap*|error|told|field*|diabetes|600|mistake|bug"),
    ask("q4", "marsh", "The hearings", "Why does it take eleven weeks?", "We have five hearing officers. We had five when it was ninety cases a year.", "eleven weeks|so long|delay|why|officers|take"),
    ask("q5", "dunleavy", "The visit", "Could you have changed the number of hours yourself?", "No. Before January I could write a reason and my supervisor would sign it. Now there isn't a box for that.", "change*|yourself|override|overrule|nurse|discretion"),
    ask("q6", "dunleavy", "The visit", "How many hours would you have given her?", "Eight. Nine, if I'm honest.", "how many|would you|hours|given|opinion"),
    ask("q7", "sethna", "The program", "Is there anything wrong with using a program for this?", "Not in itself. I build them. You need to be able to ask it why, and somebody has to be able to overrule it. This one has neither.", "wrong with|program|computer|algorithm|in itself|in principle|using"),
    ask("q8", "sethna", "The program", "Could the letter have given real reasons?", "Easily. It's a weighted sum. You could print the five answers that moved the score most. It'd be a day's work.", "letter|reasons|could|print|explain|easy|possible"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Raman, do you want me to switch the program off?", "No, {court}. They can keep it. We want it to have to show its working, and we want nobody to lose an hour until somebody who can say yes has listened to them.", "switch|off|ban|stop using|program|want"),
      say("h2", "Who pays the two million a month?", "The State does, for a while. But if seven in ten of these cuts were wrong, most of that isn't extra money. It's money that they owed in the first place.", "pays|cost|two million|money|who|month"),
    ],
    respondent: [
      say("h3", "Mr. Hale, if your own director can't explain the decision, how was Ms. Halloran supposed to challenge it?", "By saying what she needs, {court}, which she did, and she won. She didn't have to beat the formula. She only had to show that she needed eight hours.", "explain|challenge|director|how was|supposed|understand"),
      say("h4", "You knew in April that six hundred scores were wrong. Why did nobody write to them?", "I can't give you a good answer to that. It was the wrong decision. I'd only say that it's one error, now mended, and that it doesn't make the whole design unlawful.", "april|six hundred|600|swap*|write|told|knew"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Raman, in Mathews the Court let them stop a disabled man's payments before a hearing. Why isn't that the end of it?", "need|risk|error|medical|doctor*|records|explained|reason*|files|live on|carer|care|different|seven|70|told him", "So he was told why, by people who'd read his doctors, and the risk of a mistake was low. Here it's seven in ten. I see the difference.", "You've told me how hard this was for her. Mr. Eldridge had a hard time too.", "I'll have to go through the three factors on my own."),
      grill("What should the letter have said?", "reasons|which answers|why|nurse|assessment|changed|score means|how to|explain|top five|form|facts", "What changed, and why it mattered. It doesn't sound like much to ask.", "I know what it did say. I asked what it should have said.", "I'd have liked a draft."),
      grill("If I keep everyone's hours as they were, some people who don't need the care will go on getting it. Is that fair on the waiting list?", "temporary|weeks|quick*|risk|most|error|interim|until|short|more officers|balance|greater harm|worse", "You say that it's a cost for a few weeks against a woman on a floor. It's an answer.", "I asked about the people who are waiting. They aren't here to speak for themselves.", "Somebody ought to have spoken for them."),
    ],
    respondent: [
      grill("Mr. Hale, read me the reason in the letter.", "score|changed|that's all|one line|short|accept|brief|hearing|can ask|could have said more", "Your assessment score has changed. Six words if you count them kindly. Thank you.", "I'm looking for the reason and not the procedure.", "It says that her score changed, counsel."),
      grill("Seven in ten. At what point does a department stop trusting its own computer?", "only those who|selected|self selected|900|612|appealed|strongest cases|rest|not all|4,100|who asked|sample", "So the ones who complain are the ones with something to complain about. That's a fair point about the number, as far as it goes.", "I know that it's improving. I asked about the seven in ten.", "I think the answer is some way before seven."),
      grill("What's the burden of telling people why?", "trade secret|contract|little|small|not much|accept|could be done|renegotiat*|vendor|day's work|cost|hearing", "Not very heavy, then, apart from a contract that you needn't have signed.", "That's the cost of the care. I asked about the cost of an explanation.", "Dr. Sethna said it was a day's work. Nobody's told me he was wrong."),
    ],
  },
  issues: [
    issue("i1", "Did the letters tell people enough to challenge the decision?", "letter*|notice|told|tell people|reason*|explain*|enough|challenge|understand|score|inform*",
      { core: "us-14a", fine: "hs-9", lead: "mullane", also: "goss goldberg" }, "d1.1 d1.2 d1.3 d3.1 d4.2 q1 q8",
      ["what the letter said :: score|changed|one line|no reason|letter said|number", "that the formula was kept secret :: secret|trade|formula|disclose*|contract|not allowed|hidden", "how easy it would have been to say more :: easy|easily|print|day's work|could have|five answers|simple"]),
    issue("i2", "Should there have been a hearing before the hours were cut?", "before|hearing first|prior|timing|hearing before|cut|wait*|eleven weeks|pre termination|in advance|too late|goldberg|mathews",
      { core: "us-14a hs-9", fine: "", lead: "mathews goldberg", also: "goss" }, "d1.3 d2.1 d2.2 d3.2 d4.1 d4.3 d5.1 d5.2 q2 q3 q4 q5 q6",
      ["what people stood to lose :: floor|fell|bed|safe*|live at home|needs|carer|care|lose", "the risk of a mistake :: error*|mistake*|wrong|437|seven|70|swapped|600|risk", "the burden on the department :: cost*|million|burden|budget|waiting list|money|officers"]),
    issue("i3", "What should the court order for the 4,100?", "order|relief|remed*|4,100|what should|restore|reinstate|class|everyone|from now on|new letters",
      { core: "us-1983", fine: "us-14a hs-9", lead: "", also: "goldberg mathews" }, "q3 q7 q8",
      ["those whose hours are still cut :: restore|reinstate|put back|still cut|everyone|4,100|600|hours back", "whether the department can keep using the program :: program|carepath|computer|keep|use|override|explain|nurse"], { relief: true }),
  ],
  contradictions: [
    clash("d4.2", "q1", "The director swore that people get a full explanation at the hearing. She told you that the department isn't allowed to see how a score is made."),
    clash("d4.2", "d3.1", "The director swore that people get a full explanation. The contract forbids the department to give one."),
    clash("d4.1", "d5.1", "The director says that the program is fairer. Two months after it started, six hundred people had been scored for the wrong illness."),
    clash("d2.2", "d1.1", "The nurse who saw her expected her hours to stay or go up. Three weeks later they were halved."),
  ],
  remedies: [
    order("restore", "Put everyone's hours back to what they were until they've had a proper notice and a hearing", "allow", "goes with finding that the hearing had to come first"),
    order("letters", "Order new letters that say which answers changed the score", "allow part", "cures the notice"),
    order("six", "Put back the hours of the 600 whose illness was recorded wrongly", "part allow", "deals with an error that the department admits"),
    order("override", "Require that a nurse or supervisor be able to overrule the score, with reasons", "allow part", "puts a person back in the decision"),
    order("ban", "Forbid the department to use any computer program for these decisions", "", "goes further than the plaintiffs ask, and nothing in the Constitution requires it"),
    order("nothing", "Enter judgment for the department", "dismiss", "goes with finding that a letter and a later hearing were enough"),
  ],
  values: [
    { name: "the dignity of being given a reason and a hearing", any: "dignity|reason*|heard|hearing|explain*|listen*|person|human|respect|fair*".split("|") },
    { name: "a fair share-out of limited public money", any: "money|budget|cost*|waiting list|others|public|limited|resources|share|consistent|taxpayer*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "goldberg", say: "The high-water mark. Justice Brennan wrote about people with nothing else to live on, and said that efficiency wasn't the only thing that mattered." },
      { id: "mathews", say: "Six years on, the Court drew back and gave judges a set of scales in place of a rule. Nearly every due process case since has been argued on those three factors." },
      { id: "mullane", say: "About a bank and a newspaper notice. It survives because of one idea, which is that notice has to be meant to reach people and not just to tick a box." },
    ],
    readings: {
      allow: "A letter that says your score has changed tells you nothing that you can answer. People who can't get out of bed without help are in Goldberg's position and not Eldridge's, and with seven cuts in ten overturned, the risk of error is as bad as it gets. The hearing had to come first.",
      part: "The notice was hopeless and has to be done again with reasons, and the six hundred must have their hours back. But Mathews is still the law, the money is limited, and a quick hearing after a clear letter may be enough for the rest. The department needs more hearing officers and not a ban.",
      dismiss: "The Supreme Court has held that disability benefits can be stopped on paper if a full hearing follows. That's what happened here, and Ms. Halloran won hers. The seven in ten are the strongest few hundred cases out of four thousand. The swapped fields were a bad mistake, and a mistake isn't the same as an unlawful system.",
    },
    history: [
      "For a long time American law treated welfare as a gift, and nobody has a right to a hearing about a gift. In 1964 a Yale professor called Charles Reich wrote an article arguing that so much of people's lives now depended on government payments and licences that the law ought to treat them as a kind of property. The Supreme Court cited him in Goldberg.",
      "The machines came later. Several States moved decisions about care and benefits into software in the 2010s, and several were sued. The arguments in those cases were very like the ones in this file: what was it told, what did it do with it, and whom do you ask?",
    ],
    philosophy: [
      "Max Weber thought that modern government would work like a machine, and meant it partly as praise. A good official applies the rule without love or hatred. CarePath is what that looks like when you take the official out.",
      "What's missing, Ms. Halloran might say, is someone to argue with. Reasons aren't only useful for spotting mistakes. Giving one is how you show a person that you think they're owed an answer.",
      "The court can't decide how many hours is enough. That's the department's job, and then the legislature's. It can insist that whoever decides should be able to say why, and that's an old demand, even if it's being made of something new.",
    ],
    consequences: [
      "If the plaintiffs win, the next contract for software like this will have a clause that lets the department explain it.",
      "If they lose, a government can turn a hard decision into a number, and a number is very difficult to argue with.",
    ],
  },
});
