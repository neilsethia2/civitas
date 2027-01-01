import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional country, party, people and companies. */
export const QUARRY = investigation({
  id: "quarry", title: "The Quarry and the Cheque", place: "Kestria", theme: "Money and politics", minutes: 50, difficulty: "Demanding",
  line: "A quarry got its licence. Eleven days later the minister's party got a cheque.",
  intro: [
    "On 3 October 2025 Oskar Lind, Kestria's minister for mines, gave a twenty-year licence to Harrow Stone. On the 14th a company called Pinefold Holdings gave his party, the Civic Union, 60,000 crowns.",
    "Pinefold owns Harrow Stone. Nobody noticed until February.",
    "The opposition says that the licence was sold. They also say that Mr Lind overruled his own officials to do it. You've nine days.",
  ],
  days: 9, span: ["2025-05-01", "2026-03-15"],
  people: [
    { name: "Oskar Lind", about: "Minister for mines. Civic Union." },
    { name: "Harrow Stone", about: "Wanted to reopen a quarry at Harrow Fell." },
    { name: "Pinefold Holdings", about: "Owns Harrow Stone and nine other companies." },
    { name: "Beata Korn", about: "Treasurer of the Civic Union." },
    { name: "Edvin Moe", about: "Opposition spokesman on mines." },
  ],
  allegations: [
    alleged("a1", "The licence was given in return for the donation", "Edvin Moe", "0 .4 1 .2", "d3.1 d3.2 d4.1 d6.1 d7.1 q4",
      "Insufficient evidence. The dates are close and the owner is the same. But officials recommended the licence in July, and Pinefold has written a cheque to the party every October for six years. No one has found a word about the two together."),
    alleged("a2", "The party failed to declare the donation on time", "Edvin Moe", "1 .5 0 0", "d5.1 d5.2 d6.1 d8.1 q3",
      "Supported. The law gives thirty days. The money came on 14 October and was declared on 3 February, which is 112 days."),
    alleged("a3", "The minister overruled his officials", "Edvin Moe", "0 0 .5 1", "d2.1 d2.2 d4.1 d4.2",
      "Contradicted. They told him to grant it. The only thing that he changed was to make the company's conditions stricter."),
  ],
  papers: [
    paper("d1", "Speech in Parliament", "Edvin Moe", "10 February 2026", "Official record", "ro", [
      "Eleven days. That's how long it took for the thank-you letter to arrive, and it had 60,000 crowns in it.",
      "The minister overruled his own officials to give his friends a mountain.",
    ]),
    paper("d2", "Advice to the minister: Harrow Fell", "Ministry of Mines, licensing branch", "22 July 2025", "You asked for it", "fo", [
      "Officials recommend that the licence be granted for twenty years, subject to the usual conditions.",
      "Objections received: 214, mostly about lorries. These can be met by conditions.",
    ]),
    paper("d3", "Licence QL/118", "Ministry of Mines", "3 October 2025", "Public register", "fo", [
      "Granted to Harrow Stone Ltd for twenty years from today.",
      "Condition 9, added by the Minister: no lorries through Fell village between 7 pm and 8 am.",
    ]),
    paper("d4", "Note of decision", "Oskar Lind", "29 September 2025", "Released with the licence", "fo", [
      "I accept the recommendation.",
      "I want a limit on night lorries. I don't see why Fell should have to lie awake for this. Please add it.",
    ]),
    paper("d5", "Party Finance Act, section 6", "Parliament of Kestria", "1998", "Statute book", "fo", [
      "A party that receives a gift of more than 5,000 crowns shall report it to the Registrar within thirty days of receiving it.",
      "The report shall name the giver and any person who controls the giver.",
    ]),
    paper("d6", "Bank credit advice", "Kestrian Savings Bank to the Civic Union", "14 October 2025", "Passed to you by somebody at party headquarters", "fu", [
      "Credit: 60,000.00. From: Pinefold Holdings. Reference: ANNUAL.",
    ], "typed"),
    paper("d7", "Gifts to the Civic Union from Pinefold Holdings", "Registrar of Party Finance", "Printed 20 February 2026", "You asked for it", "fo", [
      "October 2020: 40,000. October 2021: 40,000. October 2022: 50,000. October 2023: 50,000. October 2024: 60,000. October 2025: 60,000.",
      "Other parties, same giver: Farmers' League, October 2023: 20,000.",
    ], "typed"),
    paper("d8", "Report of a gift", "Beata Korn, treasurer", "Received 3 February 2026", "Public register", "fo", [
      "Giver: Pinefold Holdings. Amount: 60,000. Date of receipt: 14 October 2025.",
      "Person who controls the giver: left blank.",
    ]),
    paper("d9", "\"The eleven-day minister\"", "The Kestrian Post", "11 February 2026", "Page 1", "ru", [
      "A source in the ministry says that officials were \"furious\" about the decision.",
      "Mr Lind and Pinefold's chairman, Arne Holt, were at the same wedding in June, the Post has learned.",
    ], "press"),
    paper("d10", "Statement", "The Civic Union", "11 February 2026", "Party website", "ru", [
      "All gifts are reported in full accordance with the law. This gift had nothing to do with any decision by any minister.",
    ]),
  ],
  later: split("d2 d7"),
  contacts: [
    { id: "ministry", name: "Ministry of Mines records", who: "Two days, if you ask for the right thing.", days: 2 },
    { id: "registrar", name: "Registrar of Party Finance", who: "Every gift over 5,000, for every party. Takes a day.", days: 1 },
    { id: "korn", name: "Beata Korn", who: "Party treasurer.", days: 1 },
    { id: "lind", name: "Oskar Lind", who: "The minister.", days: 1 },
    { id: "holt", name: "Arne Holt", who: "Chairman of Pinefold. Calls back from the car.", days: 1 },
    { id: "moe", name: "Edvin Moe", who: "Made the speech.", days: 1 },
  ],
  leads: [
    lead("q1", "ministry", "What officials advised", "advi*|official*|recommend*|advice|submission|overrul*|branch", "Advice of 22 July enclosed.", { paper: "d2" }),
    lead("q2", "registrar", "Other gifts from Pinefold", "other|gift*|pinefold|previous|before|history|years|donation*|past", "All entries under that name enclosed.", { paper: "d7" }),
    lead("q3", "korn", "Why the gift was declared late", "late|declar*|report*|why|february|thirty days|delay", "Because I do this on Tuesday evenings and I'd had my hip done. It's late. I'm not going to tell you that it isn't. I don't write the press statements.", {}),
    lead("q4", "lind", "Whether he knew about the donation", "know|knew|donation|gift|money|aware|told|cheque", "I know that Pinefold gives, everyone in the party knows. I didn't know that it had come and I didn't think of it. Perhaps I should have. I'd have passed the file to somebody else.", { only: "reporter", otherwise: "You can send me that in writing and I'll answer it in writing." }),
    lead("q5", "holt", "Why he gives to the party", "why|give*|donat*|party|money|reason|every year", "I've given to them for six years. I gave to the farmers as well, once, and you can imagine how well that went. I'd like a government that lets people dig things up. Is that a crime?", {}),
    lead("q6", "holt", "Whether he spoke to the minister about the quarry", "spoke|talk*|minister|lind|quarry|wedding|discuss*|licence", "At my niece's wedding? I said hello. My lawyers talked to his people. That's what I pay them for.", {}),
    lead("q7", "moe", "How he knows that officials were overruled", "overrul*|how|know|official*|source|evidence|sure", "I was told by somebody who was told. I may have put it a bit strongly. The dates speak for themselves, though, don't they?", {}),
    lead("q8", "ministry", "Any note of contact between the minister and Pinefold", "contact|meeting*|pinefold|holt|note|call*|diary|letter*", "Searched. One letter from the company's lawyers about the lorry condition, objecting to it. No other record held.", { only: "auditor", otherwise: "Refused. Third party commercial information." }),
  ],
  moments: [
    on("2025-07-22", "d2.1 d2.2", "Officials recommend the licence."),
    on("2025-09-29", "d4.1 d4.2", "The minister agrees and adds a limit on night lorries."),
    on("2025-10-03", "d3.1 d3.2", "The licence is granted."),
    on("2025-10-14", "d6.1", "The money reaches the party."),
    on("2026-02-03", "d8.1 d8.2", "The party declares it, 112 days later."),
    on("2026-02-10", "d1.1 d1.2", "Edvin Moe makes his speech."),
  ],
  claims: [
    claim("d1.1", "claimed", "The eleven days are a fact. The thank-you letter is his."),
    claim("d1.2", "wrong", "The advice of 22 July says the opposite."),
    claim("d2.1", "established", "The officials' own advice, written ten weeks before the decision."),
    claim("d4.2", "established", "The one thing that he changed was against the company's interest."),
    claim("d6.1", "established", "The bank's record of the date. Everything about lateness hangs on it."),
    claim("d7.1", "established", "Six years of October gifts, on a public register."),
    claim("d8.2", "established", "The form was late and it was also incomplete. The Act asks who controls the giver."),
    claim("d9.1", "claimed", "One unnamed person's word for other people's feelings."),
    claim("d9.2", "claimed", "It may be so. Being at a wedding with somebody isn't evidence of a bargain."),
    claim("d10.1", "wrong", "The first sentence is false. The second is denied and not shown, either way."),
    claim("q3", "claimed", "Her reason may well be true. That it was late is a fact without her."),
  ],
  clashes: [
    pair("d1.2", "d2.1 d4.1", "He says overruled. They recommended it, and the minister wrote that he accepted the recommendation."),
    pair("d10.1", "d8.1 d5.1 q3 d6.1", "The party says that it reported in accordance with the law. The law says thirty days and it took 112."),
    pair("d9.1", "d2.1", "Furious about a decision that they'd recommended. Somebody has this wrong."),
    pair("d1.1", "d7.1 q5", "He calls it a thank-you for the licence. There was one in each of the five Octobers before."),
  ],
  backs: [
    pair("d6.1", "d7.1", "The bank reference says ANNUAL, and the register shows why."),
    pair("d6.1", "d8.1", "The bank and the party's own form give the same day."),
    pair("d4.2", "d3.2 q8", "The minister's note and the licence both show the condition that the company didn't want."),
  ],
  traps: [
    trap("backs", "d3.1", "d6.1", "Eleven days apart is why you ask the question. It isn't the answer."),
    trap("backs", "d9.2", "d1.1", "Two men at a wedding. If that were evidence, nobody in a small country could ever decide anything."),
    trap("backs", "d8.1", "d1.1", "They broke the law on reporting. That doesn't show that they broke the other one."),
  ],
  herrings: [{ paper: "d9", why: "An unnamed source, somebody else's anger and a wedding. Take those out and there's nothing left on the page." }],
  others: [
    point("It was the company's usual October gift.", "every october|annual|each year|every year|usual|regular|six years|yearly|habit"),
    point("The licence may have been granted on its merits, as officials advised.", "merits|advice|officials recommended|recommend*|advised"),
    point("The late report may have been carelessness.", "careless*|hip|forgot*|mistake|oversight|volunteer|ill|tuesday|sloppy"),
  ],
  gaps: [
    point("Whether the minister or anyone near him had the money in mind.", "minister knew|knew|in mind|aware|told him|mind"),
    point("What the company's people and the ministry's people said to each other.", "lawyers|meetings|contact*|spoke|conversation*|said to each|calls"),
    point("Why the box for who controls Pinefold was left blank.", "blank|controls|who owns|box|left empty|form"),
  ],
  nudges: [
    "There's a register of every gift. Don't look at the one. Look at the column.",
    "He says overruled. That's a word about a document. Get the document.",
    "You'll have three answers at the end of this and I don't think they'll match. That's all right.",
  ],
  walk: [
    { head: "Close together", body: "Eleven days sounds terrible. Then you find that the cheque comes every October. The days haven't changed. What's changed is that you know what else was true." },
    { head: "Three charges", body: "The opposition made one speech and it had three allegations in it. One was right, one was wrong and one can't be settled. Anybody who says that it was all true or all false hasn't taken it apart." },
    { head: "What would change your mind?", body: "An email, a note of a call, somebody who was in the room. You should say so in the report. It tells the reader that you've looked, and where to look next." },
    { head: "It can look wrong and still matter", body: "Nobody has shown a bargain. It's still reasonable to ask whether a minister should decide a licence for a company that pays his party every year. That's a question about the rules and not about him." },
  ],
  after: "A careful report would say that the party broke the reporting law, that the minister followed his officials' advice, and that there's no evidence of a bargain. It would add that the system let a regular donor's licence be decided by the party that it gives to, without anyone having to say so.",
});
