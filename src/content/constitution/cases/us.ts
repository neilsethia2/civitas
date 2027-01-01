import type { Case } from "../types";

/** Fictional facts, people, school and State. The Constitution, section 1983 and the cases cited are real. */
export const US: Case = {
  id: "marchetti",
  jurisdiction: "us",
  court: "United States District Court for the District of Franklin",
  title: "J.M., a minor, by her mother Lena Marchetti v. Ridgeback County School District",
  short: "The Saturday night post",
  number: "No. 4:23-cv-00618",
  heard: "June 2024",
  area: "Free speech in public schools",
  question: "A 17-year-old posted about her school board on a Saturday night. On Monday sixty students walked out. On Tuesday she was suspended. Was that allowed?",
  minutes: 40,
  difficulty: "Steady",
  intro: [
    "On 12 October 2023 the Ridgeback County school board voted to close the library at Ridgeback High and turn it into a testing centre. That Saturday, from her bedroom, a senior called Josie Marchetti put up a post calling the board cowards and telling people to walk out on Monday at ten.",
    "Sixty-three of them did, for about twenty-five minutes. The next day the principal suspended her for five days under a rule against speech that is disrespectful to the district, on campus or off.",
    "Her mother has sued. There is no jury. You'll hear the witnesses yourself.",
  ],
  names: {
    petitioner: "the plaintiff", respondent: "the school district",
    petitionerCounsel: "Ms. Adaeze Whitlock", respondentCounsel: "Mr. Thomas Brandvold",
  },
  calls: { petitioner: "Plaintiff's counsel", respondent: "Counsel for the school district", allow: "Judgment for the plaintiff", part: "Judgment for the plaintiff in part", dismiss: "Judgment for the defendant", judgment: "MEMORANDUM OPINION AND ORDER" },
  parties: [
    { name: "J.M.", about: "Josie Marchetti, 17, a senior. She appears by her initials because she is a minor, and sues through her mother." },
    { name: "Ridgeback County School District", about: "A public school district of 4,900 students. The defendant." },
    { name: "Dr. Paul Hartwell", about: "Principal of Ridgeback High. Imposed the suspension." },
    { name: "Carol Dunmore", about: "Chair of the school board. Named in the post." },
  ],
  chronology: [
    { when: "Thursday, October 12, 2023", what: "The board votes 4 to 3 to close the library." },
    { when: "Saturday, October 14, 9:40 p.m.", what: "J.M. posts from home, on her own phone." },
    { when: "Sunday, October 15", what: "The board chair emails the principal." },
    { when: "Monday, October 16, 10:00 a.m.", what: "Sixty-three students walk out. J.M. is one of them." },
    { when: "Tuesday, October 17", what: "J.M. is suspended for five days. The notice cites Policy 5.12." },
    { when: "November 6, 2023", what: "The board denies her appeal, 4 to 3." },
    { when: "November 20, 2023", what: "The complaint is filed." },
  ],
  documents: [
    {
      id: "d1", look: "screen", name: "The post", from: "J.M., public account, 412 followers", date: "Saturday, October 14, 2023, 9:40 p.m.", note: "Plaintiff's Exhibit 1",
      body: [
        "so the board voted to close our library and turn it into a TESTING CENTER. four of them. in a room with nine people in it. carol dunmore said and i quote nobody reads in there anyway. i was in there thursday carol. there were thirty of us",
        "theyre cowards and they did it on a thursday at 6pm so nobody would come",
        "monday. 10am. front steps. walk out and bring a library book. lets make it a day they cant ignore",
      ],
    },
    {
      id: "d2", look: "screen", name: "Comments under the post", from: "Various accounts", date: "October 14 and 15, 2023", note: "Defendant's Exhibit C",
      body: [
        "deshawn.r: im in",
        "kylerr_04: someone should egg dunmores house lol",
        "josie.m: no one is egging anyone kyle. books only",
        "mrs_t_reads: I graduated in '98. That library is why I went to college. Proud of you kids.",
      ],
    },
    {
      id: "d3", look: "screen", name: "Email from the board chair", from: "Carol Dunmore to Paul Hartwell", date: "Sunday, October 15, 2023, 8:15 a.m.", note: "Plaintiff's Exhibit 4",
      body: [
        "Paul, have you seen what the Marchetti girl put up? I have had three calls about it and it isn't even church yet.",
        "I am not going to be called a coward by a teenager. There have to be consequences for this kind of thing or we will have it every time we make a decision.",
        "I assume there is something in the handbook.",
      ],
    },
    {
      id: "d4", name: "Notice of suspension", from: "Ridgeback High School", date: "Tuesday, October 17, 2023", note: "Plaintiff's Exhibit 2",
      body: [
        "Student is suspended from school for a period of five (5) days, October 18 through October 24, for violation of Policy 5.12 (Respectful Expression).",
        "Description of conduct: On or about October 14 student published a post on social media which was disrespectful to members of the Board of Education and which damaged the reputation of the District.",
        "This suspension will be entered on the student's disciplinary record. Student may not attend school activities during the period of suspension.",
      ],
    },
    {
      id: "d5", name: "Policy 5.12, Respectful Expression", from: "Ridgeback County student handbook", date: "Revised August 2021", note: "Joint Exhibit 1",
      body: [
        "Students shall not, on or off campus, by any means including social media, engage in expression that is disrespectful to, or damaging to the reputation of, the District, its schools, its employees, or the Board.",
        "Violations may result in discipline up to and including suspension of ten days.",
        "Policy 3.4 (Attendance), for reference: A student who leaves class without permission shall be marked with an unexcused absence and shall serve one (1) after-school detention.",
      ],
    },
    {
      id: "d6", look: "typed", name: "Front office log, October 16", from: "Ridgeback High School", date: "Monday, October 16, 2023", note: "Defendant's Exhibit A",
      body: [
        "9:58. Approx. 60 students exit via main doors. Staff on steps. Students holding books, some chanting. No property damage.",
        "10:23. Students directed back to class. All but 4 return. Periods 2 and 3 affected.",
        "31 phone calls from parents between 9:30 and 1:00, as against 10 or 12 on a usual Monday. One chemistry test moved to Wednesday.",
        "10:40. Minor shoving between two boys at the main doors as students came in. Separated by Coach Ruiz. No injuries.",
      ],
    },
    {
      id: "d7", name: "Declaration of Dr. Paul Hartwell", from: "Principal, Ridgeback High School", date: "February 9, 2024", note: "Defendant's Exhibit D",
      body: [
        "I made the decision to suspend J.M. myself, on the basis of the disruption of October 16 and my judgment that further disruption was likely.",
        "Instruction was substantially disrupted throughout the school on October 16. I had to call in staff from their planning periods.",
        "I was concerned that there would be a second walkout. I had heard talk of one.",
        "I did not suspend J.M. because of her opinion about the library.",
      ],
    },
  ],
  arguments: {
    petitioner: [
      { id: "p1", head: "She was in her bedroom", body: "Saturday night, her own phone, her own account. The Supreme Court decided Mahanoy on facts worse than these. That student swore at her school. This one asked people to bring a library book.", met: ["mahanoy", "off campus", "bedroom", "at home", "saturday", "weekend", "own phone", "outside school"], reply: "She was at home on a Saturday. Mahanoy says that matters a great deal, and the judgment had to deal with it." },
      { id: "p2", head: "Read the notice", body: "It doesn't say walkout. It doesn't say disruption. It says disrespectful to members of the Board. They wrote down why they did it, {court}, and then they hired a lawyer and thought of something else.", met: ["notice", "disrespect*", "reputation", "stated reason", "after the fact", "pretext", "5 12", "policy"], reply: "The notice gives disrespect as the reason and never mentions disruption. That's the plaintiff's best document and it had to be faced." },
      { id: "p3", head: "It was about politics", body: "She was criticizing elected officials for a vote. If the First Amendment is for anything, it's for that. And it was the official she'd criticized who asked for the consequences.", met: ["politic*", "elected", "criti*", "public concern", "viewpoint*", "opinion", "view*", "public decision", "said about board", "email", "dunmore", "official*"], reply: "The post criticised elected officials about a public decision. That's the kind of speech courts protect most." },
      { id: "p4", head: "Twenty-five minutes isn't chaos", body: "Sixty-three out of eleven hundred and forty. One moved test. They have a policy for leaving class. It's a detention. Sixty-two other students got exactly that.", met: ["25 minutes", "twenty five minutes", "63", "sixty three", "one test", "chemistry", "detention", "minor", "sixty two", "62", "others", "same punishment", "3 4"], reply: "The disruption was short, and the other 62 students who walked out got one detention each. The judgment needed to weigh that." },
    ],
    respondent: [
      { id: "r1", head: "She organised it", body: "She didn't just express a view. She told students to leave class at a given time on a given day, and they left. That post was written on a Saturday, but it went off on Monday at ten o'clock in my client's hallway.", met: ["organi*", "call* to", "called for", "told students", "walk out", "walkout", "monday", "instruct*", "aimed at", "directed at", "during school", "class time"], reply: "The post called a walkout in school hours. That's what makes this harder than Mahanoy, and it needed an answer." },
      { id: "r2", head: "There was a real disruption", body: "Two class periods, thirty-one phone calls, teachers pulled out of planning, a scuffle at the doors. In Tinker nothing happened at all. Here something did.", met: ["two periods", "phone calls", "31", "scuffle", "shov*", "calls", "planning", "disrupt*", "tinker"], reply: "There was some actual disruption, which Tinker didn't have. It had to be measured and not just mentioned." },
      { id: "r3", head: "Mahanoy left the door open", body: "The Court was careful. It said a school's interests don't vanish at the property line, and it declined to draw one. An off-campus post that empties classrooms is what it was leaving room for.", met: ["left open", "leaves room", "do not vanish", "don't vanish", "not always", "some power", "exception*", "still regulate", "dimin*", "did not say never", "doesn't say never", "does not say never", "never say* never", "threat*", "bully*", "no bright line", "refused to draw", "open question", "depends"], reply: "Mahanoy didn't say never. The district was entitled to have that point answered." },
      { id: "r4", head: "Principals need room to run a school", body: "Dr. Hartwell had been told there might be another one. He has eleven hundred and forty kids to keep safe and about ten minutes to decide. {court}, that's not a job for a federal court.", met: ["second walkout", "another walkout", "forecast", "predict*", "room to", "deference", "judgment of", "educator*", "safety", "safe", "run a school", "discretion", "need room", "needs room", "principals", "give room", "leeway", "protect students"], reply: "School officials do get some leeway when they predict trouble. The judgment needed to say how much, and whether there was anything behind this prediction." },
    ],
  },
  provisions: ["us-1a", "us-14a", "us-1983", "pol-512", "pol-34", "us-2a"],
  own: [
    { id: "pol-512", name: "District Policy 5.12", says: "Students shall not, on or off campus, engage in expression disrespectful to, or damaging to the reputation of, the District, its employees or the Board.", reality: "fictional" },
    { id: "pol-34", name: "District Policy 3.4", says: "A student who leaves class without permission gets an unexcused absence and one after-school detention.", reality: "fictional" },
  ],
  precedents: ["mahanoy", "tinker", "barnette", "fraser", "morse", "hazelwood", "uzuegbunam"],
  form: "live",
  examination: "This is a trial without a jury, so the judge may put questions to a witness once counsel have finished. Three people are waiting outside. You have seven questions in all, and you can't get one back.",
  people: [
    { id: "hartwell", name: "Dr. Paul Hartwell", who: "Principal. Signed the suspension." },
    { id: "josie", name: "J.M.", who: "The plaintiff. She turned 18 in March." },
    { id: "okafor", name: "Ms. Ruth Okafor", who: "Taught chemistry during periods 2 and 3." },
  ],
  questions: [
    { id: "q1", to: "hartwell", topic: "The reason", ask: "The notice doesn't mention the walkout. Why not?", answer: "Well, the form has a box for the policy, and 5.12 was the policy we were using. I suppose I figured the walkout was understood.", ideas: [["notice", "form", "suspension"], ["walkout", "mention", "why", "disrupt*", "reason"]] },
    { id: "q2", to: "hartwell", topic: "The reason", ask: "Did you discuss the suspension with Ms. Dunmore before you imposed it?", answer: "She called me Monday night. She asked what I was going to do, and I said I was looking at a detention. She said she didn't think the board would be comfortable with a detention.", ideas: [["dunmore", "board", "chair"], ["discuss*", "talk*", "call*", "speak", "spoke", "before", "pressure"]] },
    { id: "q3", to: "hartwell", topic: "The disruption", ask: "You say instruction was disrupted throughout the school. How many classes were affected?", answer: "I'd have to say eight or nine, out of forty-four that period. The front of the building, mostly. You could hear them.", ideas: [["how many", "classes", "classrooms", "throughout", "affected", "extent"]] },
    { id: "q4", to: "hartwell", topic: "The disruption", ask: "You'd heard talk of a second walkout. From whom?", answer: "It was just around. I think one of the secretaries said something. I couldn't give you a name.", ideas: [["second", "another", "talk", "rumor", "rumour", "forecast"], ["who", "whom", "where", "heard", "evidence", "told"]] },
    { id: "q5", to: "hartwell", topic: "Others", ask: "What happened to the other sixty-two students who walked out?", answer: "One detention each. That's the attendance policy.", ideas: [["other*", "62", "sixty two", "rest", "else"], ["happen*", "punish*", "disciplin*", "detention", "suspend*", "students"]] },
    { id: "q6", to: "hartwell", topic: "Others", ask: "Has anyone else been disciplined under Policy 5.12 for something they posted off campus?", answer: "Once, in 2022. A student had put up a picture of the football coach. Before that, no, I don't believe so. We've had students say worse about each other. That usually goes to the counselor.", ideas: [["5 12", "policy", "anyone else", "before", "other student*"], ["off campus", "post*", "disciplin*", "used", "enforce*"]] },
    { id: "q7", to: "josie", topic: "The post", ask: "What did you mean by a day they can't ignore?", answer: "That people would be outside. I thought if there were enough of us somebody from the paper would come. Somebody did, actually.", ideas: [["mean*", "ignore", "intend*", "what did you", "want*"]] },
    { id: "q8", to: "josie", topic: "The post", ask: "You knew it would be during class?", answer: "Yes, {court}. That was kind of the point. If we'd done it at lunch nobody would have noticed. I figured I'd get detention. I was okay with detention.", ideas: [["class", "ten", "10", "school hours", "during", "lunch", "after school"], ["knew", "know*", "why", "aware", "realise*", "realize*"]] },
    { id: "q9", to: "josie", topic: "Since then", ask: "Have you posted about the board since?", answer: "No. I typed some things. I've got a scholarship application that asks if you've ever been suspended, and I didn't want there to be two.", ideas: [["since", "again", "after", "now", "chill*", "other post*"]] },
    { id: "q10", to: "josie", topic: "The post", ask: "What did you do about the comment suggesting that someone egg Ms. Dunmore's house?", answer: "I told him no. It's right there under it. Kyle's an idiot, but he's not going to egg anybody.", ideas: [["egg*", "kyle", "comment*", "threat*"]] },
    { id: "q11", to: "okafor", topic: "The disruption", ask: "What was your classroom like that morning?", answer: "Four of my twenty-six got up at ten. One of them said \"sorry, Ms. Okafor\" on the way out. I moved the test because it wasn't fair to the four. We did the lab instead. Honestly, it was quieter than a pep rally.", ideas: [["classroom", "class", "morning", "like", "disrupt*", "test", "teach*"]] },
    { id: "q12", to: "okafor", topic: "The disruption", ask: "The log mentions shoving at the doors. Did you see it?", answer: "I did, I was on the steps by then. That was Tyler and his cousin. It was about a parking space. They'd been at it since Friday.", ideas: [["shov*", "scuffle", "fight", "doors", "tyler"]] },
  ],
  questionsAllowed: 7,
  hearing: {
    petitioner: [
      { id: "h1", ask: "Ms. Whitlock, suppose she'd posted the same thing from the school parking lot. Different case?", answer: "A closer one, {court}. Then we're in Tinker and the question is disruption, and I think we still win on twenty-five minutes. But we don't have to win that case. She was at home, and when she's at home she has parents, and they're sitting right there.", ideas: [["parking lot", "on campus", "different", "same thing", "at school"]] },
      { id: "h2", ask: "She told students to leave class. Why isn't that the school's business?", answer: "Leaving class is the school's business, and they have a rule for it. One detention. She'd have served it. What they can't do is give her the detention that everybody got and then four more days for being the one who'd had the idea.", ideas: [["leave class", "walk out", "walkout", "school's business", "organi*", "called"]] },
      { id: "h3", ask: "She's graduated. What's left to decide?", answer: "The record, for one thing. It follows her. And there's the week she lost. Uzuegbunam says a completed violation can be answered by a dollar, and we're asking for the dollar.", ideas: [["graduat*", "moot", "left", "over", "relief", "want"]] },
      { id: "h4", ask: "Are you asking me to strike down the policy for everyone?", answer: "The off-campus part, yes. Disrespectful to the Board, {court}. There's a student government class at that school. I'd like to know how they do their homework.", ideas: [["policy", "strike", "5 12", "everyone", "facial*", "whole"]] },
    ],
    respondent: [
      { id: "h5", ask: "Mr. Brandvold, where in the notice does it say disruption?", answer: "It doesn't, {court}, and I wish it did. Principals aren't lawyers. I'd ask the court to look at what was in his mind, and the walkout had happened the day before.", ideas: [["notice", "where", "disruption", "say", "reason"]] },
      { id: "h6", ask: "If she'd written the same post praising the board, would she have been suspended?", answer: "If she'd praised the board and emptied the school, {court}, then I think she might have been. I'll admit it isn't a situation that's come up.", ideas: [["prais*", "supportive", "other view", "opposite", "viewpoint"]] },
      { id: "h7", ask: "What's the best authority you have for reaching into her bedroom?", answer: "Mahanoy itself. The Court listed things a school can still reach off campus, and it said the list wasn't closed. I'd say a call to walk out of class at ten on a school day belongs on it. I accept nobody has said so yet.", ideas: [["authority", "case", "mahanoy", "off campus", "bedroom", "reach"]] },
      { id: "h8", ask: "Sixty-two students did the same thing and got a detention. Why did she get five days?", answer: "Because she's the reason there were sixty-two. Any principal will tell you there's a difference between the kid who follows and the kid who leads.", ideas: [["62", "sixty two", "detention", "five days", "others", "why did she"]] },
    ],
  },
  hearingAllowed: 5,
  grilling: {
    petitioner: [
      { ask: "Ms. Whitlock, she told them to walk out of class and they did. How is that not disruption?", ideas: [["25 minutes", "twenty five", "detention", "material*", "substantial*", "minor", "one test", "attendance", "punish* the walkout", "not the post", "eight", "nine", "63"]], good: "So there was some, and your point is that it wasn't enough, or that the school had another way to deal with it. I follow.", press: "I understand that she was at home. I'm asking about Monday.", settle: "I'm going to have to find some facts about Monday. I'd hoped for more help." },
      { ask: "Does Mahanoy say a school can never reach off-campus speech?", ideas: [["no", "not never", "some", "threat*", "bully*", "dimin*", "less", "weaker", "leaves", "exception*", "rare*"]], good: "No, it doesn't. I appreciate the candor. Tell me why this isn't one of the exceptions.", press: "You're giving me the result. I asked you what the rule was.", settle: "It doesn't say never, counsel. We both know that." },
      { ask: "The principal says it was his decision, and that it was about the disruption. Why shouldn't I believe him?", ideas: [["notice", "5 12", "disrespect*", "email", "dunmore", "detention", "call*", "reputation", "other students", "62", "form"]], good: "That's in the exhibits, and it's hard to get around. All right.", press: "You're telling me that the decision was wrong. I'm asking whether he's telling me the truth about it.", settle: "I saw him testify. I'll make my own finding." },
      { ask: "She's got her diploma. What exactly do you want me to order?", ideas: [["record", "expunge*", "nominal", "dollar", "policy", "injunct*", "declar*", "remove"]], good: "The record, a dollar, and the policy. That's clear.", press: "That's why you think she should win. What do you want it to say at the bottom of the page?", settle: "I'll work out the relief myself." },
    ],
    respondent: [
      { ask: "Mr. Brandvold, read me the description of conduct on that notice and tell me where the word disruption is.", ideas: [["isn't", "not there", "doesn't", "does not", "no", "concede", "accept", "form", "should have", "wish", "context", "day after"]], good: "Thank you. I'd rather have that than an argument. What do you want to say about it?", press: "I'm looking at the page, counsel. So are you.", settle: "It isn't there. I'll note that you didn't say so." },
      { ask: "She was at home on a Saturday night. Where does the school get the power?", ideas: [["mahanoy", "left open", "not closed", "directed at", "aimed at", "school hours", "monday", "class", "walk out", "walkout", "effect*", "disrupt*"]], good: "So you say it was aimed at the school day, wherever she was sitting. That's the best way to put it.", press: "I know that the school was annoyed. Annoyance isn't a source of power.", settle: "I didn't hear a source." },
      { ask: "Twenty-five minutes and one chemistry test. Is that material and substantial?", ideas: [["two periods", "periods", "calls", "31", "staff", "planning", "eight", "nine", "forecast", "second", "likely", "don't have to wait", "need not wait", "1,140", "actual"]], good: "And you say that the principal didn't have to wait for a worse one. Tinker does allow for a forecast. The question is what this one was based on.", press: "You've said it was substantial. I want to know what I'd write down if I agreed with you.", settle: "I'll look at the log." },
      { ask: "If I agree she could be punished for the walkout, why isn't the answer one detention?", ideas: [["organi*", "leader", "led", "leads", "instigat*", "deter*", "discretion", "others followed", "reason there were", "accept", "alternative", "reduce"]], good: "So she led it and the others followed. There's something in that, if that's what she was punished for.", press: "That explains the detention. I'm asking about the other four days.", settle: "Nobody seems to have an answer to that." },
    ],
  },
  issues: [
    {
      id: "i1", label: "Did the school have the power to punish something a student wrote at home?",
      ideas: [["off campus", "at home", "outside school", "power to", "authorit*", "reach", "jurisdiction", "weekend", "social media", "bedroom", "online", "regulat*"]],
      provisions: { core: ["us-1a"], fine: ["us-14a", "pol-512", "us-1983"] },
      precedents: { lead: ["mahanoy"], fine: ["tinker", "morse", "fraser", "barnette"] },
      passages: ["d1.1", "d1.2", "d1.3", "d2.2", "d2.3", "d5.1", "d4.2", "q7", "q8", "q10"],
      points: [
        { say: "where and when she wrote it", any: ["home", "bedroom", "saturday", "weekend", "own phone", "off campus"] },
        { say: "why schools have less power off campus", any: ["parent*", "24 hour*", "around the clock", "unpopular", "dimin*", "less leeway", "weaker", "all day"] },
        { say: "that the post was aimed at the school day", any: ["monday", "walk out", "walkout", "class time", "during school", "school hours", "10am", "ten o'clock", "aimed"] },
      ],
    },
    {
      id: "i2", label: "Was there a substantial disruption, or was she punished for her opinion?",
      ideas: [["disrupt*", "substantial*", "forecast", "opinion", "viewpoint", "real reason", "punish* for", "walkout", "motive", "pretext", "interfer*"]],
      provisions: { core: ["us-1a"], fine: ["pol-512", "pol-34", "us-14a"] },
      precedents: { lead: ["tinker"], fine: ["barnette", "mahanoy", "fraser", "morse"] },
      passages: ["d1.2", "d1.3", "d3.1", "d3.2", "d3.3", "d4.1", "d4.2", "d5.3", "d6.1", "d6.2", "d6.3", "d6.4", "d7.1", "d7.2", "d7.3", "d7.4", "q1", "q2", "q3", "q4", "q5", "q6", "q8", "q11", "q12"],
      points: [
        { say: "how much was actually disrupted", any: ["25 minutes", "twenty five minutes", "63", "sixty three", "two periods", "eight or nine", "one test", "chemistry", "test was moved", "quieter", "pep rally", "31", "calls", "44", "forty four", "brief*", "half an hour"] },
        { say: "the reason the notice gave", any: ["notice", "disrespect*", "reputation", "5 12"] },
        { say: "how the other students were treated, or what the board chair had to do with it", any: ["62", "sixty two", "others", "detention", "dunmore", "board chair", "email", "pressure*"] },
      ],
    },
    {
      id: "i3", label: "What relief, if any, should follow now that she has left the school?", relief: true,
      ideas: [["relief", "remed*", "what can court", "still do", "do for her", "she's left", "has left", "put right", "grant*", "award*", "damages", "nominal", "moot*", "record", "injunct*", "policy", "graduat*", "what should", "expunge*", "declar*"]],
      provisions: { core: ["us-1983"], fine: ["pol-512", "us-14a", "us-1a"] },
      precedents: { lead: ["uzuegbunam"], fine: ["mahanoy", "barnette"] },
      passages: ["d4.1", "d4.3", "d5.1", "d5.2", "q5", "q6", "q9"],
      points: [
        { say: "why the case is still alive, or why it isn't", any: ["moot*", "nominal", "graduat*", "completed", "past", "still", "dollar", "scholarship", "follows her", "already been done"] },
        { say: "what to do about the policy", any: ["policy", "5 12", "off campus part", "overbroad", "every student", "other students"] },
      ],
    },
  ],
  contradictions: [
    { a: "d7.1", b: "d4.2", why: "The principal swore that he suspended her over the disruption. The notice he signed says disrespect and reputation." },
    { a: "d7.1", b: "q2", why: "He swore that the decision was his alone. He told you he had a detention in mind until the board chair called." },
    { a: "d7.2", b: "q3", why: "He swore the whole school was disrupted. He told you it was eight or nine classes out of forty-four." },
    { a: "d7.2", b: "q11", why: "He swore instruction was substantially disrupted. The chemistry teacher ran a lab." },
    { a: "d7.3", b: "q4", why: "He swore he feared a second walkout. He couldn't say who had told him about one." },
    { a: "d6.4", b: "q12", why: "The log puts the shoving next to the walkout. The teacher who saw it says it was about a parking space." },
    { a: "d7.4", b: "d3.2", why: "He swore her opinion had nothing to do with it. The board chair had written two days before that there had to be consequences for it." },
  ],
  remedies: [
    { id: "expunge", text: "Order the suspension removed from her record", goesWith: ["allow", "part"], why: "undoes the part that still follows her" },
    { id: "nominal", text: "Award nominal damages of one dollar", goesWith: ["allow", "part"], why: "marks a completed violation, as Uzuegbunam allows" },
    { id: "enjoin", text: "Forbid the district from enforcing Policy 5.12 against off-campus speech", goesWith: ["allow"], why: "goes with a finding that the policy itself is the trouble" },
    { id: "detention", text: "Leave the school free to record the walkout as an unexcused absence", goesWith: ["part", "allow"], why: "separates leaving class from what she wrote" },
    { id: "reopen", text: "Order the board to reopen the library", goesWith: [], why: "answers a question nobody asked the court. The case is about the suspension" },
    { id: "fire", text: "Order the principal's dismissal", goesWith: [], why: "is beyond anything a court can do in this case. He isn't even a defendant" },
    { id: "nothing", text: "Enter judgment for the school district", goesWith: ["dismiss"], why: "goes with a finding that the suspension was lawful" },
  ],
  values: [
    { name: "a young person's right to criticise people in power", any: ["speech", "speak", "express*", "critic*", "opinion", "dissent", "democra*", "voice", "freedom", "right", "rights", "unpopular"] },
    { name: "a school's need to be able to teach", any: ["teach*", "learn*", "order", "educat*", "classroom*", "disciplin*", "safe*", "run a school", "other students", "school"] },
  ],
  learning: {
    precedents: [
      { id: "mahanoy", say: "The closest case, and it's easy to forget how recent it is. The Court ruled for the student eight to one and refused to draw a bright line. That refusal is the whole of the district's argument." },
      { id: "tinker", say: "Three children and some black cloth. Every school speech case since has been an argument about the words material and substantial." },
      { id: "barnette", say: "Decided in 1943, in the middle of a war, about saluting the flag. If a school board couldn't demand patriotism then, it has a hard time demanding respect now." },
      { id: "uzuegbunam", say: "The reason a student who has graduated can still have her case decided. It says that one dollar is enough to keep a courtroom open." },
    ],
    readings: {
      allow: "She was at home, she was criticising elected officials, and the notice says she was punished for disrespect. On that view the disruption is an explanation found afterwards, and a policy that forbids disrespect to the board can't survive for anyone's off-campus speech.",
      part: "The school could treat her like the other sixty-two and give her a detention for leaving class. It couldn't add a suspension for the post. This leaves the principal able to run a school day and doesn't decide more about the policy than the case needs.",
      dismiss: "She called a walkout for ten o'clock on a school day and got one. Mahanoy left schools some power over speech that lands on campus, and a principal doesn't have to wait for the second walkout. This reading has to find as a fact that disruption was the true reason, in the teeth of the notice.",
    },
    history: [
      "For its first 130 years or so the First Amendment did very little. It restrained Congress and nobody else, and students weren't in anyone's mind. In the 1920s the Supreme Court began to hold that free speech also binds the States, through the Fourteenth Amendment, and a public school is part of the State.",
      "Mary Beth Tinker was thirteen when she wore her armband. The case took more than three years to reach judgment, and by then she was sixteen. Later cases mostly went the other way, for lewd speeches, school newspapers and a banner about drugs, until a cheerleader won in 2021.",
      "Student walkouts have a history of their own. In 1951 sixteen-year-old Barbara Johns led her classmates out of a segregated high school in Farmville, Virginia. The lawsuit that followed became one of the five cases decided together as Brown v. Board of Education.",
    ],
    philosophy: [
      "Why protect speech that is rude, half informed and written in one go on a Saturday night? Mill's answer would be that the board might learn something. Thirty people were in the library that Thursday. The post was the only place where anyone had said so.",
      "Justice Brandeis gave a more American answer in 1927. He thought people govern themselves better if they're used to arguing, and that silence forced by law is a poor substitute for being persuaded. Schools are where that habit starts or doesn't. The Court said something close to it in Mahanoy, when it described public schools as nurseries of democracy.",
      "The other side has thinkers too. Émile Durkheim believed that a school's discipline is how children first meet the idea of a rule that binds everyone, and that a class which can be emptied by a post isn't teaching much. Justice Black, dissenting in Tinker, worried that the decision would hand schools over to their pupils. He was eighty-two, and had been on the Court for more than thirty years.",
      "There is an old idea that a teacher stands in the place of a parent. It explains a lot of the law on schools, and it's just what goes missing when the student is in her own bedroom and her parents are downstairs. That's less a point about speech than about who is in charge of whom, and when.",
      "It also shows where a court ought to stop. A judge can say that five days for disrespect was unlawful. A judge can't say that closing the library was unwise, however tempting it is. Voters in Ridgeback County get to do that, and some of them read about it in a post.",
    ],
    consequences: [
      "If J.M. wins, the district rewrites Policy 5.12, and principals go back to using the attendance rule for attendance. Some of them will also think twice before acting on a post that they should act on.",
      "If she loses, the line from Saturday night to Monday morning is open, and every student who criticises a decision will have to ask whether somebody might do something about it.",
      "She told you she hadn't posted since. Lawyers call it a chilling effect, which makes it sound like weather. It was a seventeen-year-old deleting a sentence because of a scholarship form.",
    ],
  },
  review: { status: "source-checked", checkedOn: "2027-01-01", checkedBy: "Claude", approvedBy: null },
};
