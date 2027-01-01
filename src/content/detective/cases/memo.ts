import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional hospital, people and town. */
export const MEMO = investigation({
  id: "memo", title: "The Memo About Ward 6", place: "Tarn Valley", theme: "Leaks and forgeries", minutes: 45, difficulty: "Hard",
  line: "A leaked memo says that the public were only asked about a ward closing after it had been decided. The hospital says that it's a fake.",
  intro: [
    "Ward 6 at Tarn Valley Hospital has twenty-two beds and looks after old people with broken hips. On 2 March 2026 the hospital trust asked the public what they thought about closing it.",
    "On 11 May somebody put a memo through the door of the Tarn Valley Echo. It's dated 3 February and signed by the director of operations. It says that the decision has been taken and the consultation is \"a formality\".",
    "The trust says that it's a forgery. If that's right, does it mean that the story isn't true? You've eight days.",
  ],
  days: 8, span: ["2026-01-01", "2026-05-20"],
  people: [
    { name: "Colin Farrow", about: "Director of operations. His name is on the memo." },
    { name: "Dr Anita Bose", about: "Chief executive of the trust." },
    { name: "Gwen Pritchard", about: "Ward sister on Ward 6 and a union representative." },
    { name: "Hugh Lacey", about: "Finance director." },
  ],
  allegations: [
    alleged("a1", "The leaked memo is a genuine document of the trust", "The Tarn Valley Echo", "0 0 .6 1", "d1.1 d1.3 d5.1 d6.1 d7.1 q2 q3",
      "Contradicted. It carries a name that the trust didn't have until April, a reference number that belongs to a memo about the car park, and the signature of a man who was on leave in Portugal."),
    alleged("a2", "The trust had decided to close Ward 6 before it asked the public", "Gwen Pritchard", ".3 1 .6 0", "d3.1 d3.2 d4.1 d8.1 d8.2 q4 q5",
      "Partially supported. Three choices were put to the public and only one had been costed. The finance team was told to assume the closure six weeks early. That's a good deal more than nothing. The board's own paper still left it open, so you can't say that it had been decided."),
  ],
  papers: [
    paper("d1", "Memorandum: Ward 6", "Apparently Colin Farrow", "Dated 3 February 2026", "Put through the Echo's door on 11 May", "fu", [
      "TARN VALLEY AND DALES HEALTH TRUST. Ref OPS/26/014. From: C. Farrow. To: Heads of Department. PRIVATE.",
      "You will wish to know that the decision to close Ward 6 has been taken. The public consultation opening in March is a formality and should be presented as an open question.",
      "Signed, C. Farrow, Director of Operations. 3 February 2026.",
    ], "typed"),
    paper("d2", "Consultation leaflet", "Tarn Valley Health Trust", "2 March 2026", "Picked up at the front desk", "ro", [
      "No decision has been taken. We want to hear your views on three options: keep Ward 6 as it is, cut it to twelve beds, or close it and care for people at home.",
    ]),
    paper("d3", "Budget assumptions 2026 to 2027", "Hugh Lacey, Finance", "20 January 2026", "Sent to you by somebody in accounts", "fo", [
      "For planning purposes assume Ward 6 closed from 1 October. Saving in year: 640,000.",
      "Options 1 and 2 to be costed if required.",
    ], "typed"),
    paper("d4", "Board paper 7: older people's care", "Dr Anita Bose", "26 February 2026", "From the trust's website", "fo", [
      "The board is asked to approve a consultation on three options. The executive has a preference for option 3 but the board is not asked to express a view at this stage.",
      "Approved as drafted.",
    ]),
    paper("d5", "Notice: our new name", "Tarn Valley Health Trust", "1 April 2026", "From the trust's website", "fo", [
      "From today we are Tarn Valley and Dales Health Trust, following our merger with Dales Community Care. New headed paper is in the stationery cupboard. Please recycle the old.",
    ]),
    paper("d6", "Operations memo log", "Operations Directorate", "January to March 2026", "You asked for it", "fo", [
      "OPS/26/013, 29 Jan: fire doors. OPS/26/014, 30 Jan: car park resurfacing. OPS/26/015, 9 Feb: clocks.",
    ], "typed"),
    paper("d7", "Leave record, C. Farrow", "Human Resources", "2026", "You asked for it", "fo", [
      "Annual leave: 31 January to 8 February. Contact address: Lagos, Portugal.",
    ], "typed"),
    paper("d8", "Email: numbers for the consultation", "Hugh Lacey to Dr Anita Bose", "16 February 2026", "Sent to you by somebody in accounts", "fo", [
      "Anita, I've only got option 3 costed. If anyone asks about 1 and 2 we'll look daft. Do you want me to do them or are we fairly settled?",
      "Reply, 16 Feb, 21:40: \"Do them when you can. Let's see what people say first.\"",
    ], "screen"),
    paper("d9", "\"A formality\"", "The Tarn Valley Echo", "12 May 2026", "Front page", "ru", [
      "Hospital bosses had made up their minds to shut a ward for the elderly a month before they asked the public, a secret memo reveals.",
      "The Echo has verified that Mr Farrow is the director of operations.",
    ], "press"),
    paper("d10", "Statement", "Tarn Valley and Dales Health Trust", "12 May 2026", "On the trust's website", "ro", [
      "The document published today is a forgery. It follows that there is no truth in the claim that a decision was made before the consultation.",
    ]),
  ],
  later: split("d6 d7"),
  contacts: [
    { id: "records", name: "The trust's records office", who: "Will look things up if you ask for a particular record. Two days.", days: 2 },
    { id: "farrow", name: "Colin Farrow", who: "Director of operations.", days: 1 },
    { id: "lacey", name: "Hugh Lacey", who: "Finance director. Talks in numbers.", days: 1 },
    { id: "pritchard", name: "Gwen Pritchard", who: "Ward sister, Ward 6.", days: 1 },
    { id: "echo", name: "Rhys Owen", who: "The reporter at the Echo who ran the story.", days: 1 },
  ],
  leads: [
    lead("q1", "records", "The log of memos", "log|memo*|reference|number|014|ops|register|list", "Extract enclosed.", { paper: "d6" }),
    lead("q2", "farrow", "Whether he wrote it", "wrote|write|memo|sign*|his|genuine|you|real", "No. I don't say 'you will wish to know'. I'd have said 'heads up'. Anyway I was up a ladder in Lagos painting my sister's shutters.", {}),
    lead("q3", "records", "Whether Mr Farrow was at work on 3 February", "farrow|leave|3 february|away|holiday|work|absence|where", "Leave record enclosed.", { paper: "d7", only: "auditor", otherwise: "We don't discuss staff records with the press." }),
    lead("q4", "lacey", "Why only one option was costed", "cost*|option*|one|why|only|three|budget|assum*", "Because Anita likes it and I like it and I've one analyst. Is that a decision? I'd call it a strong breeze.", { only: "reporter", otherwise: "I'll answer that in writing when I've spoken to Anita." }),
    lead("q5", "lacey", "What the budget assumption meant", "assum*|budget|october|planning|closed|640|mean*", "It means that I had to put a number in the box. I assumed that the lifts would work as well. If the board had kept the ward I'd have been 640,000 short and somebody would've shouted at me.", {}),
    lead("q6", "pritchard", "What she knows about the memo", "memo|know|leak*|who|saw|letter", "I've never seen it before. I'll be honest, when I read it I thought, well, there it is. It said what we all thought. Maybe that should have worried me.", {}),
    lead("q7", "pritchard", "What staff were told in February", "staff|told|february|before|meeting|ward|heard", "Nobody told us anything. But they stopped replacing people in January. Two nurses left and the posts just sat there.", {}),
    lead("q8", "echo", "What he did to check it", "check*|verif*|how|sure|genuine|source|confirm", "I rang to see if Farrow existed. We went to press at six. I know. I know.", {}),
  ],
  moments: [
    on("2026-01-20", "d3.1 d3.2", "Finance is told to assume that the ward closes."),
    on("2026-01-30", "d6.1", "The real memo 014 goes out. It's about the car park."),
    on("2026-02-16", "d8.1 d8.2", "Only one option has been costed, and the chief executive says to do the others."),
    on("2026-02-26", "d4.1 d4.2", "The board agrees to ask the public."),
    on("2026-03-02", "d2.1", "The consultation opens."),
    on("2026-04-01", "d5.1", "The trust changes its name."),
    on("2026-05-12", "d9.1 d10.1", "The Echo publishes and the trust says forgery."),
  ],
  claims: [
    claim("d1.2", "wrong", "You can't rest anything on this sentence. The paper that it's written on didn't exist yet."),
    claim("d2.1", "claimed", "The leaflet says that nothing has been decided. That's the thing that's in dispute, and it's the trust saying it."),
    claim("d3.1", "established", "Finance did plan on the closure from January. The paper says so and nobody denies it."),
    claim("d4.1", "established", "The board's own paper. It admits that the executive had a favourite."),
    claim("d5.1", "established", "The date of the new name is the thing that gives the memo away."),
    claim("d6.1", "established", "014 was about the car park, and it was logged at the time."),
    claim("d8.2", "established", "The chief executive's reply, sent late at night to a colleague. Nobody writes those for show."),
    claim("d9.1", "wrong", "The Echo says that the memo reveals it. The memo can't reveal anything."),
    claim("d10.1", "claimed", "The first half is right. The second half doesn't follow from it."),
    claim("q7", "claimed", "Posts left empty could mean that it was decided. They could also mean that there was no money."),
  ],
  clashes: [
    pair("d1.1", "d5.1", "The memo is on headed paper with a name that the trust took eight weeks later."),
    pair("d1.1", "d6.1", "The reference on the memo belongs to another one, about the car park."),
    pair("d1.3", "d7.1 q2", "He signed it on 3 February, in Tarn Valley, while he was in Portugal."),
    pair("d2.1", "d3.1 d8.1", "The public were offered three options. The trust had worked out the cost of one."),
  ],
  backs: [
    pair("d3.2", "d8.1", "The budget paper says that options 1 and 2 can wait, and four weeks later they're still waiting."),
    pair("d4.1", "q4", "The board paper admits that there was a preference, and the finance director tells you how strong it was."),
    pair("d6.1", "d7.1", "Two separate records, kept by different offices, and both say that the memo can't be right."),
  ],
  traps: [
    trap("backs", "d1.2", "d3.1 q7", "The budget paper may point the same way as the memo. It doesn't make the memo real, and a forged memo can't make the budget paper say more than it does."),
    trap("backs", "d10.1", "d2.1", "That's the trust agreeing with the trust."),
  ],
  herrings: [
    { paper: "d1", why: "It said exactly what everyone already believed. Good forgeries nearly always do." },
    { paper: "d10", why: "The trust proved that the memo was false and then used it to answer a different question." },
  ],
  others: [
    point("Finance has to put some figure in a budget, and an assumption isn't a decision.", "planning|assum*|budget|placeholder|number in|not a decision|forecast"),
    point("Somebody may have forged the memo because they truly believed it.", "believed|staff|union|angry|someone inside|insider|cared|convinced|well meaning"),
    point("The executive had a favourite and was still willing to be talked out of it.", "preference|favourite|open mind*|persuad*|see what people say|change* their mind*|willing"),
  ],
  gaps: [
    point("Who wrote the memo, and why.", "who wrote|who forged|author|forger|who made|motive|who sent"),
    point("Whether options 1 and 2 were ever properly costed.", "option 1|option 2|options 1|other options|costed|costing|costs of"),
    point("What the executive said to each other outside email.", "meeting*|conversation*|verbal|spoken|in private|discuss*|minutes"),
  ],
  nudges: [
    "Forget what the memo says. Look at the paper that it's printed on.",
    "Right, so it's a fake. You've been told that settles it. Who told you that, and what do they want?",
    "Three options on the leaflet. Ask how many of them had a price.",
  ],
  walk: [
    { head: "The document and the claim", body: "There were two questions here and most people asked one. Is the memo real? No. Had they made up their minds? That has to be answered from everything else in the folder, and the answer isn't no." },
    { head: "How it gave itself away", body: "Whoever made it took a sheet from the stationery cupboard. They got the signature, the tone and the filing number nearly right and didn't think about the top of the page." },
    { head: "Evidence and what you add to it", body: "Assume Ward 6 closed from 1 October. Somebody who wants it to be a decision reads a decision. An accountant reads a box that had to be filled in. The words don't tell you which." },
    { head: "Believing what suits you", body: "Gwen Pritchard said it best. It said what they all thought, and maybe that should have worried her." },
  ],
  after: "A careful report would say that the memo is forged and give the three reasons, and in the same breath it would say that the trust had planned its budget around closing the ward and had costed nothing else when it asked the public to choose between three options.",
});
