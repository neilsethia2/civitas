import { split } from "../../constitution/write";
import { alleged, claim, investigation, lead, on, pair, paper, point, trap } from "../write";

/** Fictional city, people and figures. */
export const BURGLARY = investigation({
  id: "burglary", title: "Forty Per Cent Safer", place: "Westmark", theme: "Cause and effect", minutes: 45, difficulty: "Hard",
  line: "The police put patrols on the streets and burglary fell by 41 per cent. So the patrols worked. Didn't they?",
  intro: [
    "On 12 January 2026 Westmark police started Operation Lantern. Forty officers walk the streets of one district, Old Mills, every night.",
    "On 6 July the police commissioner, Dana Whitlock, announced that burglary in Old Mills had fallen by 41 per cent in six months compared with the year before, \"because of Lantern\". She'd like 3.2 million a year to do it everywhere.",
    "The council votes in two weeks. Somebody ought to check. You've eight days.",
  ],
  days: 8, span: ["2025-01-01", "2026-07-20"],
  people: [
    { name: "Dana Whitlock", about: "Elected police commissioner of Westmark." },
    { name: "Supt. Roy Akande", about: "Runs Operation Lantern." },
    { name: "Dr Lena Hirsch", about: "Criminologist at the university." },
    { name: "Mill Street Traders", about: "Shopkeepers in Old Mills. They like the patrols." },
  ],
  allegations: [
    alleged("a1", "Burglary in Old Mills fell by 41 per cent", "Commissioner Whitlock", "0 1 .5 .5", "d2.1 d3.1 d3.2 d6.1 q3",
      "Partially supported. Burglary did fall. But from February a break-in to a shed or garage was no longer counted as a burglary, and insurers, who hadn't changed anything, saw a fall of about 19 per cent."),
    alleged("a2", "Operation Lantern caused the fall", "Commissioner Whitlock", "0 .5 1 .2", "d4.1 d4.2 d5.1 d2.2 d7.1 q4",
      "Insufficient evidence. The fall began in November and the patrols began in January. Two men who'd done dozens of burglaries were locked up in December. Places with no patrols saw a fall as well. The patrols may have helped. These figures can't tell you."),
  ],
  papers: [
    paper("d1", "Speech at the launch of the Safer Westmark plan", "Commissioner Dana Whitlock", "6 July 2026", "Press office", "ro", [
      "Burglary in Old Mills is down 41 per cent because of Lantern. Boots on the ground. It's that simple.",
      "For 3.2 million a year every district can have what Old Mills has.",
    ]),
    paper("d2", "Recorded burglary by month, Old Mills", "Westmark Police, Performance Unit", "3 July 2026", "Annex to the plan", "fo", [
      "January to June 2025: 412. January to June 2026: 243.",
      "By month from September 2025: 71, 70, 52, 41, 43, 39, 40, 41, 41, 39.",
    ], "typed"),
    paper("d3", "Notice to all stations: counting rules", "National Crime Registrar", "1 February 2026", "From the registrar's website", "fo", [
      "From today, entry to a shed, garage or outbuilding not connected to a dwelling is to be recorded as theft and not as burglary.",
      "Forces should not compare figures before and after this date without adjustment.",
    ]),
    paper("d4", "Recorded burglary, other districts", "Westmark Police, Performance Unit", "3 July 2026", "You asked for it", "fo", [
      "January to June 2025 to January to June 2026. Harbour: 388 to 307. Northgate: 290 to 241. Fairfield: 305 to 250.",
      "None of these districts has Lantern patrols.",
    ], "typed"),
    paper("d5", "Court report", "Westmark Courier", "19 December 2025", "Newspaper archive", "ru", [
      "Brothers Dean and Carl Rudd were jailed for six years yesterday. They asked for 86 burglaries in and around Old Mills to be taken into consideration.",
      "They had been in custody since 7 November.",
    ], "press"),
    paper("d6", "Claims summary", "Westmark Mutual Insurance", "10 July 2026", "You asked for it", "fu", [
      "Household burglary claims, Old Mills postcodes. January to June 2025: 236. January to June 2026: 191. Our definition has not changed in this period.",
    ], "typed"),
    paper("d7", "Operation Lantern: six month review", "Supt. Roy Akande", "26 June 2026", "Annex to the plan", "fo", [
      "Patrols started 12 January 2026. 40 officers a night. 11 arrests for burglary.",
      "Foot patrols were not possible on 31 nights because of snow, football or sickness.",
      "Residents report feeling safer: 78 per cent of 120 asked at the community evening.",
    ]),
    paper("d8", "Letter from the Mill Street Traders", "Forty-one signatures", "1 July 2026", "Annex to the plan", "fu", [
      "Since the officers came we've not had one break-in on the street. Before that it was every other week. Please don't take them away.",
    ]),
    paper("d9", "\"The numbers behind Lantern\"", "Dr Lena Hirsch, on her own website", "9 July 2026", "Online", "ru", [
      "Everything in the annex is accurate, and none of it shows what the commissioner says that it shows.",
      "Burglary has been falling in most cities for years. A district with a bad year will usually have a better one next, whatever you do.",
    ], "screen"),
  ],
  later: split("d4 d6"),
  contacts: [
    { id: "unit", name: "Police Performance Unit", who: "They hold the figures. Two days for a request.", days: 2 },
    { id: "insurer", name: "Westmark Mutual", who: "Insures about half of the homes in Old Mills.", days: 1 },
    { id: "akande", name: "Supt. Roy Akande", who: "Runs the patrols.", days: 1 },
    { id: "hirsch", name: "Dr Lena Hirsch", who: "Criminologist.", days: 1 },
    { id: "trader", name: "Sal Moretti", who: "Has the hardware shop on Mill Street. Wrote the letter.", days: 1 },
  ],
  leads: [
    lead("q1", "unit", "Figures for the other districts", "other|district*|harbour|northgate|fairfield|elsewhere|rest of|compar*", "Table enclosed. Nobody had asked for it.", { paper: "d4" }),
    lead("q2", "insurer", "How many burglary claims they've had", "claim*|burglar*|how many|figures|number*|fall*|data", "I can give you totals. You can't have names.", { paper: "d6" }),
    lead("q3", "unit", "How many sheds and garages were moved out of the figures", "shed*|garage*|rule*|count*|moved|definition|recorded|adjust*|theft", "57 offences in Old Mills from February to June would have been burglaries under the old rule. We did tell the commissioner's office.", { only: "auditor", otherwise: "We can't comment on figures that haven't been published." }),
    lead("q4", "akande", "Whether the fall started before the patrols", "before|start*|november|december|already|earlier|rudd|brothers|trend|fall", "It had started to come down when we put the Rudds away, yes. I'd love to tell you that it was all us. It was us that put them away, mind you. Just not with Lantern.", {}),
    lead("q5", "akande", "What happens on the nights with no patrol", "night*|no patrol|31|without|snow|football|missed|difference", "Funny you should ask. I had a lad look at that. No difference that he could see, but it's 31 nights, so you wouldn't expect to.", { only: "reporter", otherwise: "That isn't in the review so I'd better not. Ask the unit." }),
    lead("q6", "hirsch", "How you'd find out if patrols work", "find out|how|test|work*|know|prove|trial|measure|experiment|compare", "You pick twenty areas, toss a coin for who gets patrols and wait a year. It's been done elsewhere, and patrols in small hot spots do tend to help a bit. I'm not against Lantern. I'm against being sure.", {}),
    lead("q7", "trader", "What's changed on the street", "chang*|street|break in*|before|since|patrol*|shop|feel", "I had the back door done twice in October. Nothing since. I sleep now. Was it the coppers or was it them two brothers going down? I don't care, love, I just want it to carry on.", {}),
  ],
  moments: [
    on("2025-11-07", "d5.2", "The Rudd brothers are locked up."),
    on("2025-12-18", "d5.1", "They're jailed for six years, and 86 burglaries are taken into account."),
    on("2026-01-12", "d7.1", "The patrols start."),
    on("2026-02-01", "d3.1 d3.2", "Sheds and garages stop counting as burglaries."),
    on("2026-07-06", "d1.1 d1.2", "The commissioner announces 41 per cent."),
  ],
  claims: [
    claim("d1.1", "claimed", "The figure is in the record. \"Because of\" is hers."),
    claim("d2.1", "established", "412 and 243 are what was recorded, and that is a fall of 41 per cent. It's a fact about the records."),
    claim("d2.2", "established", "The monthly line is the most useful thing in the annex. The drop comes in November and after that it's flat."),
    claim("d3.1", "established", "The rule changed on 1 February, in writing, for every police force."),
    claim("d4.1", "established", "Down by a fifth in Harbour and about a sixth in the other two, without a single patrol."),
    claim("d5.1", "established", "A report of what was said in open court. You could check it with the court in a day."),
    claim("d6.1", "established", "An independent count with a rule that didn't change. It fell 19 per cent."),
    claim("d7.3", "claimed", "120 people who came to a police evening. They aren't the district."),
    claim("d8.1", "claimed", "It's true for Mill Street as far as anyone knows. What caused it is a guess."),
    claim("d9.2", "claimed", "She's an expert and she's probably right, but she gives no figures for it here."),
  ],
  clashes: [
    pair("d1.1", "d2.2 q4 d5.2", "She says that the patrols did it. The fall is there in November, and the patrols began in the middle of January."),
    pair("d2.1", "d3.1 d3.2 q3", "The two halves of the comparison were counted by different rules, and the registrar says not to do that."),
    pair("d2.1", "d6.1", "The police count fell 41 per cent. The insurers' count, in the same streets, fell 19."),
    pair("d1.1", "d4.1 d4.2", "If it's because of Lantern, somebody has to explain why it fell in three districts that haven't got it."),
  ],
  backs: [
    pair("d2.2", "d5.2", "The line drops in the month when the Rudds are locked up."),
    pair("d3.1", "q3", "The new rule, and the 57 offences that it moved."),
    pair("d4.1", "d9.2", "Dr Hirsch says that burglary is falling in general. The other districts bear her out."),
  ],
  traps: [
    trap("backs", "d8.1 q7", "d1.1", "The traders are glad and they've reason to be. They can tell you that it stopped. They can't tell you why, and Mr Moretti says so."),
    trap("backs", "d7.3", "d1.1", "Feeling safer is worth having. It isn't evidence about burglaries."),
    trap("before", "d7.1", "d2.1", "One thing coming after another is where you begin to ask. It's not an answer, and here the fall came first."),
  ],
  herrings: [{ paper: "d8", why: "It's sincere and it's first hand, and it would have been just as true if the brothers had done it all." }],
  others: [
    point("Two very busy burglars were taken off the streets in November.", "rudd*|brothers|two men|jail*|locked up|custody|prison|two burglars"),
    point("Burglary was falling everywhere.", "everywhere|other districts|general|harbour|northgate|national|falling anyway|trend|without patrols"),
    point("Part of the fall is in the counting.", "count*|rule*|shed*|garage*|definition|recorded|recording"),
    point("A bad year is usually followed by a better one.", "bad year|regress*|unusual year|average|better one|high year"),
  ],
  gaps: [
    point("What the figures look like with the sheds put back.", "shed*|garage*|adjust*|same rule|old rule|like for like|recalculat*"),
    point("Whether burglaries differ on nights with patrols and nights without.", "nights|with and without|no patrol*|31|missed nights"),
    point("Whether burglars just went next door.", "moved|displac*|next door|neighbour*|elsewhere|other area*"),
    point("A proper trial.", "trial|experiment|random*|coin|control*|test"),
  ],
  nudges: [
    "Draw the monthly figures on the back of an envelope. Then put a mark where the patrols start.",
    "Somebody changed the rules in February. Did anybody tell the commissioner? Did she tell anybody else?",
    "What would you expect to see if the patrols did nothing at all? Now look and see if that's what you've got.",
  ],
  walk: [
    { head: "After isn't because", body: "The commissioner compared two halves of two years and found a drop. The drop is real. She then gave the credit to the thing that she'd paid for, which is the thing that most of us would do." },
    { head: "Changing the ruler", body: "If you measure a child with one ruler in January and another in July you'll learn something about rulers. The registrar had put it in writing. It was the least exciting paper in the annex and nobody read it out." },
    { head: "Somewhere else to look", body: "You can't run 2026 again without patrols. You can look at Harbour, Northgate and Fairfield, which is the next best thing. The performance unit had that table ready, and nobody had asked for it." },
    { head: "Not proven isn't disproven", body: "It would be just as careless to report that Lantern doesn't work. Patrols may well have kept the figures low once they'd dropped. There's a way to find out, and it costs a good deal less than 3.2 million." },
  ],
  after: "A careful report would say that burglary fell by something closer to a fifth than two fifths, that most of it happened before the patrols began, and that nobody can say from these figures what the patrols did. It would suggest a trial before the council votes the money.",
});
