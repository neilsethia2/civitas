import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional city, people and companies. */
export const BRIDGE = investigation({
  id: "bridge", title: "The Bridge Tender", place: "Port Halden", theme: "Public contracts", minutes: 50, difficulty: "Steady",
  line: "A city moved the deadline on a big contract. Two weeks later a company with a councillor's surname won it.",
  intro: [
    "Port Halden needs a new bridge over its harbour. Nineteen million crowns. Companies had until noon on Friday 6 March 2026 to send in their bids. On Monday the 9th the council said that they could have until the 20th.",
    "Corran Marine bid on the 19th and won. The chairman of the roads committee is called Piers Corran.",
    "Councillor Ada Brandt says that the whole thing stinks. The council says that its website broke. You've got a folder of papers, a telephone and nine days.",
  ],
  days: 9, span: ["2026-02-16", "2026-04-20"],
  people: [
    { name: "Piers Corran", about: "Councillor. Chairs the roads committee." },
    { name: "Ada Brandt", about: "Councillor. Leads the opposition." },
    { name: "Ingrid Sole", about: "Clerk to the roads committee." },
    { name: "Tomas Reik", about: "Head of procurement." },
    { name: "Corran Marine", about: "The winning bidder. Based in Eastmouth, sixty miles up the coast." },
    { name: "Ostrey Bridges", about: "Also bid. Came second." },
  ],
  allegations: [
    alleged("a1", "The deadline was moved so that Corran Marine could bid", "Councillor Ada Brandt", "0 .5 1 .3", "d5.1 d5.2 d13.1 d6.2 d9.1 q3",
      "Insufficient evidence. Somebody wanted more time before the website ever broke, but the only company on paper asking for it is Ostrey Bridges. Nothing shows that anyone had Corran Marine in mind, and nothing rules it out."),
    alleged("a2", "Councillor Corran is connected to Corran Marine", "The Halden Mail", "0 0 .7 1", "d7.2 d10.1 d11.1 d11.2 q5",
      "Contradicted, if you got the company register. Its owner was born in 1949 and the councillor in 1974, and the company was named after a ship. Without the register the honest answer was insufficient evidence. A surname isn't a connection."),
    alleged("a3", "The council's public account of why the deadline moved is untrue", "Councillor Ada Brandt", "1 .6 0 0", "d3.1 d5.1 d6.1 d6.2 d13.1",
      "Supported. The council says that the website failed and so it gave more time. The clerk was writing about the extension a day before the website failed, and when it did fail it was for thirty-eight minutes."),
  ],
  papers: [
    paper("d1", "Tender notice HB/26/04", "City of Port Halden, Procurement", "16 February 2026", "From the council's website", "fo", [
      "Tenders are invited for the design and construction of a fixed road bridge at Inner Harbour. Estimated value: 19,000,000 crowns.",
      "Tenders must be lodged on the e-tender portal no later than 12:00 on Friday 6 March 2026. Late tenders will not be opened.",
    ]),
    paper("d2", "Tender notice HB/26/04, revised", "City of Port Halden, Procurement", "9 March 2026", "From the council's website", "fo", [
      "The closing date for the above tender is extended to 12:00 on Friday 20 March 2026.",
      "Reason for amendment: see portal notice. All other terms are unchanged.",
    ]),
    paper("d3", "Statement to the press", "City of Port Halden, Communications Office", "14 April 2026", "Sent to everyone who asked", "ro", [
      "The closing date was extended because the e-tender portal failed in the final days of the tender period. The decision was taken on Monday 9 March, once the extent of the failure was known.",
      "No bidder asked for the extension or was told of it in advance.",
      "Councillor Corran took no part in the award and has no interest in any bidder.",
    ]),
    paper("d4", "Minutes of the Roads Committee", "Ingrid Sole, clerk", "10 March 2026", "From the council's website", "fo", [
      "Present: Cllr Corran (chair), Cllr Brandt, Cllr Yew, Cllr Lindqvist. In attendance: Mr Reik, Ms Sole.",
      "Item 4. Mr Reik reported that the harbour bridge tender had been extended to 20 March. Noted. There was no discussion.",
      "Item 7. Cllr Brandt asked when the public lavatories at Ferry Steps would reopen. Mr Reik undertook to find out.",
    ]),
    paper("d5", "Email: bridge dates", "Ingrid Sole to Tomas Reik", "Wednesday 4 March 2026, 16:12", "Released by the council after a request by the Mail", "fo", [
      "Tomas, I've drafted the notice with the 20th as the new date as you asked. Do we need to give a reason or is \"operational\" enough? Legal will want something.",
      "Also you'd better tell the chair before he reads it on the website. He hates that.",
    ], "screen"),
    paper("d6", "Service log, e-tender portal", "Nordweb Hosting", "1 to 10 March 2026", "Released by the council after a request by the Mail", "fu", [
      "02 Mar: no incidents. 03 Mar: no incidents. 04 Mar: no incidents.",
      "05 Mar 09:14 login failures reported. 09:52 service restored. Cause: expired certificate. Uploads in progress: 0.",
      "06 Mar: no incidents. Tenders on the portal at 12:00: 2.",
    ], "typed"),
    paper("d7", "\"What's in a name?\"", "The Halden Mail", "12 April 2026", "Page 3", "ru", [
      "The firm that won the city's 19 million crown bridge contract lodged its bid on the last day but one of an extension that nobody has properly explained.",
      "Corran Marine shares a name with Cllr Piers Corran, who chairs the roads committee. A source close to the council told the Mail that the two are \"family, everybody knows that\".",
      "Cllr Corran did not return two calls.",
    ], "press"),
    paper("d8", "Statement by Councillor Ada Brandt", "Office of the Opposition", "13 April 2026", "Handed out at City Hall", "ru", [
      "The chairman's relatives needed two more weeks and they got them. The people of this city can see what happened.",
      "I raised my concerns about the extension at the committee on 10 March and I was ignored.",
    ]),
    paper("d9", "Record of tenders opened", "Tomas Reik and one witness", "20 March 2026, 12:05", "From the council's website", "fo", [
      "Halvorsen Civil, lodged 5 March, 21,400,000. Ostrey Bridges, lodged 20 March, 18,950,000. Corran Marine, lodged 19 March, 18,200,000. Dunn and Petter, lodged 6 March, 20,100,000.",
      "All four tenders meet the technical requirements. Recommended for award on price: Corran Marine.",
    ]),
    paper("d10", "Register of members' interests", "City of Port Halden", "Entry dated 8 May 2024", "Open to anyone at City Hall", "ro", [
      "Cllr Piers Corran, born 1974. Employment: teacher (retired). Shareholdings: none. Close family with business before the council: none declared.",
    ]),
    paper("d11", "Extract, Register of Companies", "National Companies Office", "Printed 17 April 2026", "You asked for it", "fo", [
      "CORRAN MARINE LTD. Incorporated 1981 at Eastmouth. Sole owner and director: Johan Maas, born 1949. Previous directors: none.",
      "Origin of name as given on incorporation: after MV Corran, the founder's first vessel.",
    ], "typed"),
    paper("d12", "File note: HB/26/04", "Petra Lund, internal auditor", "27 March 2026", "Shown to you in her office", "fo", [
      "Extension of 14 days is within the head of procurement's powers. No committee approval needed.",
      "No reason is recorded on the file. There should be one. I asked Mr Reik, who said the reason was \"on the website\". It is not.",
      "Price of winning bid is 750,000 below next lowest. I see no sign that it was adjusted after lodging.",
    ]),
    paper("d13", "Email: request for time", "Ostrey Bridges to Tomas Reik", "Tuesday 3 March 2026, 10:40", "The council sent it when you asked for bidders' letters", "fu", [
      "Mr Reik, our steel supplier can't price until the week of the 9th. Could the closing date go back by two weeks? I don't believe we're the only ones in this position.",
    ], "screen"),
  ],
  later: split("d11 d12 d13"),
  contacts: [
    { id: "registry", name: "National Companies Office", who: "Keeps the register of who owns what. Takes two days to answer.", days: 2 },
    { id: "council", name: "The council's information desk", who: "Has to release records if you can say what you want. Two days.", days: 2 },
    { id: "corran", name: "Piers Corran", who: "Councillor. He's home most evenings.", days: 1 },
    { id: "lund", name: "Petra Lund", who: "Internal auditor at City Hall.", days: 1 },
    { id: "ness", name: "Jon Ness", who: "Worked in procurement until January. Left on bad terms.", days: 1 },
    { id: "maas", name: "Corran Marine", who: "The office in Eastmouth. Somebody picks up the phone.", days: 1 },
  ],
  leads: [
    lead("q1", "registry", "Who owns Corran Marine", "own*|director*|who|register|company|corran marine|shareholder*", "Extract enclosed. Fee: 40 crowns.", { paper: "d11" }),
    lead("q2", "council", "Letters and emails from the bidders", "bidder*|letter*|email*|correspondence|request*|asked for|ostrey|extension|more time", "One item found and released. No other bidder wrote about the closing date before 9 March.", { paper: "d13" }),
    lead("q3", "council", "Any contact between Corran Marine and the council before 9 March", "contact|corran marine|meeting*|call*|phone|visit*|before", "No record held. Please note that telephone calls are not logged.", {}),
    lead("q4", "lund", "Whether she looked at the tender", "audit*|look*|file|note|tender|check*|extension|irregular*", "I did, and I wrote a note. I can't give it to you, so I'm going to make some tea, and it'll be on the desk.", { paper: "d12", only: "auditor", otherwise: "I don't talk to the press. I'd like to keep my job until June, when the pension changes." }),
    lead("q5", "corran", "Whether he's related to the company", "relat*|family|company|corran marine|name|cousin|connect*|own*", "No. There are forty Corrans in the phone book. I taught half of them. I should have rung the Mail back, but I was at my sister's in the hills and I'd no signal.", {}),
    lead("q6", "corran", "When he heard about the extension", "when|extension|deadline|hear*|told|know|date", "Tomas rang me on the Thursday, the 5th I suppose. He said that they'd had a request and it seemed reasonable. I said fine. I was marking.", {}),
    lead("q7", "ness", "What he saw in procurement", "saw|see|procurement|reik|happen*|know|deadline|extension|inside", "Look, Tomas moves dates all the time if somebody asks nicely. He never writes down why. I told him it'd bite him. Was it for Corran? I'd gone by then. I've no idea.", { only: "reporter", otherwise: "You're from the audit side? I signed something when I left. Sorry." }),
    lead("q8", "maas", "Why they bid so late", "why|late|bid|19|deadline|extension|time|when", "Mr Maas always leaves it to the end. He was ready on the 5th, he just doesn't trust websites. Then they gave everybody more time so he went fishing.", {}),
    lead("q9", "maas", "Whether they know Councillor Corran", "councillor|piers|know*|relat*|family|corran|chair*", "Who? No. It's a boat, love. The Corran was his first boat.", {}),
  ],
  moments: [
    on("2026-02-16", "d1.1 d1.2", "The tender opens."),
    on("2026-03-03", "d13.1", "Ostrey Bridges asks for two more weeks."),
    on("2026-03-04", "d5.1 d5.2", "The clerk has already drafted the new date."),
    on("2026-03-05", "d6.2", "The website fails for thirty-eight minutes."),
    on("2026-03-09", "d2.1", "The extension is published."),
    on("2026-03-10", "d4.1 d4.2", "The committee notes it and nobody speaks."),
    on("2026-03-20", "d9.1 d9.2", "The bids are opened."),
  ],
  claims: [
    claim("d3.1", "wrong", "The press statement says that the decision came after the website failed. The clerk's email shows that it came before."),
    claim("d3.2", "wrong", "It says that no bidder had asked for more time. Ostrey Bridges had, in writing."),
    claim("d5.1", "established", "The clerk's email was written on the day, by the person doing the work, before anyone had a reason to be careful."),
    claim("d6.2", "established", "The log is the supplier's own record, made at the time. Thirty-eight minutes and no uploads lost."),
    claim("d7.2", "claimed", "One unnamed source and a surname. That's a claim, even in print."),
    claim("d8.1", "claimed", "Councillor Brandt says what she believes. She gives nothing to back it up."),
    claim("d8.2", "wrong", "She says that she raised it on 10 March. The minutes have her asking about lavatories."),
    claim("d9.1", "established", "The record of bids was made in front of a witness as they were opened."),
    claim("d10.1", "claimed", "A register of interests only tells you what the councillor wrote in it. It may be true, but it's his word."),
    claim("d11.1", "established", "The company register is the official record of who owns the firm."),
    claim("q7", "claimed", "Mr Ness left in January and has a grudge. What he says about habits is worth having. It's still only his word."),
  ],
  clashes: [
    pair("d3.1", "d5.1 q6", "The council says that the decision was made on 9 March. The clerk had the new date typed up on the 4th."),
    pair("d3.2", "d13.1 q6", "The council says that nobody asked. Ostrey Bridges asked on the 3rd."),
    pair("d8.2", "d4.2 d4.3", "Councillor Brandt says that she spoke up on 10 March. The minutes say that there was no discussion."),
    pair("d7.2", "d11.1 d11.2 q5 q9", "The Mail's source says that they're family. The register has one owner, and he isn't a Corran."),
    pair("d3.1", "d6.2 d6.3", "The statement talks about a failure in the final days. It lasted thirty-eight minutes and both bids that were due got in."),
  ],
  backs: [
    pair("d13.1", "d5.1", "A bidder asks on Tuesday and the clerk is typing on Wednesday. Each makes the other easier to believe."),
    pair("d10.1", "d11.1", "The councillor's own entry and the company register say the same thing from opposite ends."),
    pair("d2.2", "d12.2", "The notice gives no reason, and the auditor couldn't find one on the file either."),
  ],
  traps: [
    trap("same", "d7.2 d8.1", "d10.1 d4.1", "You joined the councillor to the company. All that joins them is seven letters."),
    trap("backs", "d8.1", "d7.2", "Two people saying the same thing isn't two sources if one of them read it in the other. Councillor Brandt spoke the day after the Mail came out."),
  ],
  herrings: [
    { paper: "d7", why: "It's the paper that started the story, and the only evidence in it is a name and somebody who wouldn't give theirs." },
    { paper: "d9", why: "A late bid that wins looks bad. It was also the cheapest by three quarters of a million, and the second cheapest was lodged later still." },
  ],
  others: [
    point("The date may have moved because Ostrey Bridges asked.", "ostrey|another bidder|other bidder*|different company|bidder asked|someone else asked|steel"),
    point("It may have been nothing worse than bad habits in procurement.", "habit*|careless*|sloppy|incompeten*|reik moves|bad practice|poor record*|mistake|muddle|laz*"),
    point("The name may be a coincidence.", "coinciden*|common name|same surname|ship|boat|not related|unrelated"),
  ],
  gaps: [
    point("Whether Corran Marine spoke to anyone by telephone. Calls aren't logged.", "phone|telephone|call*|spoke|contact*|corran marine asked"),
    point("Why Mr Reik never wrote down his reason.", "reik|reason|why he|written down|recorded|record of the decision"),
    point("Who the Mail's source is, and how they'd know.", "source|who told|anonymous|mail's"),
  ],
  nudges: [
    "Put the council's statement next to the dates on the emails. I'd start there. People remember why they did things. They're hopeless at remembering when.",
    "You've got a surname. That's all you've got. There's an office that will tell you who owns a company for forty crowns.",
    "Everybody's asking about Corran Marine. Has anyone asked if one of the others wanted more time?",
  ],
  walk: [
    { head: "Said, and shown", body: "By the time you opened the folder, half the city believed that the councillor had looked after his family. It had been said by a newspaper and then by a politician quoting the newspaper. Nobody had shown it. The register took two days and forty crowns." },
    { head: "First hand, and repeated", body: "The best paper in the folder is a dull email about a date. Ingrid Sole wasn't trying to persuade anybody. The press statement was written six weeks later by somebody who hadn't been in the room." },
    { head: "An untrue statement isn't a confession", body: "The council's account is wrong, and you can say so flatly. It's tempting to go on and say that they must be hiding Corran Marine. They may only be hiding that Mr Reik moves deadlines when he's asked and doesn't write it down." },
    { head: "Evidence against your own side", body: "Councillor Brandt was right that something was off. She was also wrong about what she'd said in committee. Somebody can be right about the big thing and careless about the small one, and you should report both." },
  ],
  after: "A careful report would say that the public explanation is false, that the person who moved the date did it before the website failed and after another bidder asked, and that nothing found so far connects the councillor to the winner. Then it would ask Mr Reik why.",
});
