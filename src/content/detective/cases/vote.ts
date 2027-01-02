import { crack, reply, turn } from "../pressure";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional country, members and rules. */
export const VOTE = investigation({
  id: "vote", title: "The Man in Two Places", place: "Ostermark", theme: "Parliament", minutes: 55, difficulty: "Hard",
  line: "A law passed by one vote. The man who cast it was having his appendix out.",
  intro: [
    "At nineteen minutes to eleven on the night of 11 December 2025, the Ostermark Assembly passed the Harbours Bill by 61 votes to 60. It hands four ports to a private company for forty years.",
    "Bo Tarn, the member for Skerry North, is down as voting for it. At nineteen minutes to eleven Mr Tarn was in St Anne's Hospital, unconscious, with a surgeon called Dr Falk standing over him.",
    "The government says that there's been a clerical error. You've nine days until the Bill is signed.",
  ],
  days: 9, span: ["2025-12-01", "2025-12-24"],
  people: [
    { name: "Bo Tarn", about: "Member for Skerry North. Governing party. Votes with them nearly every time." },
    { name: "Ulf Renn", about: "Sits next to Mr Tarn. They share a flat in the capital during the week." },
    { name: "Katrin Sohl", about: "Chief whip. Her job is to make sure that the votes are there." },
    { name: "Ines Kroll", about: "Opposition member. Didn't vote that night." },
    { name: "Freya Oster", about: "Leader of the Opposition." },
  ],
  allegations: [
    alleged("a1", "Somebody else cast Mr Tarn's vote", "Freya Oster", "1 .6 0 0", "d2.2 d3.1 d5.1 d8.1 d9.2 q1",
      "Supported. His card was used at his desk at 22:41:07. He'd been under anaesthetic since 22:10. A card can't press a button, so somebody did."),
    alleged("a2", "If it hadn't been cast, the Bill would have been defeated", "Freya Oster", ".3 1 .2 .4", "d1.1 d4.1 d4.2 d7.1 q5",
      "Partly supported. Without it the count is 60 all, and the Bill doesn't pass that night. But under Standing Order 31 a tie isn't a defeat. The Speaker has to send it back for a second vote within a month, and by then Mr Tarn would have been well."),
    alleged("a3", "The chief whip ordered it", "The Evening Standardbearer", "0 .3 1 .2", "d6.1 d6.2 d7.1 q3 q4",
      "Not enough evidence. She told her members that she needed every vote, which is what whips say. She'd also agreed a pair for Mr Tarn, which would have been a strange thing to do if she meant to use his vote. Nobody has produced an order."),
  ],
  papers: [
    paper("d1", "Result of the division", "Clerk of the Assembly", "11 December 2025", "Public record", "fo", [
      "Harbours Bill, third reading. For: 61. Against: 60. Not voting: 4. The Bill is passed.",
      "Not voting: the Speaker; Kroll; Abelsen (abroad); Winge (abroad).",
    ]),
    paper("d2", "Hospital letter", "St Anne's Hospital", "15 December 2025", "Mr Tarn gave it to the press himself", "fo", [
      "Mr B. Tarn was admitted at 19:20 on 11 December with acute appendicitis.",
      "Anaesthetic was given at 22:10. He left theatre at 23:25. He was discharged on 13 December.",
    ]),
    paper("d3", "Vote record, desks 40 to 50", "Assembly voting system", "11 December 2025", "You asked for it", "fo", [
      "Desk 46, card 0460 (Renn): FOR, 22:41:05. Desk 47, card 0471 (Tarn): FOR, 22:41:07. Desk 48, card 0482 (Lund): FOR, 22:40:31.",
      "A vote is counted when a member's card is in the desk and the button is pressed.",
    ], "screen"),
    paper("d4", "Standing orders of the Assembly", "The Assembly", "In force since 1974", "Published", "fo", [
      "29. A member shall vote in person and at his or her own desk. No member shall vote for another.",
      "31. If the votes are equal, the question is not carried. The Speaker shall call a second vote within thirty days.",
    ]),
    paper("d5", "Chamber photograph", "Assembly photographer", "11 December 2025, 22:41", "Bought from the press office for 15 crowns", "fo", [
      "The government benches from above. At desk 47 the chair is empty with a jacket over the back. The man at desk 46 is leaning to his left with one arm out.",
    ], "press"),
    paper("d6", "Messages to members", "Katrin Sohl, chief whip", "11 December 2025", "A member showed you his phone", "fo", [
      "17:05. Tonight will be close. I need every vote. If you're on a train, get off it and come back.",
      "20:12. Bo's in hospital, poor man. Don't send flowers, he's allergic.",
    ], "screen"),
    paper("d7", "The pairing book", "Whips' offices, both parties", "11 December 2025", "You asked for it", "fo", [
      "20:30. Tarn (ill) with Kroll. Agreed K.S. and F.O. Mrs Kroll to stay away from the vote.",
    ]),
    paper("d8", "Door log, chamber", "Assembly security", "11 December 2025", "You asked for it", "fo", [
      "Card 0471 (Tarn). In 16:02. No exit recorded. Note: the east door was propped open from 18:30 for the ambulance crew.",
    ], "screen"),
    paper("d9", "Statement", "The Government Press Office", "16 December 2025", "Sent to you", "ro", [
      "There appears to have been a clerical error in the recording of one vote. The result is not affected.",
      "Mr Tarn's card was faulty and may have registered without being pressed.",
    ]),
    paper("d10", "\"She ordered it\"", "The Evening Standardbearer", "17 December 2025", "Cutting", "ru", [
      "Katrin Sohl, the iron lady of the whips' office, ordered a colleague to vote for a man on an operating table, sources say.",
      "Members describe an atmosphere of fear.",
    ], "press"),
  ],
  later: ["d3", "d7", "d8"],
  contacts: [
    { id: "clerk", name: "The Clerk's office", who: "Keeps every record that the Assembly makes. Two days.", days: 2 },
    { id: "tarn", name: "Bo Tarn", who: "At home with a hot water bottle.", days: 1 },
    { id: "renn", name: "Ulf Renn", who: "Desk 46. Hasn't been seen in the tea room since.", days: 1 },
    { id: "sohl", name: "Katrin Sohl", who: "Chief whip. Returns calls at ten past six in the morning.", days: 1 },
    { id: "kroll", name: "Ines Kroll", who: "Went home that night because she'd given her word.", days: 1 },
    { id: "maker", name: "Votek Systems", who: "Built the voting desks.", days: 1 },
  ],
  leads: [
    lead("q1", "maker", "Whether a card can vote without the button", "card|button|press*|without|fault*|itself|register*|wrong|error|possible", "No. The card tells the desk who you are. The button tells it what you think. We've had 2.1 million votes through those desks and we've never had one on its own. If you find one, I'd like to buy it off you."),
    lead("q2", "clerk", "The vote record for Mr Tarn's desk", "vote record|record*|desk*|47|system|seconds|button|voting", "Extract for desks 40 to 50 enclosed.", { paper: "d3" }),
    lead("q3", "sohl", "Whether she told anybody to vote for him", "told|tell|order*|ask*|instruct*|vote for him|somebody|anybody|did you", "I'd paired him. I rang Freya Oster myself at half past eight. Why would I pair a man and then vote him? I'd have to be wicked and stupid, and I've only ever been accused of one of those."),
    lead("q4", "sohl", "What she said to Mr Renn that night", "renn|ulf|say|said|speak|spoke|corridor|that night|talk*", "I said the same thing to him that I said to all of them. I need every vote. He said, \"You'll have them.\" I thought nothing of it. I've thought about it since.", { only: "reporter", otherwise: "Conversations between whips and members are private. They were private in my mother's time and they're private now." }),
    lead("q5", "kroll", "Why she didn't vote", "why|didn't vote|vote|pair*|stay*|away|home|agree*|word", "Because Bo was ill and I'd been asked to pair him, and if you shake on that you go home. I was in the bath when it came on the radio. 61. I counted on my fingers, in the bath."),
    lead("q6", "clerk", "The pairing book", "pair*|book|agreement|whips|absent|arrange*", "One entry for that date. Copy enclosed.", { paper: "d7" }),
    lead("q7", "clerk", "The door log for the chamber", "door*|entry|exit|in and out|security|enter*|left|went in|door log", "One card, as asked. Copy enclosed.", { paper: "d8", only: "auditor", otherwise: "Security records aren't released to the press." }),
    lead("q10", "renn", "What he did when the vote was called", "what|did|vote|called|22:41|bell|press*|where were|happen*", "I was at my desk and I voted. I pressed my button. That's what we do, we press the button. I don't see what else there is to say about a button."),
    lead("q8", "tarn", "Where his card was", "card|where|jacket|left|pocket|pass|desk", "In my jacket, and the jacket was on my chair. I went out of there bent double. I wasn't thinking about my jacket."),
    lead("q9", "tarn", "Who he thinks it was", "who|think|suspect|guess|renn|ulf|did it|friend", "I know who sits next to me. I've known him nineteen years and he makes me an egg on Thursdays. You'll have to ask him, because I haven't.", { only: "reporter", otherwise: "I'd sooner not say that to an auditor." }),
  ],
  moments: [
    { what: "Mr Tarn went into hospital and the Bill was voted on that night.", on: "2025-12-11", cites: ["d1.1", "d2.1", "d2.2", "d3.1", "d5.1", "d6.1", "d6.2", "d7.1", "d8.1"] },
    { what: "Mr Tarn went home.", on: "2025-12-13", cites: ["d2.2"] },
    { what: "The hospital wrote its letter.", on: "2025-12-15", cites: ["d2.1", "d2.2"] },
    { what: "The government said that it was a clerical error.", on: "2025-12-16", cites: ["d9.1", "d9.2"] },
    { what: "The Standardbearer said that the whip had ordered it.", on: "2025-12-17", cites: ["d10.1", "d10.2"] },
  ],
  claims: [
    claim("d1.1", "established", "That was the count that the clerk read out. Whether every vote in it was good is the question."),
    claim("d2.2", "established", "The hospital's own times, and nobody disputes them."),
    claim("d3.1", "established", "The machine wrote down the card, the button and the second. It doesn't know whose finger it was."),
    claim("d4.2", "established", "It's the rule, and it's been the rule since 1974."),
    claim("d5.1", "established", "The photograph shows an empty chair and an arm. It doesn't show the button."),
    claim("d7.1", "established", "Both parties wrote it down at the time, and both signed."),
    claim("d9.1", "wrong", "Take one from 61 and you've got a tie. The result is very much affected."),
    claim("d9.2", "wrong", "The people who built the desk say that it can't do that, and the record shows a button."),
    claim("d10.1", "claimed", "\"Sources say\", and not one of them is described."),
    claim("q3", "claimed", "She may well be telling the truth. She'd also say it if she weren't."),
    claim("q10", "claimed", "Every word of it may be true. Count how many times he says button."),
    claim("k1", "established", "He's admitting to something that could finish him. People don't often do that for fun."),
  ],
  clashes: [
    pair("d9.2", "q1 d3.2 d3.1", "The government says that the card voted by itself. The desk needs a card and a finger."),
    pair("d9.1", "d1.1 d4.2", "They say that the result isn't affected. Without that vote it's 60 all, and a tie doesn't carry."),
    pair("d2.2", "d3.1 d1.1", "He was under anaesthetic from 22:10 and his desk voted at 22:41."),
    pair("d10.1", "d7.1 q3", "The paper says that she ordered his vote. She'd signed a pair so that it wouldn't be needed."),
  ],
  backs: [
    pair("d5.1", "d3.1 k1", "An arm stretched across at 22:41, and two votes two seconds apart."),
    pair("d7.1", "q5 d1.2", "The book says that Mrs Kroll would stay away, and she did."),
    pair("q8", "d5.1 d8.1", "His jacket was on the chair with the card in it, and the card never left the room."),
  ],
  traps: [
    trap("clashes", "d6.1", "d7.1", "She asked for every vote at five o'clock and paired him at half past eight, after he was taken ill. There's nothing odd in that order."),
    trap("backs", "d6.1", "d10.1", "\"I need every vote\" is what a whip says every week. It isn't an order to do this."),
  ],
  herrings: [{ paper: "d6", why: "It sounds sinister if you already think that she did it. Read it as if you didn't." }],
  others: [
    point("Mr Renn may have done it on his own, for a friend, without being asked.", "on his own|own idea|nobody asked|friend*|flatmate|habit|without being told|himself"),
    point("The chief whip may have hinted, and been understood.", "hint*|understood|wink|between the lines|implied|took it to mean|pressure"),
    point("It may have been a stupid habit and not a plot.", "habit|stupid|mistake|did it before|always|without thinking|careless"),
  ],
  gaps: [
    point("Whether it's ever happened before.", "before|other votes|happened before|previous|first time|habit|earlier"),
    point("What exactly was said between Mrs Sohl and Mr Renn.", "sohl|whip|said to|conversation|renn|exact words|told him"),
    point("Who decided to call it a clerical error, and what they knew.", "clerical|press office|who wrote|who decided|statement|knew"),
  ],
  nudges: [
    "Never mind who for now. Can a desk vote by itself? Somebody built those desks. Ask them.",
    "Do the sum. Sixty-one take away one. Then go and look up what happens to a tie.",
    "Whips keep a little book. If she'd paired him, why would she want his vote?",
  ],
  pressure: {
    loud: { clerk: 1, tarn: 1, renn: 2, sohl: 2, kroll: 1, maker: 0 },
    turns: [
      turn("t1", 2, "vote.sohl", "Ten past six in the morning", "\"I hear that you've been asking about my members. I don't mind. I'd do the same. But there are two others who were supposed to be abroad that night, and one of them was with somebody he shouldn't have been, and if you print the list of who was where, you'll hurt a woman who's done nothing.\"",
        reply("fine", "Say that you'll leave it out, because it isn't the story", "heat -2", "\"Good,\" she says. Then, before she puts the phone down, \"Desk 46 is very quiet these days.\""),
        reply("who", "Ask her who", "heat 2", "\"I thought so,\" she says. She'd been hoping for better."),
        reply("deal", "Ask what you get for it", "shuts sohl", "The line goes dead. You deserved that.")),
      turn("t2", 4, "fixer", "Your hotel room", "Nothing's missing. The drawers are all shut, and you never shut drawers. Your notes are in a different order.",
        reply("move", "Move hotel, and copy everything out again", "days 1, heat -2", "It takes until four in the morning. You find a mistake in your own notes, so it's not all wasted."),
        reply("note", "Leave a note in the drawer for next time", "heat 1", "It says \"The good stuff's in the minibar\". Somebody's drunk the minibar.")),
      turn("t3", 7, "boss", "The Bill is going up early", "\"They're signing on Friday and not on Tuesday,\" says your boss. \"Somebody's moved it. That'll be because of you. Can you finish?\"",
        reply("yes", "\"Yes.\"", "days 1", "You've just lost a day, and you said it very calmly."),
        reply("ask", "Write to the President's office and ask why it was moved", "heat 2", "They move it back. Now everyone in the building knows your name.")),
    ],
    cracks: [
      crack("k1", "renn", "d5.1 d3.1 d8.1", "That's my arm. Yes. His jacket was there and the card was in the desk, and I thought, he'd have voted for it, he's voted for it twice. It was two seconds. Nobody told me to. Nobody told me not to, either. I was so pleased with myself. I made him an egg."),
      crack("k2", "sohl", "d9.1 d9.2 d4.2", "I didn't write that statement. I told them to say nothing until they'd done the sum. Sixty and sixty is a tie, and a tie comes back. We'd have won it in January with Bo on his feet. That's what makes me want to scream."),
    ],
  },
  walk: [
    { head: "A machine and a finger", body: "The statement said that the card was faulty. That's the sort of sentence that sounds technical enough to leave alone. One call to the people who built the desk was all that it took." },
    { head: "Doing the sum", body: "\"The result is not affected\" can be checked by a child. 61 less one is 60. The next step is the one that most people miss, because they stop at \"defeated\". A tie here means another vote." },
    { head: "The pair", body: "An agreement between two parties, made at half past eight, is the best evidence that the whip wasn't planning this. It doesn't prove that she said nothing. It does make the headline look thin." },
    { head: "An arm in a photograph", body: "You could show that somebody did it long before you could show who. The picture gives you an arm. Only he could give you the rest." },
  ],
  after: "A careful report would say that Mr Tarn's vote was cast by another member while he was in surgery, that without it the vote was a tie and would have been held again, and that there's no evidence so far that anyone ordered it.",
});
