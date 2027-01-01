import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional town, people and water board. */
export const WATER = investigation({
  id: "water", title: "When They Knew", place: "Millbrook", theme: "Public safety", minutes: 50, difficulty: "Demanding",
  line: "The water board says that it learned the water was bad on 18 June and told everyone the same day.",
  intro: [
    "On 18 June 2025 people in Millbrook were told to boil their tap water. Tests had found a germ called E. coli. By then sixty-one people had been to the doctor with stomach trouble.",
    "The Millbrook Water Board says that it acted \"within hours of becoming aware\".",
    "A nurse called Joan Abery has been keeping a list. She doesn't believe them. You've eight days to find out when they knew, and whether it made any difference.",
  ],
  days: 8, span: ["2025-05-25", "2025-07-05"],
  people: [
    { name: "Graham Pell", about: "Director of the Millbrook Water Board." },
    { name: "Shirin Azad", about: "The board's water quality officer." },
    { name: "Joan Abery", about: "Practice nurse at the Mill Lane surgery." },
    { name: "Castle Labs", about: "Tests the board's samples every week." },
  ],
  allegations: [
    alleged("a1", "The board knew that the water was contaminated before 18 June", "Joan Abery", "1 .5 0 0", "d3.1 d3.2 d4.1 d5.1 d5.2 q1",
      "Supported. The laboratory told it on 5 June. The quality officer asked to warn people on the 6th. The director had it on his agenda on the 9th. None of them had any reason to make that up."),
    alleged("a2", "The delay made people ill", "Joan Abery", ".3 1 .7 0", "d6.1 d6.2 d7.1 d8.1 q4 q5",
      "Partially supported. Most of those who fell ill between the 6th and the 18th drank from the affected main, and half a dozen had the same germ. But nineteen of the sixty-one had been at the same wedding, where the chicken was to blame. For the others it's likely, and it hasn't been shown one by one."),
  ],
  papers: [
    paper("d1", "Boil your water", "Millbrook Water Board", "18 June 2025, 15:00", "Through every door", "ro", [
      "Following tests, we advise all homes in Lower Millbrook to boil tap water before drinking.",
      "The Board acted within hours of becoming aware of the problem today.",
    ]),
    paper("d2", "Interview with Graham Pell", "Millbrook FM", "19 June 2025", "Recording", "fo", [
      "The first I heard of it was yesterday at lunch. I left my sandwich.",
      "We test every week and we'd had nothing out of the ordinary.",
    ]),
    paper("d3", "Test report CL/2291", "Castle Labs to the Water Board", "5 June 2025, 16:40", "The lab sent it to you when you asked", "fu", [
      "Sample: Lower Millbrook main, tap 7, taken 3 June. E. coli: 14 per 100 ml. Limit: 0. RESULT: FAIL.",
      "Notified by email and telephone. Call taken by S. Azad, 16:55.",
    ], "typed"),
    paper("d4", "Email: tap 7", "Shirin Azad to Graham Pell", "6 June 2025, 08:12", "Sent to you without a covering note", "fo", [
      "Graham, tap 7 has failed, badly. I've ordered a second sample. I think we should put out a boil notice today and not wait for it. Can you ring me?",
      "Read receipt: 6 June, 08:31.",
    ], "screen"),
    paper("d5", "Managers' meeting, agenda and notes", "Water Board", "9 June 2025", "You asked for it", "fo", [
      "Item 3. Tap 7. GP: one bad sample, could be a dirty tap. Wait for the repeat. Don't want to frighten people in the week of the regatta.",
      "Item 4. Regatta: standpipes for the boat club.",
    ]),
    paper("d6", "List kept by Joan Abery", "Mill Lane surgery", "10 to 20 June 2025", "She photocopied it for you, without the names", "fu", [
      "61 people with sickness or diarrhoea. First seen on 10 June. Busiest day 16 June, 14 people.",
      "Asked what they drank: 38 tap water in Lower Millbrook, 23 didn't or couldn't say.",
    ]),
    paper("d7", "Outbreak note: Tovey wedding", "District Health Office", "27 June 2025", "From the health office's website", "fo", [
      "Of 90 guests at a wedding at the Boat House on 14 June, 31 were ill, of whom 19 attended Mill Lane surgery. Cause: salmonella in cooked chicken.",
    ]),
    paper("d8", "Hospital laboratory results", "District Health Office", "2 July 2025", "You asked for it", "fo", [
      "Samples from 17 Mill Lane patients. E. coli of the type found in the Lower Millbrook main: 6. Salmonella: 9. Nothing found: 2.",
    ], "typed"),
    paper("d9", "Test report CL/2304", "Castle Labs to the Water Board", "12 June 2025, 11:05", "The lab sent it to you when you asked", "fu", [
      "Repeat sample, tap 7, taken 10 June. E. coli: 31 per 100 ml. RESULT: FAIL. Taps 5 and 6 also FAIL.",
    ], "typed"),
    paper("d10", "\"Sixty-one poisoned by tap water\"", "Millbrook Gazette", "21 June 2025", "Front page", "ru", [
      "Sixty-one residents have been poisoned by their own taps, the Gazette can reveal.",
    ], "press"),
  ],
  later: split("d3 d9 d5 d8"),
  contacts: [
    { id: "lab", name: "Castle Labs", who: "Does the board's weekly tests.", days: 1 },
    { id: "board", name: "Water Board records", who: "Two days, and they don't hurry.", days: 2 },
    { id: "azad", name: "Shirin Azad", who: "Water quality officer. On leave since the 20th.", days: 1 },
    { id: "pell", name: "Graham Pell", who: "Director.", days: 1 },
    { id: "health", name: "District Health Office", who: "Investigates outbreaks.", days: 1 },
    { id: "abery", name: "Joan Abery", who: "Practice nurse.", days: 1 },
  ],
  leads: [
    lead("q1", "lab", "The results for early June", "result*|june|test*|sample*|early|report*|fail*|when", "We told them on the 5th. I rang it through myself. You'd better have this.", { paper: "d3" }),
    lead("q2", "lab", "Whether there was a second test", "second|repeat|again|another|follow up|12 june|next ; test*|sample*|result*|check*|it|one", "There was, and it was worse. Sent on the 12th.", { paper: "d9" }),
    lead("q3", "board", "Notes of managers' meetings in June", "meeting*|manager*|minutes|notes|june|agenda", "Notes of 9 June enclosed.", { paper: "d5", only: "auditor", otherwise: "Internal management notes are not released to the press." }),
    lead("q4", "health", "What the patients actually had", "patient*|what|germ*|ill*|sick|lab*|hospital|cause|results|had", "Seventeen were tested. Here are the results.", { paper: "d8" }),
    lead("q5", "abery", "Whether some of them had been at the wedding", "wedding|boat house|chicken|tovey|some of them|other cause|party", "Some had, yes. I took them off my list on the Monday and then the paper printed the old number. I've rung the Gazette twice.", {}),
    lead("q6", "azad", "What happened after she wrote to the director", "after|director|pell|happen*|wrote|email|notice|ring|what did", "He rang at nine. He said let's not panic. I asked again after the 12th. Then I stopped drinking it and told my mum to stop. I should have told everybody's mum.", { only: "reporter", otherwise: "I'd be speaking to you officially and I've been told not to. I'm sorry. I think you know what you're looking for." }),
    lead("q7", "pell", "When he first knew", "when|know|knew|first|aware|hear*|learn*|told", "On the 18th. That's when it was confirmed to my satisfaction. One sample in a dirty tap isn't knowing.", {}),
    lead("q8", "pell", "Why there was no notice after the second test", "second|12|repeat|why|notice|no notice|wait*|regatta", "We were arranging it. These things take time. You can't just put a leaflet through four thousand doors. I'd like to stop there.", {}),
  ],
  moments: [
    on("2025-06-05", "d3.1 d3.2 q1", "The laboratory reports the failure and rings it through."),
    on("2025-06-06", "d4.1 d4.2", "Shirin Azad asks for a notice, and the director opens her email."),
    on("2025-06-09", "d5.1", "The managers decide to wait."),
    on("2025-06-10", "d6.1", "The first patient comes to the surgery."),
    on("2025-06-12", "d9.1 q2", "The second test is worse."),
    on("2025-06-14", "d7.1", "The wedding."),
    on("2025-06-18", "d1.1 d1.2", "The boil notice."),
  ],
  claims: [
    claim("d1.2", "wrong", "Within hours of becoming aware. It was thirteen days."),
    claim("d2.1", "wrong", "He'd opened the email on the 6th and talked about it on the 9th."),
    claim("d2.2", "wrong", "They'd had two failed tests."),
    claim("d3.1", "established", "An outside laboratory, writing down a number on the day."),
    claim("d4.1", "established", "She wrote it that morning, to the person who could act on it."),
    claim("d5.1", "established", "The board's own notes of what the director said, and why."),
    claim("d6.1", "established", "61 people came. She saw them. What made them ill is a separate matter."),
    claim("d6.2", "claimed", "It's what people told a busy nurse about what they'd drunk."),
    claim("d8.1", "established", "Six had the same germ as the main. Nine had salmonella, which doesn't come from the tap."),
    claim("d10.1", "wrong", "Nineteen of the sixty-one had been at the wedding."),
    claim("q7", "claimed", "He's telling you what he means by knowing. Report it as his words."),
  ],
  clashes: [
    pair("d1.2", "d3.1 d3.2 d4.1 q1", "The leaflet says that the board became aware that day. The laboratory had told it on the 5th."),
    pair("d2.1", "d4.2 d5.1 q6", "He first heard yesterday at lunch. He'd opened the email at 8.31 on the morning of the 6th."),
    pair("d2.2", "d3.1 d9.1", "Nothing out of the ordinary, he said. Two fails in eight days."),
    pair("d10.1", "d7.1 d8.1 q5", "The Gazette puts all sixty-one down to the water. Nineteen had eaten the chicken."),
  ],
  backs: [
    pair("d3.2", "d4.1", "The laboratory says that it rang her, and she wrote to the director first thing the next day."),
    pair("d4.2", "d5.1 q6", "The receipt shows that he read it. The meeting shows that he'd understood it."),
    pair("d6.2", "d8.1", "Her patients said tap water, and some of them had the germ from the main."),
  ],
  traps: [
    trap("backs", "d10.1", "d6.1", "The Gazette took its number from her list. It isn't a second count."),
    trap("clashes", "d6.1", "d7.1", "Both are true. Her list has everyone who came in, and the wedding guests are on it."),
  ],
  herrings: [
    { paper: "d10", why: "It's on the right side and it's wrong. If you used its number, the board would have spent a week talking about chicken." },
    { paper: "d7", why: "It's a real cause for some of the illness. It doesn't touch the question of when the board knew." },
  ],
  others: [
    point("Some of the illness came from the wedding.", "wedding|chicken|salmonella|boat house|food"),
    point("The director may really have thought that it was one dirty tap, at least until the 12th.", "dirty tap|one sample|false alarm|honest*|genuinely|thought|cautious|repeat"),
  ],
  gaps: [
    point("How many people were ill and never went to the doctor.", "never went|didn't go|not seen|unreported|stayed home|other people|other surger*"),
    point("What was said after the second test on the 12th.", "12|second test|after the repeat|between the 12|six days|18"),
    point("What the 44 who weren't tested had.", "not tested|untested|44|only 17|only seventeen|others had"),
  ],
  nudges: [
    "The board doesn't test its own water. Somebody else does. They'll have kept a copy.",
    "He says that he knew when it was confirmed to his satisfaction. That's a good line. What does his inbox say?",
    "Be careful with sixty-one. Everybody's going to use it, and you ought to know who's in it.",
  ],
  walk: [
    { head: "Sometimes they did know", body: "After a few of these it's easy to fall into the habit of saying that the evidence isn't enough. Here it is. There's an outside laboratory, an email opened at 8.31 and the board's own notes, and they agree with each other. A careful investigator should be able to say yes." },
    { head: "Different witnesses, same story", body: "The laboratory, Ms Azad and the meeting notes weren't copying from one another, and each of them wrote on the day. That's what makes them strong." },
    { head: "Being right with a wrong number", body: "The Gazette and the nurse were on the right side. The Gazette used a number that the nurse had already corrected. The people you're accusing will always find your weakest figure first." },
    { head: "What he knew and what he wanted to know", body: "Mr Pell will say that one sample isn't knowledge. There's something in it on the 6th. There's nothing in it on the 12th." },
  ],
  after: "A careful report would say that the board was told on 5 June, that its director read about it on the 6th and chose to wait, and that it gave the public a false account on the 18th. It would say that the delay very likely made some people ill, give the number that can be shown, and leave the wedding out of it.",
});
