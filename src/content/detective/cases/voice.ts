import { crack, reply, turn } from "../pressure";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional country, candidates and companies. */
export const VOICE = investigation({
  id: "voice", title: "Nineteen Seconds", place: "Velm", theme: "Fakes", minutes: 50, difficulty: "Hard",
  line: "Six days before the election, everybody in the country is listening to the same nineteen seconds.",
  intro: [
    "Mira Dost is four points ahead. On Sunday night a recording turned up on people's phones. It's her voice. \"The dam villages? They can wait. They don't vote, and if they did they wouldn't vote for me.\"",
    "By Monday morning it had been played three million times and once in Parliament. She says that she's never said it. Her opponent, Casimir Vahl, says that he's shocked and saddened. He's said it at four different rallies.",
    "Everyone you meet has already decided. You've got six days, and on the seventh they vote.",
  ],
  days: 6, span: ["2026-03-01", "2026-10-05"],
  people: [
    { name: "Mira Dost", about: "Leads the Progress list. Used to drive a taxi. Mentions it." },
    { name: "Casimir Vahl", about: "Leads the Hearth list. Wants to finish the dam." },
    { name: "Northlight Studio", about: "Makes posters, jingles and films for anybody who pays." },
    { name: "Hanne Brekke", about: "Speaks for the three villages above the dam." },
  ],
  allegations: [
    alleged("a1", "Mira Dost said that the dam villages could wait because they don't vote", "Casimir Vahl", "0 .2 .5 1", "d1.1 d2.1 d2.2 d3.1 d5.1 k1",
      "Contradicted. It's her voice, and it's been cut together from three pieces. The middle one's from a radio programme in March, where \"they can wait\" was about taxi licences. She never said the sentence."),
    alleged("a2", "Casimir Vahl's campaign made the recording", "The Progress list", "0 .3 1 .2", "d6.1 d6.2 d7.1 q4 q5",
      "Not enough evidence. It was first sent from a phone registered to Northlight Studio, which has worked for him. It's also worked for her, and eleven people had that phone. Nobody has shown who asked for it, or whether anyone did."),
    alleged("a3", "Mira Dost hasn't been straight about how often she's visited the villages", "Hanne Brekke", "1 .6 .1 0", "d4.1 d8.1 q6 q7 k2",
      "Supported. She told a debate that she'd been three times this year. Her own diary has her there once, for forty minutes. The fake doesn't make that any less true."),
  ],
  papers: [
    paper("d1", "The recording, written out", "Unknown", "27 September 2026", "On everybody's phone", "ru", [
      "\"The dam villages? (click) They can wait. They don't vote, (hum stops) and if they did they wouldn't vote for me.\" 19 seconds. There's a kettle in the background, and then there isn't.",
    ], "screen"),
    paper("d2", "Sound laboratory report", "Dr Ada Lindqvist, Velm Polytechnic", "30 September 2026", "You asked for it", "fo", [
      "The voice is consistent with Ms Dost's. I can't tell from the voice alone if it was recorded from her or built by a machine.",
      "There are two joins, at 3.1 and 7.4 seconds. The background noise is different on each side of both. This is three recordings and not one.",
    ]),
    paper("d3", "\"Morning with Petra\", transcript", "Radio Velm", "12 March 2026", "You asked for it", "fo", [
      "PETRA: And the men who bought up the taxi licences? They're furious with you. DOST: They can wait. My father waited nineteen years for his.",
    ], "typed"),
    paper("d4", "Leaders' debate, transcript", "Velm Television", "22 September 2026", "Published", "fo", [
      "DOST: I've sat in those kitchens. I've been up to the dam villages three times this year, and I'll go a fourth.",
    ], "typed"),
    paper("d5", "Statement", "The Progress list", "28 September 2026", "Sent to you", "fu", [
      "This is a fabrication. Mira has never spoken those words. We know exactly who did this, and so does he.",
    ]),
    paper("d6", "Where it came from", "The messaging company", "1 October 2026", "You asked for it", "fo", [
      "Earliest copy: sent 27 September 2026, 20:14, from a number registered to Northlight Studio Ltd. to a group of 212 people.",
      "The number is a shared office phone. We hold no record of who was using it.",
    ]),
    paper("d7", "Campaign spending returns", "Election Office", "2022 to 2026", "Public record", "fo", [
      "Northlight Studio. Paid by the Hearth list: 2022, posters; 2026, two films. Paid by the Progress list: 2019, jingle; 2024, posters.",
    ]),
    paper("d8", "Diary, Mira Dost", "The Progress list", "January to September 2026", "You asked for it", "fu", [
      "Dam villages: 9 May, 15:10 to 15:50, Upper Fell hall. No other entry.",
    ]),
    paper("d9", "\"I KNOW WHAT I HEARD\"", "The Velm Herald", "29 September 2026", "Front page", "ru", [
      "Experts agree that the voice is hers.",
      "Mr Vahl told cheering supporters that the mask had slipped.",
    ], "press"),
  ],
  later: ["d2", "d3", "d6", "d8"],
  contacts: [
    { id: "lab", name: "Dr Ada Lindqvist", who: "Listens to things for a living. Wears two pairs of headphones.", days: 1 },
    { id: "radio", name: "Radio Velm archive", who: "Every programme since 1951, and a man called Otto.", days: 1 },
    { id: "north", name: "Northlight Studio", who: "Posters, jingles, films. Somebody will ring you back.", days: 1 },
    { id: "dost", name: "Mira Dost", who: "On a bus, somewhere between two towns.", days: 1 },
    { id: "vahl", name: "Casimir Vahl", who: "Between rallies. Gives you ninety seconds.", days: 1 },
    { id: "brekke", name: "Hanne Brekke", who: "Upper Fell. There's one phone and it's in the shop.", days: 1 },
    { id: "phone", name: "The messaging company", who: "Will say where a message started, if you can say why you need it. Two days.", days: 2 },
  ],
  leads: [
    lead("q1", "lab", "Whether the recording is genuine", "genuine|real|fake|recording|voice|machine|join*|cut|edit*|her", "I wouldn't use the word genuine. Listen to the kettle. I've written it all down for you.", { paper: "d2" }),
    lead("q2", "radio", "Whether she's ever said \"they can wait\" on air", "wait|said|ever|air|programme|interview|words|phrase|dost", "Otto found it in eleven minutes. He's very pleased. It's the twelfth of March.", { paper: "d3" }),
    lead("q3", "phone", "Who sent it first", "first|sent|who|number|started|source|origin*|message|earliest", "Our record's enclosed. It tells you which phone. It doesn't tell you which hand.", { paper: "d6" }),
    lead("q4", "north", "Who had the office phone that night", "phone|who|night|sunday|27|sent|using|office", "It lives in a drawer. There's eleven of us and the cleaner. We've asked everyone, and everyone was at home watching the football. All eleven. There wasn't any football.", { only: "reporter", otherwise: "We've been told to keep that for the police." }),
    lead("q5", "vahl", "Whether his campaign had anything to do with it", "campaign|you|anything to do|made|ask*|northlight|order*|paid", "We pay Northlight for films. They're quite good films. If I'd wanted a fake I'd have got one without a kettle in it. Put that down. That's ninety seconds."),
    lead("q6", "brekke", "How often Ms Dost has come to the villages", "how often|visit*|come|came|times|dost|been|three", "Once. In May. She had a cup of tea and she was nice to my mother. Once, though. We'd have remembered the others. There's three hundred of us."),
    lead("q7", "dost", "Her diary for the villages", "diary|visit*|three times|villages|when|dates|been", "My office will send it to you. You'll find that it says what it says. Look, I've been once. I've been on the phone to them a dozen times. I was tired.", { paper: "d8", only: "auditor", otherwise: "I said three and I meant three. Can we talk about the fake? Somebody's trying to steal an election." }),
  ],
  moments: [
    { what: "She said \"they can wait\" on the radio, about taxi licences.", on: "2026-03-12", cites: ["d3.1"] },
    { what: "She went to Upper Fell for forty minutes.", on: "2026-05-09", cites: ["d8.1"] },
    { what: "She told the debate that she'd been three times.", on: "2026-09-22", cites: ["d4.1"] },
    { what: "The recording was first sent.", on: "2026-09-27", cites: ["d6.1", "d1.1"] },
    { what: "Her campaign called it a fabrication and said that it knew who'd done it.", on: "2026-09-28", cites: ["d5.1"] },
    { what: "The Herald said that the experts agreed.", on: "2026-09-29", cites: ["d9.1", "d9.2"] },
    { what: "The laboratory reported.", on: "2026-09-30", cites: ["d2.1", "d2.2"] },
  ],
  claims: [
    claim("d1.1", "wrong", "It's three bits of sound in a row. Nobody said that sentence."),
    claim("d2.2", "established", "She measured it. The noise behind the voice changes at both joins, and anybody can check."),
    claim("d3.1", "established", "It's the broadcast, from the station's own archive."),
    claim("d4.1", "wrong", "She'd been once."),
    claim("d5.1", "claimed", "They're right that it's a fake. \"We know exactly who did this\" is something else, and they haven't shown anyone."),
    claim("d6.1", "established", "The company's log shows the number and the minute."),
    claim("d7.1", "established", "Both sides have paid the same studio, and both declared it."),
    claim("d9.1", "wrong", "No expert had reported yet. When one did, she said three recordings."),
    claim("q5", "claimed", "It's a good line. It's still only his word."),
    claim("k2", "established", "She's admitting it, six days from an election, and it fits what the village says."),
  ],
  clashes: [
    pair("d1.1", "d2.2 d3.1 k1", "The recording sounds like one sentence. It's been joined in two places, and the middle came off the radio."),
    pair("d9.1", "d2.1 d2.2", "The paper says that the experts agree. The expert says that she can't tell from the voice, and that it's three recordings."),
    pair("d4.1", "d8.1 q6 k2", "Three times, she told the debate. It was once."),
  ],
  backs: [
    pair("d2.2", "d3.1", "A join at 3.1 seconds, and the next words turn up on a radio programme in March."),
    pair("d8.1", "q6", "Her diary and the village agree with each other, and not with her."),
    pair("d6.2", "q4", "It was a shared phone. The company says so and so does the studio."),
  ],
  traps: [
    trap("backs", "d7.1", "d5.1", "The studio's worked for him. It's worked for her as well. A customer isn't a conspirator."),
    trap("backs", "d6.1", "d5.1", "The phone belongs to the studio. That's a long way from knowing who asked for it."),
  ],
  herrings: [{ paper: "d7", why: "If you only read the line with his name on it, it looks like the end of the case. Read the next line." }],
  others: [
    point("Somebody at the studio may have done it on their own.", "on their own|studio|employee|joke|prank|own idea|one person|acting alone"),
    point("It may have been made by a third party who wanted to hurt both of them.", "third party|someone else|foreign|outsider|both of them|another group"),
    point("The voice itself may have been partly built by a machine.", "machine|built|generated|synthetic|ai|artificial|cloned"),
  ],
  gaps: [
    point("Who had the phone at 20:14.", "who had|phone|20:14|which person|hand|using"),
    point("Whether anybody paid for it.", "paid|pay*|money|commission*|asked for"),
    point("Where the first and last parts of the recording come from.", "first part|last part|other two|rest of|where the other|original*|source of the"),
  ],
  nudges: [
    "Everybody's asking if it's her voice. Ask what's going on behind it. I heard a kettle.",
    "If you wanted her to say \"they can wait\", you'd find somewhere that she'd already said it. She's done a lot of radio.",
    "So it's a fake. Lovely. Does that mean that everything else she's said is true? Ring the shop in Upper Fell.",
  ],
  pressure: {
    loud: { lab: 0, radio: 0, north: 2, dost: 2, vahl: 2, brekke: 1, phone: 1 },
    turns: [
      turn("t1", 2, "voice.dost", "The bus stops for you", "Mira Dost gets down herself. She hasn't slept. \"You know that it's a fake. Say so tonight. Every hour that you sit on it, I lose a village.\" The engine's still running.",
        reply("wait", "\"I'll say it when I can show it.\"", "heat -1", "She looks at you for a while. \"They can wait,\" she says, and she nearly laughs."),
        reply("early", "Say on the radio tonight that there are doubts", "heat 2, days 1", "You say \"doubts\". By midnight you've said that it's a fake, and by morning you've said that it was Vahl. You said \"doubts\"."),
        reply("villages", "Ask her how many times she's been to the villages", "shuts dost", "The door closes. The bus goes.")),
      turn("t2", 4, "fixer", "It's you", "There's a new recording. Eleven seconds. It's your voice, and you're saying that you'd do anything to stop Vahl. You've never said it. It's very good. Your mother rings to ask if you've got a cold.",
        reply("play", "Play it yourself, in public, and show where the join is", "days 1, heat -3", "It's the best thing that you do all week. A whole room of people hears a click, and after that they can't stop hearing it."),
        reply("deny", "Put out a denial", "heat 1", "\"That's what she said,\" says everybody."),
        reply("ignore", "Say nothing, and get on with it", "", "It's gone by Thursday. You do wonder who kept a copy.")),
      turn("t3", 6, "boss", "Forty-eight hours", "\"If we run it on the last day they'll say that we fixed the election,\" says your boss. \"If we don't run it they'll say the same. I've ordered sandwiches.\"",
        reply("both", "\"Then we run all of it. His side, her side, and the three visits.\"", "heat -1", "\"They'll both hate us,\" says your boss, and looks happier than you've seen all year."),
        reply("half", "\"We could hold back the visits until after.\"", "heat 2", "There's a silence. \"We could,\" says your boss. You both know that you can't.")),
    ],
    cracks: [
      crack("k1", "north", "d2.2 d3.1 d6.1", "All right. All right. The bits are ours. There was a folder on the shared drive called \"dost funny\". People put clips in it. It was for the Christmas party. Somebody's taken it and made that. I don't know who. I really don't. I've changed all the passwords."),
      crack("k2", "dost", "d8.1 q6", "It was once. I was on that stage and he'd said \"she's never been\", and three came out of my mouth. I've thought about it every day since. And now there's this, and I can't complain about a lie without somebody finding mine."),
    ],
  },
  walk: [
    { head: "The wrong question", body: "Half the country was arguing about whether it was her voice. It was. What gave it away was the kettle, and nobody was listening to the kettle." },
    { head: "Finding the original", body: "You can't prove that somebody never said a thing. You can find where the pieces came from. Once you've heard \"they can wait\" on the radio in March, the recording falls apart in your hands." },
    { head: "A phone isn't a person", body: "It came from a studio that had worked for her opponent. That's a fact, and it's a tempting one. Both campaigns had paid that studio, and eleven people could open the drawer." },
    { head: "Being fair to somebody who's been wronged", body: "She was the victim of a nasty trick. She'd also told the country something that wasn't so. It would have been easy to leave that out, and some of your friends would have thanked you." },
  ],
  after: "A careful report would say that the recording was joined together from at least three clips, one of them from a radio interview about taxis, that it was first sent from a studio's shared phone by somebody not yet known, and that Ms Dost had been to the villages once and not three times.",
});
