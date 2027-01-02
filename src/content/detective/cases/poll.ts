import { crack, reply, turn } from "../pressure";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional town, companies and polls. */
export const POLL = investigation({
  id: "poll", title: "Two in Three", place: "Port Selwyn", theme: "Opinion polls", minutes: 35, difficulty: "Steady",
  line: "The mayor says that two people in three want the new stadium. Nobody you know does.",
  intro: [
    "Port Selwyn is going to spend 84 million on a stadium, unless it isn't. The council votes on 20 March 2026.",
    "On the 9th the mayor, Dilys Marrack, stood on a box in the rain and said that an independent poll had settled it. Two in three are for. It was on every front page.",
    "You've asked at the bus stop, the baker's and the dentist's. You've got six days and a growing suspicion.",
  ],
  days: 6, span: ["2026-02-01", "2026-03-20"],
  people: [
    { name: "Dilys Marrack", about: "Mayor of Port Selwyn. Has a season ticket." },
    { name: "Crestline", about: "Would build the stadium, and the 300 flats next to it." },
    { name: "Brightwater Opinion", about: "A polling firm. Three people and a dog." },
    { name: "Owen Tull", about: "Runs Keep the Common, which is against the whole thing." },
  ],
  allegations: [
    alleged("a1", "Two in three people in Port Selwyn want the stadium", "Mayor Marrack", "0 0 .6 1", "d2.1 d2.2 d3.1 d7.1 d7.2 q2",
      "Contradicted. The 67 per cent came from people on the football club's mailing list. The council had already asked a proper sample of the town, and 38 per cent were for it with 44 per cent against."),
    alleged("a2", "The poll was paid for by the people who'd build it", "Owen Tull", "1 .5 .1 0", "d4.1 d6.1 d6.2 q1 k1",
      "Supported. Brightwater's bill went to a firm called Halloran Public Affairs, and Halloran's only client in the town is Crestline, which paid it the same amount four days later."),
    alleged("a3", "The mayor had seen the other poll when she made her speech", "Owen Tull", ".4 1 .6 0", "d8.1 d5.1 q3 q4 q5",
      "Partly supported. Her office was sent it on 3 March and she was told that there was \"a council survey, less helpful\" on the 5th. Nothing shows that she was given the numbers. She knew that it existed and she didn't mention it."),
  ],
  papers: [
    paper("d1", "The mayor's speech", "Mayor Marrack", "9 March 2026", "You were there, in the rain", "ro", [
      "The people have spoken. An independent poll shows that two in three of you want this stadium. I'm not going to stand in your way.",
      "There is no other evidence. There's only a small group who don't like football.",
    ]),
    paper("d2", "Brightwater poll, tables", "Brightwater Opinion", "27 February 2026", "On page 9 of their website", "fu", [
      "Question 4. Would you like to see Port Selwyn have a modern stadium, with new jobs, like other towns have? Yes 67. No 21. Don't know 12.",
      "Base: 1,004 online answers, 16 to 23 February. Invitations sent to a supplied list.",
    ], "screen"),
    paper("d3", "Football club newsletter", "Port Selwyn Town FC", "16 February 2026", "A supporter forwarded it", "fu", [
      "HAVE YOUR SAY! Our friends at Brightwater want to hear from you about the new ground. Click here. Takes two minutes. Up the Gulls!",
    ], "screen"),
    paper("d4", "Statement on the poll", "Brightwater Opinion", "10 March 2026", "Sent to you", "fu", [
      "Brightwater is an independent company. This survey was commissioned by Halloran Public Affairs, who did not influence the results.",
    ]),
    paper("d5", "Briefing note", "The mayor's office", "5 March 2026", "You asked for it", "fo", [
      "Polls. Brightwater very good for us, 67. There's also a council survey, less helpful. Suggest you lead on the first.",
      "Wear the boots.",
    ]),
    paper("d6", "Payments, Crestline to Halloran", "Register of lobbyists", "March 2026", "You asked for it", "fo", [
      "Halloran Public Affairs. Clients in Port Selwyn: Crestline (one). 2 March 2026: 11,400 received, described as \"opinion research\".",
      "Halloran to Brightwater, 26 February 2026: 11,400.",
    ]),
    paper("d7", "Residents' survey", "Port Selwyn Council research team", "3 March 2026", "You asked for it", "fo", [
      "The council is thinking of spending 84 million on a new stadium. Do you support this, oppose it, or don't you know? Support 38. Oppose 44. Don't know 18.",
      "Base: 1,150 adults at addresses drawn at random from the whole town, 9 to 27 February. Margin: 3 points either way.",
    ]),
    paper("d8", "Email: survey results", "Council research team", "3 March 2026, 16:20", "You asked for it", "fo", [
      "To the mayor's office. Residents' survey attached. Headline: more against than for, just outside the margin. Happy to go through it. We plan to publish on the 23rd, after the vote, unless you'd like it sooner.",
    ], "typed"),
    paper("d9", "\"IT'S A YES\"", "Selwyn Argus", "10 March 2026", "Front page", "ru", [
      "Two thirds of the town are behind the Gulls' new nest, a major independent survey has found.",
      "A spokesman for Keep the Common said that the poll was \"bent\". He offered no evidence.",
    ], "press"),
  ],
  later: ["d5", "d6", "d7", "d8"],
  contacts: [
    { id: "bright", name: "Brightwater Opinion", who: "Somebody called Jess answers. You can hear the dog.", days: 1 },
    { id: "register", name: "Register of lobbyists", who: "A quiet office above a shoe shop.", days: 1 },
    { id: "team", name: "The council's research team", who: "Two statisticians in a basement. Nobody ever rings.", days: 1 },
    { id: "office", name: "The mayor's office", who: "Two days, and they'd like to know why you're asking.", days: 2 },
    { id: "marrack", name: "Dilys Marrack", who: "The mayor. Always has time for the public.", days: 1 },
  ],
  leads: [
    lead("q1", "bright", "Who paid for the poll", "paid|pay*|commission*|client|who for|money|halloran", "Halloran. It's on the website. Who paid Halloran? We don't ask, do we? They're nice. They send a hamper."),
    lead("q2", "bright", "Whose list they used", "list|who did you ask|people|sample|invit*|mailing|football|club|where did", "The client sent us one. It had a seagull on it. I did say that it might be a bit keen."),
    lead("q3", "team", "Whether the council did a survey of its own", "survey|own|council|other poll|did you|poll*|residents|results", "You're the first person who's asked. Here. We were very careful with the wording.", { paper: "d7" }),
    lead("q4", "team", "Who they sent it to", "sent|send|who|email*|when|mayor|office|told", "The mayor's office, the day that it was finished. I've got the email. I put \"happy to go through it\". Nobody wanted to go through it.", { paper: "d8" }),
    lead("q5", "office", "What the mayor was told about the polls", "told|brief*|note|mayor|polls|before|speech", "One note found. Enclosed.", { paper: "d5", only: "auditor", otherwise: "Briefing notes to the mayor aren't disclosed to the press." }),
    lead("q6", "register", "Who Halloran works for", "halloran|client*|works for|lobby*|who|paid|payment*", "It's a public register. People forget. I'll photocopy the page for you.", { paper: "d6" }),
    lead("q7", "marrack", "Whether she knew about the other survey", "other|survey|know|knew|council|told|aware|second", "I get forty bits of paper a day. I remember the good ones. There may have been something. You'd have to ask my office, and my office is very busy.", { only: "reporter", otherwise: "You'll get an answer from the town clerk. In writing. In due course." }),
  ],
  moments: [
    { what: "The club sent the poll to its supporters.", on: "2026-02-16", cites: ["d3.1"] },
    { what: "Halloran paid Brightwater.", on: "2026-02-26", cites: ["d6.2"] },
    { what: "Brightwater published its tables.", on: "2026-02-27", cites: ["d2.1", "d2.2"] },
    { what: "Crestline paid Halloran the same amount.", on: "2026-03-02", cites: ["d6.1"] },
    { what: "The council's own survey was sent to the mayor's office.", on: "2026-03-03", cites: ["d8.1", "d7.1", "d7.2"] },
    { what: "The mayor was told about both.", on: "2026-03-05", cites: ["d5.1"] },
    { what: "The mayor said that the people had spoken.", on: "2026-03-09", cites: ["d1.1", "d1.2"] },
  ],
  claims: [
    claim("d1.1", "wrong", "It wasn't independent and it wasn't two in three of the town. It was two in three of the football club's list."),
    claim("d1.2", "wrong", "There was a council survey, and her office had had it for six days."),
    claim("d2.2", "established", "They say it themselves, in small letters. \"A supplied list.\""),
    claim("d3.1", "established", "It's the newsletter that went out, on the day that the poll opened."),
    claim("d4.1", "claimed", "Halloran did commission it. \"Did not influence the results\" is their word for it, and Halloran sent the list."),
    claim("d6.1", "established", "The payment's on a public register, with the reason next to it."),
    claim("d7.1", "established", "A plain question to people picked at random. It can still be out by three points."),
    claim("d8.1", "established", "An email with a time on it. It shows that it was sent. It doesn't show that she read it."),
    claim("d9.1", "claimed", "The newspaper is repeating the mayor."),
    claim("q7", "claimed", "It may be true. It's also exactly what you'd say."),
    claim("k2", "established", "She's saying it against her own interest, and it fits the note."),
  ],
  clashes: [
    pair("d1.1 d9.1", "d7.1 d2.2 q2", "She says two in three of the town. That poll only asked people on a supporters' list, and the town as a whole said something else."),
    pair("d1.2", "d7.1 d8.1 d5.1", "She said that there was no other evidence. Her office had it."),
    pair("d1.1 d4.1", "d6.1 d6.2", "It's called independent, and the builder paid for it by way of Halloran."),
  ],
  backs: [
    pair("d2.2", "d3.1 q2", "The \"supplied list\" was the football club's."),
    pair("d6.1", "d4.1 q1", "Brightwater names Halloran, and the register shows who was behind Halloran."),
    pair("d8.1", "d5.1", "The email went on the 3rd and the note on the 5th mentions it."),
  ],
  traps: [
    trap("backs", "d9.1", "d1.1", "The front page is the speech again, in bigger letters."),
    trap("clashes", "d2.1", "d7.1", "67 and 38 can both be right. They asked different people a different question."),
  ],
  herrings: [{ paper: "d9", why: "A front page feels like proof. This one has a single source, and she was standing on a box." }],
  others: [
    point("The two polls asked different questions, so some of the gap is the wording.", "wording|question|different question*|leading|phras*|asked differently"),
    point("The mayor may have trusted her staff and not looked.", "trust*|staff|didn't look|not read|office|busy|advis*|honest"),
    point("Football supporters are people who live there too, and they do want it.", "supporters|fans|genuine*|really want|strong feeling|care about"),
  ],
  gaps: [
    point("Whether the mayor saw the actual figures.", "figures|numbers|saw|actual|38|read it|shown"),
    point("Who chose to publish the council's survey after the vote.", "after the vote|publish*|23|delay|who decided|held back|timing"),
    point("What people would say if they knew the cost.", "cost|84|knew|price|told the"),
  ],
  nudges: [
    "A poll's only as good as who it asked. Look at the small print under the table. Whose list?",
    "There's a public register of lobbyists over the shoe shop. I've bought two pairs of shoes there by accident.",
    "Would a council spend 84 million without asking anybody itself? Try the basement.",
  ],
  pressure: {
    loud: { bright: 1, register: 0, team: 1, office: 2, marrack: 2 },
    turns: [
      turn("t1", 2, "crowd", "The Gulls are coming", "There's a brass band outside your window playing the club song, badly. A man in a seagull costume is pointing at you.",
        reply("wave", "Open the window and wave", "heat -1", "The seagull waves back. He can't help it. It's in the training."),
        reply("police", "Ring the police", "heat 2", "The sergeant says that he'll come down himself. He plays the trombone. He's already there."),
        reply("match", "Go to the match on Saturday", "days 1, heat -3", "They lose. You share a pie with a woman who's been going for fifty years. She's against the stadium. She says that the old one's fine.")),
      turn("t2", 4, "solicitor", "Halloran Public Affairs", "A hamper arrives. There's a card. \"Let's have lunch.\" There's a very good cheese.",
        reply("back", "Send it back", "heat -1", "You send it back. You think about the cheese for a week."),
        reply("lunch", "Have the lunch, and pay for your own", "days 1", "He tells you nothing for three courses. He says that you've a great future, and looks at the door."),
        reply("eat", "Give it to the office", "heat 1", "Somebody photographs the office eating it.")),
    ],
    cracks: [
      crack("k1", "bright", "d6.1 d6.2 d3.1", "Oh, that's who it was. 11,400. That's our invoice to the penny. I'd no idea that it was the builders. I mean, I'd some idea. There was a picture of the stadium in the hamper."),
      crack("k2", "marrack", "d8.1 d5.1 d7.1", "\"Less helpful.\" Yes. I remember that. I asked how much less, and somebody said \"you don't want to know, Dilys,\" and I didn't. I should have wanted to. Put that in if you like."),
    ],
  },
  walk: [
    { head: "Who did they ask?", body: "1,004 sounds like a lot of people, and it is. If they're all holding the same scarf it might as well be one. A smaller number picked at random would have told you more." },
    { head: "What did they ask?", body: "\"A modern stadium, with new jobs, like other towns have.\" Try saying no to that. The council's question had the price in it." },
    { head: "Follow the same number", body: "11,400 goes from the builder to the lobbyist and from the lobbyist to the pollster. When a sum turns up twice, it's usually the same money." },
    { head: "What she knew", body: "The email proves that her office had it. The note proves that she'd heard of it. Neither proves that she'd seen 38 and 44. That's the gap between partly supported and supported." },
  ],
  after: "A careful report would say that the 67 per cent came from a football club's mailing list in a survey paid for by the developer, that the council's own survey found more people against than for, and that the mayor had been told of it four days before she said there wasn't one.",
});
