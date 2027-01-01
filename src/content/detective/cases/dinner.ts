import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional country, people and companies. */
export const DINNER = investigation({
  id: "dinner", title: "The Man at the Table", place: "Kestria", theme: "Photographs", minutes: 40, difficulty: "Steady",
  line: "She says she's never met him. Then a photograph turns up of the two of them having dinner.",
  intro: [
    "In May 2025 Helena Roos, Kestria's planning minister, let a developer called Anton Vesk build 400 flats on an old racecourse. In June she told Parliament that she had never met him.",
    "On 2 July an account called Racecourse Residents posted a photograph. She's in a green dress. He's beside her, laughing. \"Dinner for two, March this year\", it says. It's been shared ninety thousand times.",
    "The photograph is real. Start with that, and see how far it takes you. You've seven days.",
  ],
  days: 7, span: ["2022-11-01", "2025-07-10"],
  people: [
    { name: "Helena Roos", about: "Planning minister since January 2024. Before that she ran a children's charity." },
    { name: "Anton Vesk", about: "Developer. Owns Vesk Homes." },
    { name: "Racecourse Residents", about: "A campaign group against the flats. Run by Marit Dahl." },
    { name: "Leo Strand", about: "Freelance photographer." },
  ],
  allegations: [
    alleged("a1", "The minister dined privately with Mr Vesk in March 2025, before she approved his flats", "Racecourse Residents", "0 0 .6 1", "d1.1 d5.1 d6.1 d7.1 d7.2 q1",
      "Contradicted. The photograph was taken at a charity dinner for two hundred people in November 2022, fourteen months before she was a minister. The version that was shared had been cropped."),
    alleged("a2", "The minister misled Parliament when she said that she had never met him", "Racecourse Residents", ".3 1 .6 0", "d2.1 d4.1 d4.2 d8.1 q4 q5",
      "Partially supported. What she said wasn't accurate. He was one of fourteen people in a room that she walked into for ten minutes in April 2025. Whether she knew that she'd met him is another question, and the evidence leans towards not."),
  ],
  papers: [
    paper("d1", "Post with photograph", "Racecourse Residents", "2 July 2025, 08:15", "Copied from the group's page", "ru", [
      "DINNER FOR TWO. March this year. She told Parliament she'd never met him. Share this before they take it down.",
      "The picture: a woman in a green dress and a man in a dark suit, close together, at a table with a white cloth. An elbow at the left edge. Behind them, part of a banner with the letters LANT.",
    ], "screen"),
    paper("d2", "Answer in Parliament", "Helena Roos", "17 June 2025", "Official record", "fo", [
      "I have never met Mr Vesk. I know his name from the file, as I know the names of several hundred applicants.",
    ]),
    paper("d3", "Permission for Racecourse Fields", "Ministry of Planning", "12 May 2025", "Public register", "fo", [
      "Approved: 400 dwellings, of which 120 at controlled rent. The inspector recommended approval. The Minister agrees with the inspector.",
    ]),
    paper("d4", "Visitors' book, Ministry of Planning", "Front desk", "9 April 2025", "You asked for it", "fo", [
      "10:55 House Builders' Federation, party of 14, for Conference Room 2. Names on attached list. Line 9: A. Vesk, Vesk Homes.",
      "11:40 Party of 14 out.",
    ], "typed"),
    paper("d5", "Programme, Lantern Children's Fund winter dinner", "Lantern Children's Fund", "18 November 2022", "From a guest who keeps everything", "fu", [
      "Seating for 200 in the Assembly Rooms. Table 3: H. Roos (Director), the Bishop of Arle, Mr and Mrs Tove. Table 4: A. Vesk, L. Ohm, four places taken by Vesk Homes.",
      "Photographs by Leo Strand will be on sale in the foyer.",
    ]),
    paper("d6", "Invoice 0417", "Leo Strand Photography", "21 November 2022", "From his website's archive", "fu", [
      "To the Lantern Children's Fund. Winter dinner, 18 November 2022. 140 images.",
    ], "typed"),
    paper("d7", "Frame 88, full image", "Leo Strand", "18 November 2022, 21:07", "He found it for you", "fu", [
      "The whole frame: two round tables, close together. The woman in green has turned in her chair to hear somebody out of shot. The man in the dark suit is at the next table with his back half to her. There are eleven other people in the picture.",
      "Banner in full: LANTERN CHILDREN'S FUND. File date: 18.11.2022 21:07.",
    ]),
    paper("d8", "The minister's diary, 9 April 2025", "Private office", "9 April 2025", "You asked for it", "fo", [
      "11:15 to 11:25. Drop in on House Builders' Federation, Conf Room 2. Two minutes' welcome, no questions. Officials staying on.",
    ], "typed"),
    paper("d9", "\"Roos must go\"", "The Kestrian Post", "3 July 2025", "Page 1", "ru", [
      "A photograph of the planning minister at an intimate dinner with the developer whose scheme she approved has left her career hanging by a thread.",
      "The Post has not been able to establish who took the picture.",
    ], "press"),
  ],
  later: split("d4 d7 d8"),
  contacts: [
    { id: "strand", name: "Leo Strand", who: "Photographer. His name was on the programme.", days: 1 },
    { id: "ministry", name: "Ministry of Planning records", who: "Keeps the visitors' book and the minister's diary. Two days.", days: 2 },
    { id: "dahl", name: "Marit Dahl", who: "Runs Racecourse Residents.", days: 1 },
    { id: "vesk", name: "Anton Vesk", who: "Answers his own phone.", days: 1 },
    { id: "aide", name: "Sofia Lind", who: "The minister's diary secretary.", days: 1 },
  ],
  leads: [
    lead("q1", "strand", "Whether the picture is his", "picture|photo*|yours|his|took|take|frame|original|dinner|when", "God, yes. That's the Lantern do, in '22. Somebody's cut it. Hang on, I've got the whole frame.", { paper: "d7" }),
    lead("q2", "ministry", "The visitors' book", "visitor*|book|sign*|came|vesk|front desk|who visited|list", "Searched from January 2024 under the name given. One entry, enclosed.", { paper: "d4" }),
    lead("q3", "ministry", "The minister's diary", "diary|appointment*|march|april|meeting*|calendar|schedule", "Entry for 9 April enclosed. For March 2025 there is nothing in the diary with Mr Vesk or his company.", { paper: "d8", only: "auditor", otherwise: "Diaries are released every quarter. The next release is in October." }),
    lead("q4", "aide", "What happened at the meeting on 9 April", "april|9|federation|builders|meeting|happen*|drop|room|speak", "She put her head round the door, said good morning to the lot of them and went. She does six of those a week. If you asked her who was in there she couldn't tell you.", { only: "reporter", otherwise: "I've been told to refer auditors to the legal adviser." }),
    lead("q5", "vesk", "Whether he's met the minister", "met|meet|minister|roos|know|spoken|ever", "She said hello to a room that I was in. Does that count? I've never spoken to the woman. I'd have liked to. It took them three years to answer my letters.", {}),
    lead("q6", "dahl", "Where the photograph came from", "where|photo*|picture|from|got|source|sent|who", "Somebody sent it to the page. No name. I asked when it was and they said this March. I should have asked more, I suppose. We were so angry.", {}),
    lead("q7", "dahl", "Who cut the picture down", "cut|crop*|edit*|changed|altered|whole|trimmed ; picture|photo*|it|down|who|you", "It came like that. I didn't know that there was more of it.", {}),
  ],
  moments: [
    on("2022-11-18", "d5.1 d6.1 d7.1 d7.2 q1", "The photograph is taken."),
    on("2025-04-09", "d4.1 d4.2 d8.1 q4", "Mr Vesk is in a room that the minister looks into."),
    on("2025-05-12", "d3.1", "The flats are approved."),
    on("2025-06-17", "d2.1", "She tells Parliament that she's never met him."),
    on("2025-07-02", "d1.1", "The photograph is posted."),
  ],
  claims: [
    claim("d1.1", "wrong", "The caption has the date, the year and the number of people wrong."),
    claim("d1.2", "established", "The picture itself is real. What it shows is two people in the same shot."),
    claim("d2.1", "wrong", "Strictly it isn't so. They were in a room together for ten minutes. It may still have been what she believed."),
    claim("d3.1", "established", "The permission is the formal record, and it says that an inspector had recommended approval."),
    claim("d4.1", "established", "The front desk wrote it down as they came in."),
    claim("d5.1", "established", "A printed seating plan from the night. They were at different tables."),
    claim("d7.2", "established", "The photographer's own file, with the banner whole and the date on it."),
    claim("d9.1", "claimed", "Intimate is the newspaper's word. It had seen the same cropped picture as everyone else."),
    claim("q5", "claimed", "It's likely enough, but he has every reason to say it."),
    claim("q6", "claimed", "She may be telling the truth about an unnamed sender. You've only her word."),
  ],
  clashes: [
    pair("d1.1", "d5.1 d6.1 d7.1 d7.2 q1", "The post says March 2025. The picture was taken at a dinner in November 2022."),
    pair("d2.1", "d4.1 q5", "She said never. He signed in to a meeting that she looked in on."),
    pair("d9.1", "d7.1 d5.1", "The Post calls it an intimate dinner. There were two hundred people there and two tables in the shot."),
  ],
  backs: [
    pair("d5.2 d5.1", "d6.1", "The programme names the photographer and his invoice has the same date."),
    pair("d4.1", "d8.1 q4", "The visitors' book has him in the building and the diary has her in the room."),
    pair("d1.2", "d7.2 d5.1", "LANT on the cropped banner is the start of Lantern."),
  ],
  traps: [
    trap("backs", "d9.1", "d1.1", "The newspaper is describing the post. It isn't a second source."),
    trap("before", "d1.2 d1.1", "d3.1", "It feels as if the dinner led to the permission. They're two and a half years apart, and she wasn't a minister."),
  ],
  herrings: [{ paper: "d1", why: "A real photograph with a false caption does more harm than a fake, because every check on the picture comes back clean." }],
  others: [
    point("They happened to be at neighbouring tables at a big event.", "charity|neighbour*|next table|different table*|big event|two hundred|200|public event|same event"),
    point("She may honestly not have known that he was in the room in April.", "didn't know|not know|unaware|didn't realise|fourteen|14|honest*|forgot*|no idea"),
    point("The permission had a good reason behind it, since the inspector recommended it.", "inspector|recommend*|advice|on its merits|officials"),
  ],
  gaps: [
    point("Who cropped the picture and sent it in.", "who cropped|who sent|sender|who cut|cropped it|source of the photo*|anonymous|who posted"),
    point("Whether they talked at the dinner in 2022.", "talk*|spoke|2022|speak|introduced|conversation"),
    point("Whether her office knew that he was on the list before she answered in Parliament.", "office knew|list|aware|briefed|checked|before she answered|officials knew"),
  ],
  nudges: [
    "Don't ask if the photograph is genuine. Ask when. There are four letters on that banner.",
    "People sign in at ministries. Front desks are marvellous things.",
    "He wasn't at dinner with her in March. Good. That doesn't make everything that she said true.",
  ],
  walk: [
    { head: "The picture and the caption", body: "A photograph shows you what was in front of a lens. It can't tell you the date or what anybody meant by it. All of that came from a line of type underneath, and nobody knew who'd told the group what to write." },
    { head: "What's outside the frame", body: "An elbow and part of a banner were enough to tell you that there was more. Whoever cut it left them in by mistake." },
    { head: "Clearing somebody too quickly", body: "Once you've shown that the dinner was false it's very tempting to clear her of everything. The visitors' book is why you don't. She told Parliament never, and it wasn't never." },
    { head: "How much does it matter?", body: "Ten minutes at the door of a room with fourteen people in it. You have to report it and you have to report how small it was. Either one without the other would mislead." },
  ],
  after: "A careful report would say that the photograph is from a public charity dinner in 2022 and was cropped and wrongly dated, and that the minister's answer to Parliament should be corrected because Mr Vesk was in a group that she greeted in April 2025.",
});
