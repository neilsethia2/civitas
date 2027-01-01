import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional State, people and bodies. */
export const RELIEF = investigation({
  id: "relief", title: "Ninety-Two Per Cent", place: "Arunika", theme: "Statistics", minutes: 55, difficulty: "Demanding",
  line: "A minister says 92 per cent of flood victims got their money in a month. A charity says it was less than half.",
  intro: [
    "On 3 August 2025 the Meghna burst its banks in two districts of Arunika. The State promised Rs. 10,000 to every affected household within thirty days.",
    "On 5 September the Relief Minister, Mr. Devraj Patil, told the Assembly that 92 per cent of them had received it. The same week a charity called Sahara Trust published a survey. It said 47 per cent.",
    "One of them must be lying, people say. You've ten days, and a calculator.",
  ],
  days: 10, span: ["2025-08-01", "2025-09-20"],
  people: [
    { name: "Devraj Patil", about: "Minister for Relief, Arunika." },
    { name: "Nalini Rao, IAS", about: "Relief Commissioner. Runs the scheme." },
    { name: "Sahara Trust", about: "A charity that works in the flooded districts." },
    { name: "Dr. Imran Sheikh", about: "Designed the charity's survey." },
    { name: "Collectors of Belgari and Hosur", about: "The officers in charge of the two districts." },
  ],
  allegations: [
    alleged("a1", "92 per cent of affected households received relief within thirty days", "The Minister for Relief", "0 1 .5 .5", "d2.1 d4.1 d4.2 d5.1 d5.2 d6.1 d11.1",
      "Partially supported. 92 per cent of the households on the official list had their payment sanctioned in time. Only about 75 per cent had the money in the bank. And the list leaves out thousands of houses that had water in them."),
    alleged("a2", "The minister knowingly misled the Assembly", "Leader of the Opposition", "0 .5 1 0", "d10.1 d10.2 q4 q5 d2.1",
      "Insufficient evidence. An official warned him in writing about that exact word. What's missing is any sign that he read it before he stood up. That may turn up, and until it does you can only say that his office had been told."),
  ],
  papers: [
    paper("d1", "Government order on flood relief", "Relief Department, Arunika", "6 August 2025", "From the State gazette", "fo", [
      "Each affected household shall be paid Rs. 10,000 by direct transfer within thirty days of the flood.",
      "\"Affected household\" means a household whose dwelling has been fully or severely damaged and which has been entered in the register by 10 August 2025.",
    ]),
    paper("d2", "Statement in the Assembly", "Mr. Devraj Patil, Minister for Relief", "5 September 2025", "Official report of the House", "ro", [
      "I am proud to tell this House that 92 per cent of affected households have received their relief within thirty days. No other State can say as much.",
      "Those who spread stories about empty hands should go to Belgari and see for themselves.",
    ]),
    paper("d3", "\"Less than half\"", "Sahara Trust", "4 September 2025", "Press release", "ru", [
      "Fewer than half of flood-hit families have had a single rupee, according to the largest survey carried out since the disaster.",
      "The government is failing the people of Belgari and Hosur.",
    ]),
    paper("d4", "Payments extract, as on 2 September 2025", "Relief Commissioner's office", "2 September 2025", "Laid before the House", "fo", [
      "Households on register: 41,200. Payments sanctioned: 37,904.",
      "Payments credited: 31,106. Returned by bank (account closed, name mismatch, dormant): 5,210. In process: 1,588.",
    ], "typed"),
    paper("d5", "How the survey was done", "Dr. Imran Sheikh for Sahara Trust", "4 September 2025", "Annex to the press release, page 11", "fu", [
      "Interviews took place between 20 and 28 August in 40 villages. 1,212 households answered.",
      "We asked households where flood water had entered the house. 569 said that they had received the payment, or 47 per cent.",
      "We did not ask whether the household was on the government register.",
    ]),
    paper("d6", "Letter to the Relief Commissioner", "Collector, Belgari", "22 August 2025", "Given to you by the district office", "fo", [
      "The register was closed on 10 August when eleven villages could still be reached only by boat. I estimate that 6,000 households with severe damage are not entered.",
      "I request that it be reopened for one week.",
    ]),
    paper("d7", "Reply to the Collector", "Relief Commissioner", "29 August 2025", "Given to you by the district office", "fo", [
      "The register cannot be reopened without an amendment to the order. Cases may be considered under the second phase.",
    ]),
    paper("d8", "\"We got it in nine days\"", "Arunika Today", "30 August 2025", "Front page, with a photograph", "ru", [
      "Kamala Bai holds up her bank passbook and smiles. \"It came in nine days,\" she says. \"I bought a cot and rice.\"",
      "The reporter travelled to Belgari on a tour arranged by the Information Department.",
    ], "press"),
    paper("d9", "Starred question 212 and answer", "Arunika Legislative Assembly", "8 September 2025", "Official report of the House", "ro", [
      "Q. Will the Minister state whether the figure of 92 per cent refers to payments sanctioned or payments received? A. The figure refers to the performance of the scheme as a whole.",
    ]),
    paper("d10", "Note to the Minister's office", "Nalini Rao, Relief Commissioner", "3 September 2025", "You asked for it", "fo", [
      "The figure of 92 per cent is for payments sanctioned. About 75 per cent have been credited. I suggest that the Minister says \"sanctioned\" and not \"received\".",
      "Submitted for orders. (No endorsement on the file.)",
    ], "typed"),
    paper("d11", "Payments extract, as on 15 September 2025", "Relief Commissioner's office", "15 September 2025", "You asked for it", "fo", [
      "Households on register: 41,200. Payments credited: 36,480. Of which credited on or before 2 September: 31,106.",
    ], "typed"),
  ],
  later: split("d10 d11"),
  contacts: [
    { id: "dept", name: "Relief Department records", who: "You can ask for papers. They take two days and like you to be exact.", days: 2 },
    { id: "rao", name: "Nalini Rao", who: "Relief Commissioner. Busy, careful.", days: 1 },
    { id: "sheikh", name: "Dr. Imran Sheikh", who: "Ran the survey. Happy to explain it.", days: 1 },
    { id: "ps", name: "The minister's private secretary", who: "Mr. Anand Joshi. Decides what the minister sees.", days: 1 },
    { id: "bank", name: "Arunika Grameen Bank, Hosur", who: "Most of the payments went through here.", days: 1 },
    { id: "village", name: "Ganga Kale", who: "Head of Talwadi village council, Belgari.", days: 1 },
  ],
  leads: [
    lead("q1", "dept", "The note sent to the minister before he spoke", "note|brief*|minister|before|speech|statement|advice|sent|told", "One paper found on the file and enclosed.", { paper: "d10", only: "auditor", otherwise: "Advice to a minister is confidential. Your request is refused under rule 8." }),
    lead("q2", "dept", "The latest payment figures", "payment*|latest|figures|credited|number*|data|extract|update*|september", "Extract enclosed.", { paper: "d11" }),
    lead("q3", "rao", "What the 92 per cent counts", "92|ninety|per cent|count*|mean*|figure|sanction*|received", "Sanctioned. It means that we've told the bank to pay. I've never used the other word, and you can check.", {}),
    lead("q4", "ps", "Whether the minister saw the note", "saw|see|note|read|minister|aware|know|box", "It went in the box on the evening of the 4th with about sixty other things. I can't tell you that he got to it. I'd like to be able to tell you that he did.", { only: "reporter", otherwise: "I'd have to take instructions before I discussed the minister's box with an auditor." }),
    lead("q5", "rao", "Whether she warned the minister", "warn*|minister|told|advis*|note|before|word*", "I put something in writing on the 3rd. I don't know who read it. I wasn't asked about it.", {}),
    lead("q6", "sheikh", "How they chose the households", "chose|choose|sample*|select*|which households|village*|how", "We picked villages that had been under water and then knocked on every fifth door. So we were bound to find people who'd never been registered. That was rather the point, and I'd have liked the press release to say so.", {}),
    lead("q7", "sheikh", "Why the survey stopped on 28 August", "28|august|stop*|dates|early|thirty days|deadline|when", "Money. Yes, the thirty days weren't up. Some of them will have been paid after we left. I wrote that on page 11. Nobody reads page 11.", {}),
    lead("q8", "bank", "Why payments were sent back", "return*|sent back|fail*|why|bounce*|reject*|payment*", "Names mostly. The register says Sunita w/o Ramesh and the account says Sunita Bai. We can't pay that. We sent lists back on the 18th and the 25th.", {}),
    lead("q9", "village", "Who in the village was left off the list", "left|list|register*|who|missing|not entered|household*|how many", "Half of us. The man came on the 9th, and he came by the road, so he did the houses by the road. We're across the nala. He said he'd come back.", {}),
  ],
  moments: [
    on("2025-08-06", "d1.1 d1.2", "The order promises Rs. 10,000 in thirty days."),
    on("2025-08-20", "d5.1", "The survey begins, two weeks before the thirty days are up."),
    on("2025-08-22", "d6.1 d6.2", "The Collector asks for the register to be reopened."),
    on("2025-08-29", "d7.1", "The Commissioner says no."),
    on("2025-09-02", "d4.1 d4.2 d11.1", "The thirty days end. 31,106 have been paid."),
    on("2025-09-03", "d10.1 d10.2 q5", "The Commissioner warns the minister's office about the word."),
    on("2025-09-05", "d2.1 d2.2", "The minister uses it."),
  ],
  claims: [
    claim("d2.1", "wrong", "The number is real and the word isn't. 92 per cent had been sanctioned. About 75 per cent had received it."),
    claim("d4.1", "established", "The department's own count of what it approved."),
    claim("d4.2", "established", "The department's own count of what got through, and it doesn't flatter the department."),
    claim("d3.1", "claimed", "It's true of the people they asked, on the days when they asked. The press release says it about all flood-hit families."),
    claim("d3.2", "claimed", "That's an opinion. It may be a fair one."),
    claim("d5.2", "established", "The method is set out and the sum works. 569 of 1,212 is 47 per cent of the people they spoke to."),
    claim("d6.1", "claimed", "6,000 is the Collector's estimate. He's well placed to make it, and it's still an estimate."),
    claim("d8.1", "claimed", "One woman's passbook, met on an official tour. It tells you about her."),
    claim("d9.1", "claimed", "He was asked a straight question and didn't answer it. You can't treat that as an admission."),
    claim("d10.1", "established", "The Commissioner's note is the written record that the minister's office was told."),
    claim("q9", "claimed", "First hand and worth a great deal, but it's one village."),
  ],
  clashes: [
    pair("d2.1", "d4.2 d11.1 d10.1 q3", "The minister said received. The department's own table says that 31,106 of 41,200 had been, which is 75.5 per cent."),
    pair("d1.2", "d5.2 d5.3", "The State counts houses badly damaged and on its list. The survey counts any house with water in it. They're measuring different people."),
    pair("d2.1", "d6.1 q9", "The 92 per cent is of the register, and the Collector says that 6,000 households never got on to it."),
    pair("d3.1", "d5.1 q7", "The release says that families haven't been paid. The interviews stopped on 28 August, with five days of the month still to go."),
  ],
  backs: [
    pair("d6.1", "q9", "The Collector writes about villages cut off by water and the village head tells you what it looked like."),
    pair("d4.1", "d10.1 q3", "The table and the Commissioner agree about what 92 per cent means."),
    pair("d4.2", "q8", "The table says that 5,210 payments came back. The bank tells you why."),
  ],
  traps: [
    trap("clashes", "d8.1", "d3.1 d5.2", "Kamala Bai was paid in nine days. So were a good many others in the survey. One happy person doesn't contradict 47 per cent."),
    trap("backs", "d8.1", "d2.1", "A newspaper picture from an official tour doesn't support a figure about 41,200 households."),
  ],
  herrings: [{ paper: "d8", why: "The passbook is real. It's also the easiest kind of evidence to go and find, whichever side you're on." }],
  others: [
    point("Both numbers can be right, because they count different people.", "different people|different defin*|defin*|measur* different|count* different|both right|both true|both correct|not the same"),
    point("Some of the gap is a matter of dates.", "date*|timing|28 august|too early|before the thirty|stopped|cut off"),
    point("The minister may have been careless with a word and not dishonest.", "careless|mistake|misspoke|didn't read|not read|misunderst*|loose*|sloppy|honest*"),
  ],
  gaps: [
    point("Whether the minister read the note.", "read the note|saw the note|note|aware|knew|box"),
    point("How many badly damaged homes never got on to the register.", "register*|unregistered|left off|missing household*|6,000|6000|not entered"),
    point("Whether people who were refused by the bank have been paid since.", "returned|bank|mismatch|rejected|second phase|paid since"),
  ],
  nudges: [
    "Before you compare two percentages, ask what each one is a percentage of. I've seen careers end on that.",
    "Look at the verbs. Sanctioned, credited, received. They aren't the same thing if you're the one waiting.",
    "It's one thing to show that what he said was wrong and another to show that he knew. What would you need for the second?",
  ],
  walk: [
    { head: "What a number is a number of", body: "41,200 households were on the list. Somebody decided who went on the list, and when it closed, and that decision did more to the percentage than anything that happened afterwards." },
    { head: "The word and the figure", body: "92 per cent was correct to one decimal place. It was put next to the wrong verb. This is the most common way for an official figure to be untrue, and nobody has to invent anything." },
    { head: "Be as hard on the people you like", body: "The charity's survey is honest and Dr. Sheikh wrote down its limits on page 11. The press release left them out. If you quoted the release and not the annex, you did what the minister did." },
    { head: "Wrong, and lying", body: "To show that he lied you'd need to show what was in his head. A note in a box of sixty papers gets you close, and it doesn't get you there." },
  ],
  after: "A careful report would say that the minister's figure is right for payments approved and wrong for payments received, that the true figure was about 75 per cent of a list which left out several thousand homes, and that his office had been warned about the word two days before he used it.",
});
