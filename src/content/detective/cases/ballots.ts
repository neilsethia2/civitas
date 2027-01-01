import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional town, people and election. */
export const BALLOTS = investigation({
  id: "ballots", title: "More Votes Than Voters", place: "Sennet Bay", theme: "Elections", minutes: 40, difficulty: "Steady",
  line: "Polling station 14 had 588 names on its list and 612 votes in its box.",
  intro: [
    "Sennet Bay elected a mayor on Sunday 10 May 2026. Jonas Arden won by 91 votes out of thirty-one thousand.",
    "That night somebody photographed a page on the election office's website. Station 14, electors 588, votes 612. By morning the page had been changed and there was a crowd outside the town hall.",
    "The losing candidate, Marta Quill, says that the votes were added. A judge will hear it on the 20th. You've seven days.",
  ],
  days: 7, span: ["2026-05-01", "2026-05-20"],
  people: [
    { name: "Jonas Arden", about: "Elected mayor by 91 votes." },
    { name: "Marta Quill", about: "Lost by 91 votes." },
    { name: "Erik Sand", about: "Head of the town's election office." },
    { name: "Station 14", about: "The gym at Cove Road School. Arden took 355 votes there and Quill 249, with 8 spoiled." },
  ],
  allegations: [
    alleged("a1", "Votes were added to the box at station 14", "Marta Quill", "0 0 .7 1", "d3.1 d4.1 d4.2 d5.1 d7.1 q1",
      "Contradicted. 96 voters were sent there from station 15, which had flooded, with a list of their own. 588 and 96 is 684. The ballot papers were counted out and counted back, and 612 were used."),
    alleged("a2", "The election office tried to hide the mistake", "Marta Quill", ".2 1 .6 0", "d2.1 d6.1 d6.2 d8.1 q3",
      "Partially supported. The office knew at 23:10 that the page was wrong and changed it at 23:52 without saying so. Mr Sand then told the press that nothing had been altered. It looks more like embarrassment than a plot, and it's still not true."),
  ],
  papers: [
    paper("d1", "Photograph of a web page", "Posted by a member of the public", "10 May 2026, 22:41", "Online", "fu", [
      "Results as they come in. Station 14, Cove Road School gym. Electors: 588. Votes in box: 612. Turnout: 104.1%.",
    ], "screen"),
    paper("d2", "Results page, station 14", "Sennet Bay Election Office", "As it stood on 11 May 2026", "From the office's website", "fo", [
      "Station 14, Cove Road School gym. Electors: 684. Votes in box: 612. Turnout: 89.5%. Last updated 10 May 23:52.",
    ], "screen"),
    paper("d3", "Notice: polling station 15", "Sennet Bay Election Office", "9 May 2026, 18:30", "Found taped to the door of the library", "fo", [
      "Because of water in the building, station 15 (Library) will not open. Its 96 voters should go to station 14, Cove Road School gym. Staff will have your list.",
    ]),
    paper("d4", "Ballot paper account, station 14", "Signed by the presiding officer and two observers", "10 May 2026, 21:20", "You asked for it", "fo", [
      "Papers received: 750. Used: 612. Spoiled and replaced: 3. Unused and returned: 135.",
      "Observers present at sealing of box: T. Moss (for Arden), I. Bell (for Quill). Signed by both.",
    ], "typed"),
    paper("d5", "Marked lists, station 14", "Presiding officer", "10 May 2026", "You were allowed to count the ticks", "fo", [
      "Main list: 588 names, 531 ticked. Supplementary list (from station 15): 96 names, 81 ticked.",
    ], "typed"),
    paper("d6", "Messages between staff", "Election Office group chat", "10 May 2026", "Passed to you by somebody in the office", "fo", [
      "23:10, Pia: 14 is showing 104%, nobody's added the library people. 23:14, Erik: oh for god's sake. Fix it.",
      "23:53, Pia: done. Should we put a note? 23:58, Erik: no, leave it, it'll only make a fuss.",
    ], "screen"),
    paper("d7", "Statement of Ines Bell", "Observer for Marta Quill at station 14", "13 May 2026", "Given to the court", "fu", [
      "I was there from 7 in the morning until the box was sealed. I saw nothing wrong. I told Marta so on the night.",
      "People from the library came in with wet shoes. They had their own list.",
    ]),
    paper("d8", "Press conference", "Erik Sand", "11 May 2026, 09:00", "Transcript", "fo", [
      "The result is correct. Nothing has been altered on our website.",
      "Turnout at station 14 was 89.5 per cent.",
    ]),
    paper("d9", "Petition to the court", "Marta Quill", "12 May 2026", "Public record", "ru", [
      "At station 14 more votes were counted than there were voters. At least 24 votes were therefore false, and the true number may be far higher.",
      "The Election Office altered the evidence in the middle of the night.",
    ]),
    paper("d10", "\"104 per cent\"", "Bay Radio, morning bulletin", "11 May 2026, 07:00", "Recording", "ru", [
      "Dead people voting? That's what listeners are asking this morning, after figures showed more votes than voters at a school in the Cove.",
    ]),
  ],
  later: split("d4 d5"),
  contacts: [
    { id: "office", name: "Election Office records", who: "Will show sealed records to anyone with a reason. Two days.", days: 2 },
    { id: "sand", name: "Erik Sand", who: "Head of the election office. Hasn't slept.", days: 1 },
    { id: "pia", name: "Pia Holm", who: "Looks after the website.", days: 1 },
    { id: "quill", name: "Marta Quill", who: "Lost by 91 votes.", days: 1 },
    { id: "school", name: "Caretaker, Cove Road School", who: "Mr Abel. Opened up and locked up.", days: 1 },
  ],
  leads: [
    lead("q1", "office", "The ballot paper account for station 14", "ballot*|account|paper*|used|counted|issued|how many|box", "Copy enclosed. The seals were checked in front of you.", { paper: "d4" }),
    lead("q2", "office", "The lists of who voted", "list*|who voted|marked|names|tick*|register|voters|roll", "You may count. You may not copy names.", { paper: "d5", only: "auditor", otherwise: "Marked lists can be seen by candidates, the court and the auditor. Not by the press. Sorry." }),
    lead("q3", "sand", "Why he said that nothing had been altered", "alter*|chang*|said|why|nothing|website|page|edit*", "Because nothing had been, in the count. I was thinking about the count. I was asked about the website and I answered about the count. I'd been up for twenty-six hours.", { only: "reporter", otherwise: "I'd like the town's lawyer to sit in on that." }),
    lead("q4", "pia", "What she changed and when", "chang*|when|page|website|what|edit*|figure|number*", "One number. 588 to 684. The votes were always 612, I never touched those. There's a log if you want it. I wanted to put a note on.", {}),
    lead("q5", "quill", "What her observer told her", "observer|bell|ines|told|saw|station|say", "Ines says that it was all fine. Ines is twenty-two and it was a fourteen-hour day. She might have missed something.", {}),
    lead("q6", "quill", "What evidence she has of false votes", "evidence|false|proof|how do you know|sure|votes|added|why", "612 is more than 588. How much more do you need? If they'd put a note on the page I'd probably have gone to bed.", {}),
    lead("q7", "school", "Who came to the gym that day", "who|came|day|people|library|gym|busy|saw|happen*", "Usual lot, and then the library lot from about ten. I had to put towels down. The box went off in the van at half nine with the two young ones following it.", {}),
  ],
  moments: [
    on("2026-05-09", "d3.1", "The library floods and its voters are sent to the school."),
    on("2026-05-10", "d1.1 d4.1 d4.2 d5.1 d6.1 d6.2 q7", "Polling day. The page goes up wrong and is changed just before midnight."),
    on("2026-05-11", "d8.1 d8.2 d10.1", "Mr Sand says that nothing was altered."),
    on("2026-05-12", "d9.1 d9.2", "Marta Quill goes to court."),
  ],
  claims: [
    claim("d1.1", "wrong", "The photograph is honest and the page was wrong. It left out 96 voters."),
    claim("d3.1", "established", "Put up the evening before, when nobody knew that it would matter."),
    claim("d4.1", "established", "750 papers went in, and 612, 3 and 135 came back. It adds up."),
    claim("d4.2", "established", "Her own observer signed it."),
    claim("d5.1", "established", "531 and 81 is 612. Every vote has a tick next to a name."),
    claim("d6.2", "established", "They decided not to put up a note. It's there in their own words."),
    claim("d7.1", "established", "An eyewitness whose side lost by it. It's hard to do better than that."),
    claim("d8.1", "wrong", "The website had been altered nine hours earlier, on his instruction."),
    claim("d9.1", "wrong", "It follows from the wrong number of voters."),
    claim("d10.1", "claimed", "Nobody had said anything about dead people. The radio asked a question and people heard an answer."),
  ],
  clashes: [
    pair("d8.1", "d6.1 d6.2 q4 d2.1", "He said that nothing had been altered. He'd told Pia to alter it, and the page has the time on it."),
    pair("d1.1 d9.1", "d3.1 d2.1 d5.1", "588 was the school's own list. The library's 96 were voting there as well."),
    pair("d9.1", "d4.1 d4.2 d7.1", "She says that at least 24 votes were false. Every paper is accounted for, and her observer signed for it."),
  ],
  backs: [
    pair("d3.1", "d7.2 q7", "The notice says that the library's voters were coming. The observer and the caretaker saw them arrive, and both noticed the wet shoes."),
    pair("d4.1", "d5.1", "612 papers used and 612 names ticked. The two were written down by different hands."),
    pair("d6.1", "d2.1 q4", "The staff chat and the time on the page agree to the minute."),
  ],
  traps: [
    trap("backs", "d10.1", "d9.1 d1.1", "The radio had seen the same photograph as everybody else."),
    trap("backs", "d6.2 d8.1", "d9.1", "They did cover up the mistake on the page. That doesn't show that there was anything wrong in the box."),
  ],
  herrings: [{ paper: "d1", why: "Over a hundred per cent looks like proof by arithmetic. It's only proof that one of two numbers is wrong, and everybody picked the same one." }],
  others: [
    point("Voters from another station were sent there.", "library|station 15|another station|flood*|sent there|96|moved|diverted"),
    point("The office kept quiet because it was embarrassed.", "embarrass*|tired|fuss|panic*|mistake|ashamed|awkward|slept|sleep"),
  ],
  gaps: [
    point("Whether other stations had the same kind of error on the page.", "other stations|elsewhere|same error|other pages|other mistake*"),
    point("Who had access to the website that night, and the log of changes.", "log|access|who changed|website|history|record of changes"),
    point("Whether anyone from the library was turned away.", "turned away|library voters|didn't know|couldn't vote|missed|notice reached|told in time"),
  ],
  nudges: [
    "There are two numbers in 104 per cent. Everyone's looking at the top one.",
    "Every ballot paper gets counted out in the morning and counted back at night. It's the dullest form in the building. Ask for it.",
    "So the votes were real. Fine. Why did he stand up and say that nothing had been changed?",
  ],
  walk: [
    { head: "An impossible number", body: "When a figure can't be true, something has gone wrong, and it's most often the boring thing. 612 was right. 588 was the wrong list to divide it by." },
    { head: "Who would know?", body: "Ines Bell worked for the side that lost. She was there for fourteen hours and signed the seal. Marta Quill had a statement from her own witness that answered her own petition, and she explained it away." },
    { head: "Covering up something small", body: "The office fixed an honest mistake and then hid that it had fixed it. If Pia had been allowed to add one line there would have been no crowd. Report that as plainly as you report that the vote was sound." },
    { head: "Two allegations, two answers", body: "It's hard to write that an election was honest and that the man who ran it said something untrue about it. Both of them are in the folder." },
  ],
  after: "A careful report would say that the count at station 14 is right and show the sum, 588 and 96 and 612. It would also say that the election office changed its page and then denied it, and that Mr Sand owes the town an apology for that.",
});
