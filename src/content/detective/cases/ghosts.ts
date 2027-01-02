import { crack, reply, turn } from "../pressure";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional State, district and officials. */
export const GHOSTS = investigation({
  id: "ghosts", title: "Attendance", place: "Devgarh, Arunika", theme: "Public money", minutes: 50, difficulty: "Demanding",
  line: "312 teachers are paid every month. On the day that somebody went to look, they weren't there.",
  intro: [
    "On 14 July 2025 a citizens' group called Ginti sent volunteers to every government school in Devgarh district with a list of who was on the payroll. They counted heads. 312 teachers couldn't be found.",
    "The word on every wall by the evening was \"ghosts\". The opposition says that the District Education Officer, R. K. Bhatnagar, has been drawing their salaries.",
    "He says that it's a pack of lies. The children say that it's nice to have somebody visit. You've nine days.",
  ],
  days: 9, span: ["2024-02-01", "2025-08-15"],
  people: [
    { name: "R. K. Bhatnagar", about: "District Education Officer. Signs the salary bill every month." },
    { name: "Sister Lucy Kindo", about: "Headmistress of the middle school at Amda." },
    { name: "Farhan Ali", about: "Runs Ginti. Used to be an accountant." },
    { name: "Mohan Pradhan", about: "Cash clerk at the block office. Types the salary bill." },
  ],
  allegations: [
    alleged("a1", "312 teachers on the payroll don't exist", "The opposition", "0 1 .5 .4", "d3.1 d3.2 d6.1 d6.2 q2 d8.1",
      "Partly supported. 171 of the 312 were somewhere else for a reason, most of them counting voters. That leaves 141 whom nobody can account for, and their salaries go into nine bank accounts. That's a scandal. It just isn't the one on the wall."),
    alleged("a2", "Mr Bhatnagar has been taking the money", "The opposition", "0 .3 1 .2", "d5.1 d8.1 d8.2 q4 q5",
      "Not enough evidence. He signed for it every month without looking, and that's bad enough. The nine accounts were opened through the block office and the names on them haven't been released. Nothing links them to him."),
    alleged("a3", "The department was warned more than a year ago and did nothing", "Sister Lucy Kindo", "1 .5 0 0", "d1.1 d2.1 d2.2 q1 q6",
      "Supported. She wrote in March 2024 with eleven names. The answer came two months later and said that the matter was noted. The same eleven names were on the salary bill in June 2025."),
  ],
  papers: [
    paper("d1", "Letter: names on my register", "Sister Lucy Kindo, Amda", "11 March 2024", "She kept a carbon copy", "fo", [
      "Eleven persons are shown as teachers at this school whom I have never met. I have taught here for twenty-two years. I enclose the names.",
      "I would also be grateful for a new roof.",
    ], "typed"),
    paper("d2", "Reply to the headmistress", "District Education Office", "9 May 2024", "She kept that too", "fo", [
      "With reference to your letter dated 11.03.2024, the matter has been noted.",
      "You are advised that correspondence on establishment matters should not be combined with requests for building works.",
    ]),
    paper("d3", "Ginti's count", "Ginti", "14 July 2025", "On their website", "fu", [
      "We visited 408 schools between 10 am and 1 pm with the June payroll. Teachers on the list: 2,960. Present or signed in: 2,648. Not found: 312.",
      "We asked the head of each school where the missing teachers were. 190 heads said that they didn't know. We did not check leave records.",
    ]),
    paper("d4", "\"312 GHOSTS\"", "Devgarh Samachar", "15 July 2025", "Front page", "ru", [
      "312 teachers who do not exist are being paid by you. The officer who signs for them lives in a house with a swimming pool.",
    ], "press"),
    paper("d5", "Certificate on the salary bill, June 2025", "R. K. Bhatnagar", "30 June 2025", "Published with the accounts", "fo", [
      "Certified that I have satisfied myself that all persons named in this bill were on duty during the month. 2,960 names. Signed, R. K. Bhatnagar.",
    ]),
    paper("d6", "Duty and leave list, 14 July", "District Collector's office", "14 July 2025", "You asked for it", "fo", [
      "Teachers on voters' list duty by order of the Election Commission: 118. On maternity or medical leave: 41. Transferred out in June, payroll not yet corrected: 12. Total: 171.",
      "All 171 are confirmed by name against the payroll.",
    ]),
    paper("d7", "Statement", "R. K. Bhatnagar", "16 July 2025", "Read to the press", "fo", [
      "Every single one of these teachers was on election duty. This is a conspiracy against hard-working public servants.",
      "I inspect every school in this district personally, every year.",
    ]),
    paper("d8", "Payment advice, unexplained names", "District Treasury", "June 2025", "You asked for it", "fo", [
      "141 salaries at Rs. 28,000, total Rs. 39,48,000, credited to nine accounts at two branches.",
      "All nine accounts introduced by the Block Education Office, Amda, between January 2022 and August 2023. Account holders' names withheld under banking rules.",
    ]),
    paper("d9", "Municipal record, 4 Civil Lines", "Devgarh Municipality", "2019", "Public record", "fo", [
      "Official residence of the District Education Officer. Built 1931. One water tank, disused, 6 metres by 4.",
    ]),
  ],
  later: ["d6", "d8", "d9"],
  contacts: [
    { id: "collector", name: "The Collector's office", who: "Has a file on everything. Two days to find it.", days: 2 },
    { id: "treasury", name: "District Treasury", who: "Pays the salaries. Two days.", days: 2 },
    { id: "lucy", name: "Sister Lucy Kindo", who: "Headmistress, Amda. Has been waiting for somebody to ask.", days: 1 },
    { id: "ali", name: "Farhan Ali", who: "Runs Ginti. Careful with numbers, less careful with headlines.", days: 1 },
    { id: "bhatnagar", name: "R. K. Bhatnagar", who: "District Education Officer. Very loud on the telephone.", days: 1 },
    { id: "pradhan", name: "Mohan Pradhan", who: "Cash clerk, Amda block. New motorcycle.", days: 1 },
  ],
  leads: [
    lead("q1", "lucy", "Whether anything changed after she wrote", "chang*|after|wrote|letter|happen*|reply|since|answer", "They sent me a letter to say that they'd got my letter. The eleven are still there. I know their names by heart now. I pray for them, in case they're real."),
    lead("q2", "collector", "Who was on election duty or leave that day", "duty|leave|election|where were|absent|away|list|maternity|voter*", "List for 14 July enclosed. We can vouch for each name on it.", { paper: "d6" }),
    lead("q3", "treasury", "Where the unexplained salaries go", "where|salar*|account*|bank|paid|money|141|credit*", "Payment advice enclosed. We don't usually get asked.", { paper: "d8" }),
    lead("q4", "bhatnagar", "Whether he checked the names before he signed", "check*|sign*|certif*|names|read|before|look*", "Two thousand nine hundred and sixty names, every month, with the treasury boy standing at my elbow. Do you read everything that you sign? I sign. The block office checks. That's what the block office is for.", { only: "reporter", otherwise: "I'll answer the audit in the proper form, through the proper channel, after the monsoon session." }),
    lead("q5", "pradhan", "Who opened the nine accounts", "open*|account*|nine|who|bank|introduc*|form*", "I fill in the forms that I'm given. Somebody gives me a form and I fill it in. There are a lot of forms. I don't remember each form. Is that all?"),
    lead("q6", "lucy", "Whether Mr Bhatnagar has ever inspected her school", "inspect*|visit*|bhatnagar|come|came|ever|officer", "Once, in 2021. He stayed in the car. It was raining, to be fair to him, and we haven't got much of a roof."),
    lead("q7", "ali", "What the 312 means", "312|mean*|number|ghost*|count*|figure|missing", "It means not found. I said \"not found\" to the newspaper about six times. I never said \"ghosts\". I've got to live with that word now. Some of them were probably on duty. We should've asked for the duty list first and we didn't."),
    lead("q8", "collector", "What the municipal record says about his house", "house|pool|swimming|lives|residence|property|home|municipal", "It's a government house. Every officer since 1931 has had it. Record enclosed. Nobody's ever swum in that tank.", { paper: "d9", only: "auditor", otherwise: "We don't give out officers' addresses. You'll understand why, this week." }),
  ],
  moments: [
    { what: "Sister Lucy wrote with eleven names.", on: "2024-03-11", cites: ["d1.1", "d1.2"] },
    { what: "The department noted the matter.", on: "2024-05-09", cites: ["d2.1", "d2.2"] },
    { what: "Mr Bhatnagar certified 2,960 teachers as on duty.", on: "2025-06-30", cites: ["d5.1"] },
    { what: "Ginti counted heads, and 171 of the missing were elsewhere for a reason.", on: "2025-07-14", cites: ["d3.1", "d3.2", "d6.1", "d6.2"] },
    { what: "The word \"ghosts\" appeared.", on: "2025-07-15", cites: ["d4.1"] },
    { what: "Mr Bhatnagar said that they were all on election duty.", on: "2025-07-16", cites: ["d7.1", "d7.2"] },
  ],
  claims: [
    claim("d1.1", "established", "She's describing her own school and she gave names. They were on the bill a year later."),
    claim("d2.1", "established", "It's their reply, on their paper."),
    claim("d3.1", "established", "It's a count, done on one morning, of who was there. It says \"not found\" and means it."),
    claim("d4.1", "wrong", "171 of them exist and were somewhere else. The swimming pool is a water tank."),
    claim("d5.1", "wrong", "He certified that all 2,960 were on duty. At least 141 can't be shown to have been anywhere."),
    claim("d6.1", "established", "An independent office with no stake in it checked the names one by one."),
    claim("d7.1", "wrong", "118 were. That isn't every single one."),
    claim("d7.2", "claimed", "He says so. The headmistress at Amda remembers a car in the rain."),
    claim("d8.1", "established", "The treasury's own payment record. 141 people don't usually share nine accounts."),
    claim("q5", "claimed", "You've only his word for it, and he's not giving you many of those."),
    claim("k1", "claimed", "He's pointing upwards, and he's every reason to. He hasn't shown you anything."),
  ],
  clashes: [
    pair("d4.1", "d6.1 q7 d6.2", "The paper says that 312 teachers don't exist. 171 of them have been accounted for by name."),
    pair("d7.1", "d6.1 d8.1", "He says that every one was on election duty. 118 were. 141 can't be found at all."),
    pair("d5.1", "d3.1 d1.1 d8.1", "He certified that everyone was on duty, and plenty of them weren't anywhere."),
    pair("d7.2", "q6", "He inspects every school, every year. She's seen him once, through a car window."),
  ],
  backs: [
    pair("d1.1", "d8.2 q1", "Her eleven names and the nine accounts both come from Amda."),
    pair("d2.1", "q1", "The reply says noted, and nothing happened."),
    pair("d3.2", "q7", "Ginti said itself that it hadn't checked who was on leave."),
  ],
  traps: [
    trap("backs", "d4.1", "d3.1", "The newspaper took its number from the count and added its own word."),
    trap("backs", "d8.1", "d4.1", "141 salaries in nine accounts is very bad. It doesn't make it 312, and it doesn't say whose accounts they are."),
  ],
  herrings: [{ paper: "d4", why: "The house with the swimming pool is there to make you angry. Every officer since 1931 has lived in it, and the pool's a tank." }],
  others: [
    point("The block office may have done it, with Mr Bhatnagar too lazy to notice.", "block office|clerk|pradhan|lazy|careless|didn't notice|negligen*|without him|somebody else"),
    point("Some of the 141 may be real people who were wrongly listed or weren't asked for properly.", "real people|wrongly listed|error*|mistake*|records|absent without|truant|just absent"),
    point("Teachers pulled out for election work are a problem of their own.", "election|duty|pulled out|voters|shortage"),
  ],
  gaps: [
    point("Whose names are on the nine accounts.", "whose|names|nine accounts|account holder*|who owns|bank"),
    point("How long it's been going on, and how much has gone.", "how long|how much|since|total|years|months"),
    point("Whether Mr Bhatnagar knew.", "bhatnagar knew|did he know|whether he|aware|knowingly"),
  ],
  nudges: [
    "Three hundred and twelve missing on a Monday. How many would be missing from this office? Find out who had a reason.",
    "Forget where the teachers are. Where are the salaries?",
    "He signed it. That's one thing. He spent it. That's another. Have you got the other?",
  ],
  pressure: {
    loud: { collector: 1, treasury: 1, lucy: 1, ali: 1, bhatnagar: 3, pradhan: 2 },
    turns: [
      turn("t1", 2, "ghosts.pradhan", "A motorcycle outside", "It's there when you go in and it's there when you come out. Mohan Pradhan's sitting on it with the engine off. \"Madam, sir, I've got two girls in school,\" he says. \"Real ones.\"",
        reply("talk", "Sit down on the wall and let him talk", "days 1, heat -1", "He doesn't say what he came to say. He tells you about his girls. At the end he says \"It was never for me,\" and then he kicks the thing into life and goes."),
        reply("plate", "Write down the number plate where he can see", "shuts pradhan", "He watches you do it. He doesn't come back."),
        reply("go", "Walk past", "heat 1", "He follows you as far as the bridge.")),
      turn("t2", 5, "crowd", "The teachers' union", "There are four hundred of them, real ones, on the road with their registers. They've been called ghosts for a week. One of them has been teaching for thirty-one years and she wants you to shake her hand so that you can see that it's solid.",
        reply("shake", "Shake it", "heat -2", "It's solid. She holds on for quite a while."),
        reply("speak", "Get up on the cart and tell them what you've found so far", "days 1, heat -3", "You say that 171 of them were where they should've been. There's a cheer. You say that there are 141 names that nobody knows. There's no cheer, but they all start talking."),
        reply("avoid", "Go round by the canal", "heat 1", "You're seen.")),
      turn("t3", 8, "ghosts.bhatnagar", "An order of transfer", "Sister Lucy's been posted to a school 190 kilometres away, with effect from Monday. It's signed by Mr Bhatnagar. It says \"administrative grounds\".",
        reply("collector", "Take it to the Collector today", "days 1, heat -2", "The Collector reads it and puts it in a drawer and locks the drawer. \"It seems to have been mislaid,\" he says."),
        reply("print", "Publish the order now", "heat 2, shuts bhatnagar", "It's cancelled by lunchtime. He won't be taking your calls.")),
    ],
    cracks: [
      crack("k1", "pradhan", "d8.1 d8.2", "Nine. You've got all nine. I introduced them because I was told to introduce them. The forms came down in an envelope from upstairs. I never saw a face. I got four thousand a month to not ask, and I didn't ask. I can't tell you which upstairs. There are three floors."),
      crack("k2", "bhatnagar", "d1.1 d2.1 d2.2", "\"Noted.\" That's my stamp. I've got a stamp that says \"noted\". If I'd opened that envelope she'd have been on the phone about her roof as well. Yes. I see how it looks. I see how it looks."),
    ],
  },
  walk: [
    { head: "Not found isn't a ghost", body: "Ginti was careful. It said \"not found\" and it said what it hadn't checked. The word \"ghost\" came from somebody who needed a headline by six." },
    { head: "The boring list", body: "A duty list from the Collector's office cleared 171 people in an afternoon. Nobody had asked for it, because it was going to make the story smaller." },
    { head: "141 and nine", body: "What's left is smaller and much worse. You don't need to meet the teachers to know that there's something wrong with 141 salaries in nine accounts." },
    { head: "A signature", body: "He put his name to something that he hadn't read, month after month, and a headmistress had told him. You can say all of that. You can't say that he had the money." },
  ],
  after: "A careful report would say that 171 of the 312 were on duty or leave, that 141 can't be accounted for and are paid into nine accounts introduced by one block office, that the department was told in March 2024, and that it isn't known who has the money.",
});
