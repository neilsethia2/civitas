import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, Bill and State. The law and the judgments cited are real. */
export const WAHI = shortCase({
  id: "wahi", jurisdiction: "india", court: "High Court of Udaygiri at Karanpur",
  title: "Udaygiri Nurses' Association v. Principal Secretary to the Governor and another", short: "The Bill in the drawer", number: "W.P. (C) No. 1874 of 2026", heard: "July 2026",
  area: "Governor's powers, making laws", minutes: 30, difficulty: "Hard",
  question: "The Assembly passed a Bill nineteen months ago. The Governor hasn't signed it, sent it back or said why. The Supreme Court says that judges can't set him a deadline. What can they do?",
  intro: [
    "The Udaygiri Hospitals (Safe Staffing) Bill says that a nurse in a private hospital may not be put in charge of more than six patients at once. The Assembly passed it in December 2024. At present some nurses look after twenty-two.",
    "A Bill becomes law when the Governor signs it. Governor R. N. Wahi hasn't signed it. He hasn't returned it or sent it to the President either. When the Chief Minister wrote, his office answered that the Bill was under active consideration. It has said that five times.",
    "In November 2025 the Supreme Court told courts what they may and may not do about this. They may do very little. The nurses say that very little is still something.",
  ],
  names: { petitioner: "the nurses", respondent: "the Governor's office", petitionerCounsel: "Ms. Farah Contractor, Senior Advocate", respondentCounsel: "Mr. Dinkar Joshi, Senior Advocate" },
  calls: { petitioner: "Counsel for the nurses", respondent: "Counsel for the Governor's office", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Udaygiri Nurses' Association", about: "14,000 members. The Bill is about their work." },
    { name: "Principal Secretary to the Governor", about: "Answers for the office. The Governor himself isn't made a party." },
    { name: "State of Udaygiri", about: "The elected government. Supports the nurses, carefully." },
  ],
  chronology: [
    { when: "11 December 2024", what: "The Assembly passes the Bill, 71 votes to 38." },
    { when: "19 December 2024", what: "The Bill reaches the Governor." },
    { when: "May 2025", what: "The Private Hospitals Federation meets the Governor." },
    { when: "20 November 2025", what: "The Supreme Court gives its opinion on Governors and Bills." },
    { when: "March 2026", what: "The nurses come to the High Court." },
  ],
  documents: [
    doc("d1", "File register", "Governor's Secretariat", "Entries from 19 December 2024", [
      "19.12.24 Received: Hospitals (Safe Staffing) Bill. Put up to HG.",
      "03.02.25 Law Officer's note: no repugnancy with any Central law. No constitutional objection. Put up to HG.",
      "14.05.25 Representation of Private Hospitals Federation received by hand. Placed on file.",
      "No further entry.",
    ], { look: "typed", note: "HG means His Excellency the Governor" }),
    doc("d2", "Fifth reply to the Chief Minister", "Principal Secretary to the Governor", "6 January 2026", [
      "I am directed to state that the Bill raises complex legal questions which are under active consideration. A decision will be taken in due course.",
    ]),
    doc("d3", "Affidavit of the Principal Secretary", "Mr. Vikram Sethi, IAS", "20 April 2026", [
      "I say that the Governor is examining whether the Bill conflicts with a Central law and has sought legal advice.",
      "I say that the functions of the Governor are not answerable to any court, and that no time limit can be read into Article 200.",
      "I say that 61 other Bills have been assented to in the same period.",
    ]),
    doc("d4", "Affidavit of Sister Mercy Thomas", "Staff nurse, Karanpur", "9 March 2026", [
      "I say that on the night of 3 January 2026 I had charge of 22 patients on two floors. One of them fell at 4 am and was found at 4.50.",
      "I say that my hospital had engaged 40 nurses in December 2024 because of the Bill and let them go in June 2025.",
    ]),
    doc("d5", "Governor's speech", "Annual dinner of the Private Hospitals Federation", "22 August 2025", [
      "\"Some Bills are best left to mature. I have a deep drawer.\" (Laughter.)",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Nineteen months isn't consideration", "The Supreme Court said prolonged, unexplained and indefinite. {court}, it's been nineteen months, nobody's explained it, and I've asked for an end date and been told in due course.", "nineteen|19|prolonged|unexplained|indefinite|delay|long|in due course|months|inaction", "The test is prolonged, unexplained and indefinite inaction. Whether it was met is the main question."),
      arg("p2", "He has three choices and he's made a fourth", "He can sign it, send it to the President or send it back. He can't put it in a drawer. That's a veto, and nobody gave him one.", "three|options|choices|sign|return|send back|president|veto|drawer|fourth|200", "Article 200 gives a Governor certain choices. Doing nothing isn't among them. That had to be addressed."),
      arg("p3", "We aren't asking you to tell him what to do", "He can return it with a page of complaints if he likes. All that we ask is that he does something, so that the Assembly can do its part.", "something|not asking|any|direct*|limited|which|without telling|decide|choose|only|mandamus", "The nurses ask for a decision and not for a particular one. The limited nature of that needed noticing."),
    ],
    respondent: [
      arg("r1", "No deadlines. The Supreme Court has just said so", "Two judges set timetables for Governors in April 2025, and five judges said in November that it couldn't be done. An order from {court} with a date in it would be the April judgment again by another name.", "deadline*|timeline*|time limit|timetable|no court|november|2025|five judges|set a date|tamil nadu|assent", "The Supreme Court has ruled out fixed timelines. Any order had to respect that."),
      arg("r2", "There is an explanation", "The Governor has a legal doubt about a conflict with Central law. It may be a good doubt or a bad one, but it isn't silence.", "explanation|explained|legal doubt|central law|repugnan*|conflict|advice|reason*|complex", "The office gives a reason for the delay. Whether it's a real one had to be tested."),
      arg("r3", "Courts should stay out of this", "What a Governor thinks about a Bill is between him and the Assembly. If judges start asking what's in his drawer, they'll be in politics by the end of the week.", "stay out|politic*|separation|not for courts|court* should|assembly|discretion|merits|immun*|interfere|justiciable", "How far a court may look into this at all needed an answer, because the Supreme Court has drawn the line narrowly."),
    ],
  },
  provisions: split("in-200 in-226 in-356 in-21 in-14"), own: [],
  precedents: split("assent tngov kesavananda maneka"),
  form: "written", examination: "The Governor can't be questioned. His Principal Secretary can, on affidavit, and so can the State's Law Secretary. You have five questions.",
  people: [{ id: "sethi", name: "Mr. Vikram Sethi, IAS", who: "Principal Secretary to the Governor." }, { id: "law", name: "Ms. Uma Rao", who: "Law Secretary of the State government." }],
  questions: [
    ask("q1", "sethi", "The advice", "When was legal advice sought, and from whom?", "From our Law Officer, in January 2025. His note is dated 3 February 2025. No other advice has been asked for.", "advice|when|who|legal|sought"),
    ask("q2", "sethi", "The advice", "Which Central law is the Bill thought to conflict with?", "I'm not able to name one. The Law Officer didn't find any.", "which|central law|conflict*|repugnan*|name"),
    ask("q3", "sethi", "The delay", "How long did the other 61 Bills take?", "Thirty-four days on average. The longest was ninety-one.", "61|other bills|how long|average|others|days"),
    ask("q4", "sethi", "The delay", "When will there be a decision?", "I'm unable to say. I haven't been given a date, and I have asked.", "when|decision|date|how much longer|end"),
    ask("q5", "sethi", "The Federation", "What did the Private Hospitals Federation ask for in May 2025?", "That the Bill should not be proceeded with until after the next election. I make no comment on that.", "federation|private hospitals|ask*|may|representation|wanted"),
    ask("q6", "law", "The government", "Has the government asked the Governor to sign?", "Five times in writing. The Chief Minister has raised it twice in person.", "government|asked|chief minister|sign|advice|request*"),
    ask("q7", "law", "The Bill", "If he sent it back, what would the Assembly do?", "Pass it again, I should think, perhaps with changes. Then he'd have to deal with it. That's what the Article is for.", "sent it back|return*|assembly|pass|again|would"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Contractor, can I put a date in the order?", "I'd love one, {court}, and I don't think that I can ask for it. I'd ask {court2} to say within a reasonable time, and to give us liberty to come back. He can work out for himself what that means.", "date|deadline|time|order|days|put a"),
      say("h2", "Why shouldn't I simply declare that the Bill is law?", "Because the Supreme Court says that you can't. Two judges did it in April 2025 and five judges said that it was wrong.", "declare|deemed|law|simply|treat|signed"),
    ],
    respondent: [
      say("h3", "Mr. Joshi, what was he considering between February 2025 and now?", "I've asked, {court}. The file doesn't help me. I can't tell {court2} more than is on it.", "considering|february|between|what|doing|now"),
      say("h4", "How long would be too long?", "I accept that there's a point. The Supreme Court says so. I'd say that it's for the Supreme Court to find it. I agree that it gets harder to say so each month.", "too long|how long|point|when|limit"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Contractor, the Supreme Court said that there are to be no timelines. Aren't you asking for one?", "not a date|no date|reasonable|limited|direct|decide|without|prolonged|same judgment|exception|only to act|not asking", "You want a decision, and you don't ask me to say which or by what day. That's inside the line, just.", "You've told me how long it's been. I asked how your order differs from a timetable.", "It sounds to me rather like a timetable."),
      grill("If I direct him to decide and he doesn't, what do I do then? Send a policeman?", "come back|liberty|trust|expect|obey*|constitutional|supreme court|no|explain|public|respect|hope", "No. We rely on people doing what they ought to. It's alarming how often that's the answer.", "That's why he should decide. I asked what happens if he won't.", "I don't suppose that there's an answer to that."),
      grill("The Bill may be a bad one. Hospitals in the hills may close. Should that matter to me?", "not for|assembly|governor can return|no|merits|irrelevant|message|send it back|debate|his reason*|say so", "He can write that on it and send it back. Then they can talk about it. Quite right.", "You're telling me that it's a good Bill. I asked if it matters.", "It doesn't matter to me, though somebody should be thinking about it."),
    ],
    respondent: [
      grill("Mr. Joshi, his own Law Officer found no objection. What's the complex legal question?", "don't know|cannot|file|accept|unable|not identified|concede|no answer|policy|may be|can't say", "You can't tell me. I'm obliged to you for saying so.", "You've told me that it's complex. I asked what it is.", "I don't think that there is one."),
      grill("He told a dinner that he had a deep drawer. Was it a joke?", "joke|light*|unfortunate|regret*|after dinner|accept|context|shouldn't|wish|not evidence|humour", "I expect that it was. The nurse with twenty-two patients may not have laughed.", "I asked about the drawer, Mr. Joshi.", "I'll assume that it was, and that there's also a drawer."),
      grill("Sixty-one Bills in about a month each and this one in nineteen. What should I make of that?", "different|accept|unusual|difficult|no explanation|controversial|suggests|cannot|longer|depends|concede", "You accept that this one's been treated differently. It's a start.", "You keep telling me that there's no time limit. I asked what to make of the difference.", "I'll make of it what anyone would."),
    ],
  },
  issues: [
    issue("i1", "Can a court look at a Governor's delay at all?", "court|look at|review|justiciable|power to|at all|governor's delay|interfere|examine",
      { core: "in-200 in-226", fine: "", lead: "assent", also: "tngov" }, "d3.2",
      ["that the merits of his decision aren't for the court :: merits|decision itself|what he decides|not for|discretion|which option|choice", "that long unexplained inaction is different :: inaction|unexplained|indefinite|prolonged|delay|nothing|sitting"]),
    issue("i2", "Is this delay prolonged, unexplained and indefinite?", "prolonged|unexplained|indefinite|this delay|too long|nineteen|explained|explanation|reason* for",
      { core: "in-200", fine: "in-226", lead: "assent", also: "tngov" }, "d1.2 d1.3 d1.4 d2.1 d3.1 d3.3 d5.1 q1 q2 q3 q4 q5",
      ["how long it's been, next to the others :: nineteen|19|61|34|thirty four|months|average|other bills", "whether the reason given is a real one :: central law|conflict|advice|law officer|repugnan*|legal question|objection|no reason", "whether there's any end to it :: end|date|in due course|drawer|when|indefinite|after the election|unable to say"], { fatal: true }),
    issue("i3", "What order can the court make without going too far?", "order|too far|direct*|relief|what can|deadline|deemed|remed*|limits",
      { core: "in-226 in-200", fine: "", lead: "assent", also: "tngov" }, "q4 q6 q7",
      ["that it can't set a date or treat the Bill as signed :: date|deadline|timeline|deemed|signed|can't|cannot|timetable", "that it leaves the choice to him :: choice|choose|which|any of|leave*|up to him|three|decide"], { relief: true }),
  ],
  contradictions: [
    clash("d3.1", "d1.2", "The Principal Secretary swore that the Governor was examining a conflict with Central law. His own Law Officer had cleared the Bill fourteen months earlier."),
    clash("d2.1", "q2", "The letter speaks of complex legal questions. Asked for one, the office couldn't name it."),
    clash("d2.1", "d1.4", "It's said to be under active consideration. There's been no entry in the file since May 2025."),
    clash("d3.3", "q3", "Sixty-one Bills were signed in the same period, in thirty-four days on average. It shows that the office can work quickly when it wants to."),
  ],
  remedies: [
    order("direct", "Direct that the Governor take one of the decisions open to him under Article 200, within a reasonable time", "allow part", "is the limited order that the Supreme Court left open"),
    order("declare", "Declare that the delay has been prolonged, unexplained and indefinite", "allow", "says what happened and leaves the rest to him"),
    order("reasons", "Ask his office to place a proper explanation on record, and list the case again", "part", "gives one more chance before any direction"),
    order("deemed", "Declare that the Bill is now law", "", "is what the Supreme Court said in November 2025 that courts can't do"),
    order("thirty", "Order him to decide within thirty days", "", "sets a deadline, which the Supreme Court has ruled out"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that the delay hasn't yet crossed the line"),
  ],
  values: [
    { name: "the people's elected Assembly being able to make law", any: "elect*|assembly|people|vote*|democra*|law|parliament|nurses|legislat*|bill".split("|") },
    { name: "each part of the State keeping to its own job", any: "own job|limits|separation|court*|judge*|governor|restraint|boundar*|role|stay out|politic*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "assent", say: "An advisory opinion, given because the President asked for it. It closed the door to deadlines and to deemed assent, and left a small window open. This whole case is about the size of the window." },
      { id: "tngov", say: "If you leaned on this one you'd have been in difficulty. It was good law for about seven months. Checking whether a judgment still stands is half of a lawyer's work." },
      { id: "kesavananda", say: "Nothing to do with Governors, though it's the case that people reach for whenever the structure of the Constitution comes up." },
    ],
    readings: {
      allow: "The Supreme Court used three words, and all three fit. It's been nineteen months when the others took thirty-four days. The only reason given was ruled out by his own Law Officer. Nobody can say when it'll end, and he's made a joke about a drawer. The court can't tell him what to decide or by which day. It can tell him to decide.",
      part: "The delay is long and the explanation is thin. But the line that the Supreme Court drew is a new one, and the office of Governor is owed some courtesy. A court could direct a decision in the most general terms, or ask first for an honest account of what's been going on, and keep the case on its list while it waits.",
      dismiss: "Five judges have just said that time limits can't be read into Article 200 and that what a Governor does with a Bill is mostly not for courts. An explanation has been given, even if it's a poor one. The remedy for a stubborn Governor is political. The government can go to the President, or to the voters. This reading has to explain why nineteen months of nothing isn't the case that the Supreme Court had in mind.",
    },
    history: [
      "Governors come down to us from the Government of India Act of 1935, when they were British and were meant to keep elected ministers in check. The Constituent Assembly thought about electing them, and decided on appointment by the President because two elected heads might quarrel.",
      "The draft of the matching article about the President gave him six weeks to send a Bill back. The Assembly took the figure out and put as soon as possible in its place. Article 200 uses the same words.",
    ],
    philosophy: [
      "Montesquieu wanted power divided so that power could stop power. He was thinking about tyrants. He didn't say what to do when one part stops another by not answering letters.",
      "There's an old distinction between what the law says and what people in office are expected to do. Much of a constitution is the second kind. Once somebody finds that nothing happens if they ignore it, it's very hard to get it back.",
      "You might still hesitate. A judge who orders a Governor about today makes it a little easier for the next judge, whose reasons may be worse. The five judges were worried about that, and they weren't being timid.",
    ],
    consequences: [
      "If the nurses win, they may get the Bill back with objections on it. It'd be progress, since they could argue with objections.",
      "If they lose, a Governor who doesn't like a Bill will know that he needn't say so.",
    ],
  },
});
