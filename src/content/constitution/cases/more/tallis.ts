import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and places. The law and the judgments cited are real. */
export const TALLIS = shortCase({
  id: "tallis", jurisdiction: "us", court: "United States District Court for the District of Franklin",
  title: "United States v. Dorsey Tallis", short: "The cameras on Route 9", number: "No. 2:26-cr-00114", heard: "September 2026",
  area: "Searches, privacy, police cameras", minutes: 30, difficulty: "Hard",
  question: "Police typed a man's number plate into a camera network and got ninety-three days of his life back. Should they have asked a judge first?",
  intro: [
    "Four pharmacies were burgled in the city of Corliss between March and June 2026. Somebody thought they'd seen a grey van. A detective found a grey van registered to Dorsey Tallis, a flooring contractor, and typed his plate into a system that reads every number plate that passes its cameras.",
    "It gave her 1,167 sightings over ninety-three days. Two of them were within a mile of a burglary on the night it happened. That got her a warrant for the van, and in the van she found the pills.",
    "Nobody asked a judge about the cameras. Tallis says that everything that followed has to go.",
  ],
  names: { petitioner: "the defendant", respondent: "the United States", petitionerCounsel: "Ms. Renata Osei, federal defender", respondentCounsel: "Mr. Calvin Dreyer, Assistant U.S. Attorney" },
  calls: { petitioner: "Defense counsel", respondent: "Counsel for the government", allow: "Motion granted", part: "Motion granted in part", dismiss: "Motion denied", judgment: "MEMORANDUM OPINION AND ORDER" },
  parties: [
    { name: "Dorsey Tallis", about: "44, lays floors for a living. Charged with four burglaries of pharmacies. He has asked the court to keep the evidence out." },
    { name: "United States", about: "Prosecuting, because the stolen drugs were controlled substances." },
    { name: "Corliss Police Department", about: "Rents 214 plate-reading cameras from a company called Sentryline." },
  ],
  chronology: [
    { when: "March 11 to June 9, 2026", what: "Four pharmacies are burgled at night." },
    { when: "June 12", what: "Detective Amaya searches Tallis's plate for the last ninety-three days." },
    { when: "June 15", what: "A magistrate judge signs a warrant to search the van." },
    { when: "June 16", what: "Officers find 2,300 oxycodone tablets behind a panel." },
    { when: "June 29", what: "The Supreme Court decides Chatrie." },
    { when: "August 3", what: "Tallis moves to suppress the camera records and the pills." },
  ],
  documents: [
    doc("d1", "Affidavit for the van warrant", "Detective Lucia Amaya", "June 15, 2026", [
      "On June 9 a witness near Hale's Pharmacy reported a gray work van leaving at speed at about 2:20 a.m. She did not see a plate.",
      "A search of vehicle records returned 61 gray work vans registered in Corliss. Your affiant selected the van registered to Dorsey TALLIS because TALLIS has a 2011 conviction for theft.",
      "A search of the Sentryline system placed the TALLIS van within one mile of Hale's Pharmacy at 1:52 a.m. on June 9, and within one mile of Corner Drug at 2:31 a.m. on April 22.",
    ]),
    doc("d2", "Sentryline search report, page 1 of 39", "Corliss Police Department", "June 12, 2026, 9:14 a.m.", [
      "PLATE FR 7KL 402. RANGE 03/11/2026 TO 06/12/2026. SIGHTINGS 1,167. CAMERAS 148 OF 214.",
      "REASON FOR SEARCH (REQUIRED): \"investigation\"",
      "FREQUENT LOCATIONS: 1. Delmar St and 4th (212). 2. St. Brendan's Church lot (26). 3. Corliss Recovery Center, Ames Ave (24). 4. 1180 Pruett Ct (31, all after 9 p.m.).",
    ], { look: "typed", note: "Government Exhibit 3" }),
    doc("d3", "Corliss Police General Order 41, plate readers", "Office of the Chief", "Revised January 2025", [
      "Plate data is kept for 365 days and then deleted.",
      "An officer may search plate data for a legitimate law enforcement purpose. A search covering more than thirty days requires the written approval of a lieutenant.",
      "Plate readers record vehicles on public streets, where no one has an expectation of privacy.",
    ]),
    doc("d4", "Declaration of Dorsey Tallis", "Defendant", "August 1, 2026", [
      "I have driven that van every day for six years. It is how I get to work, church and everywhere else.",
      "I go to a meeting at the Corliss Recovery Center on Tuesdays and Fridays. Nobody at my work knew that. They know now, because it was read out at my detention hearing.",
    ]),
    doc("d5", "Sentryline brochure for police departments", "Sentryline Inc.", "2025", [
      "See where a vehicle has been, not just where it is. Our customers search backward in time in under ten seconds.",
      "Pattern of Life view turns scattered sightings into a picture of a person's routine.",
    ], { note: "Defense Exhibit B" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "They got his whole life, not two nights", "His church. His recovery meetings. A friend's house after nine at night. Carpenter said people expect privacy in the whole of their movements, and {court}, thirty-nine pages is the whole of it.", "whole|church|recovery|pattern|39 pages|thirty nine pages|1,167|93 days|ninety three|routine|movements|intimate|private life", "The records showed far more than two nights. Any ruling for the government had to deal with the church, the meetings and the house on Pruett Court."),
      arg("p2", "He had no choice in it", "You can leave a phone at home. You can't drive to work without a plate, because the law makes you put one on. He didn't hand this to anyone.", "choice|volunt*|have to|must display|required|hand*|third part*|leave at home|no way to avoid|avoid", "He never chose to share anything with Sentryline. That's the answer to Smith v. Maryland, and it needed meeting."),
      arg("p3", "It took her ten seconds", "She could have gone to a judge that morning. She went to one three days later for the van. Nothing was on fire.", "ten seconds|judge|warrant|magistrate|urgent|emergency|time to|three days|easy|could have asked", "There was no emergency and a judge was easy to reach. A ruling for the government had to say why that doesn't matter."),
    ],
    respondent: [
      arg("r1", "These are public streets", "Anyone on Route 9 could have seen that van. An officer could have stood there with a notebook. The Constitution doesn't make the police close their eyes because the eyes are now cameras.", "public street*|public road*|anyone could|notebook|officer could|visible|in public|seen by|plain view|passer", "Each sighting was on a public road where anyone could look. A ruling for the defendant had to say why adding them up changes things."),
      arg("r2", "This isn't Carpenter", "A phone goes into your bedroom. A van stays in the street. These cameras see it at a hundred and forty-eight corners and nowhere in between. {court}, twelve dots a day isn't a life.", "phone|gaps|dots|between|corners|fixed|148|less detailed|not continuous|patchy|bedroom|twelve|indoors", "Plate readers see less than a phone does. The difference from Carpenter and Chatrie needed an answer."),
      arg("r3", "She followed the rules as they stood", "In June no court that binds this one had said a word about plate readers. She followed her department's order and then went to a judge. Throwing out the pills teaches her nothing.", "good faith|followed|rules|order 41|policy|settled|teach*|deter*|lieutenant|thirty days|approval|no court had", "The government says the officer acted in good faith. Whether that's true, and whether it saves the evidence, had to be dealt with."),
    ],
  },
  provisions: split("us-2a us-14a pol-41 us-1a"),
  own: [{ id: "pol-41", name: "General Order 41", says: "Officers may search plate data for a legitimate purpose. A search of more than thirty days needs a lieutenant's written approval.", reality: "fictional" }],
  precedents: split("carpenter chatrie jones smith-md tinker"),
  form: "live", examination: "This is a hearing on a motion to suppress. Two witnesses are here, and a judge may ask them questions directly. You have five.",
  people: [{ id: "amaya", name: "Detective Lucia Amaya", who: "Ran the search and swore the affidavit." }, { id: "voss", name: "Mr. Peter Voss", who: "Engineer at Sentryline. Called by the defense." }],
  questions: [
    ask("q1", "amaya", "The search", "Why did you search ninety-three days and not just the four nights?", "The system asks for a start and an end. I put in the first burglary and that day's date. I didn't think about it, to be honest. It's the same amount of typing.", "93|ninety three|four nights|only nights|whole period|range|so long ; why|not|just|only|reason"),
    ask("q2", "amaya", "The rules", "Did a lieutenant approve the search in writing?", "No, {court}. I found out about the thirty-day rule when the defense filed their motion. I'd never been shown the order.", "lieutenant|approv*|permission|order 41|thirty day*|rule*|policy"),
    ask("q3", "amaya", "The suspect", "What did you have on Mr. Tallis before you typed in his plate?", "A gray van and a theft conviction from 2011. There were sixty-one gray vans. I was going to work down the list, and his was the third I tried.", "before|suspect*|what did you have|evidence|reason to|probable cause|why him|61|sixty one|list"),
    ask("q4", "amaya", "The warrant", "Would you have asked for the van warrant without the camera results?", "No. I wouldn't have had enough.", "without|van warrant|enough|still have|otherwise"),
    ask("q5", "voss", "The system", "How much of a person's day can it see?", "It depends where they live. In Corliss a car that's driven daily gets picked up about a dozen times. You won't see every turn. You'll see where it sleeps, where it works and anywhere it goes twice.", "how much|see|cover*|day|detail|gaps|complete|accura*"),
    ask("q6", "voss", "The system", "Can the system be limited to particular nights?", "Yes. You can search by date, by hour and by camera. A search for four nights within a mile of four addresses would have returned eleven sightings of that van.", "limit*|narrow*|four nights|particular|only|smaller|restrict*"),
    ask("q7", "voss", "The system", "What is the Pattern of Life view for?", "Marketing came up with the name. It lists the places a car goes most, and when. Detectives like it.", "pattern|brochure|marketing|routine|view"),
    ask("q8", "amaya", "The results", "What did you do with the other places on the list?", "I drove by Pruett Court one evening. I put the recovery center in my notes, because pills were stolen and it seemed relevant.", "other places|church|recovery|pruett|rest of|what did you do"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Osei, if she'd searched only the four nights, would you be here?", "I'd be here with a worse case, {court}. Chatrie says that even a couple of hours counts for a phone. But I accept that eleven sightings near four crime scenes is a long way from thirty-nine pages, and if the court wants to draw a line, that's an honest place to draw it.", "four nights|only|narrow*|smaller|limited|less"),
      say("h2", "Why should a guilty man go free because a detective typed the wrong dates?", "Because otherwise nobody ever types the right ones. The rule isn't for him, {court}. It's for the sixty other people with gray vans who were next on her list.", "guilty|free|exclu*|throw out|suppress*|why should|pills"),
    ],
    respondent: [
      say("h3", "Mr. Dreyer, where do you say this stops? Could they do a year?", "They keep a year, so they could. I'd say that at some point it starts to look like Carpenter, {court}, and I'd say that ninety-three days on fixed cameras isn't that point. I won't pretend I can tell you which day it is.", "stop*|year|limit|how far|where|line"),
      say("h4", "She broke her own department's order. How is that good faith?", "An internal order isn't the Fourth Amendment. She didn't know about it, and that's a training problem. What matters is that no court had told her she needed a warrant, and then she went and got one for the van.", "good faith|order|lieutenant|department|policy|broke|own rules"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Osei, every one of those pictures was taken on a public street. What did he expect to keep private?", "whole|together|added|adding|pattern|all of it|everywhere|aggregate*|total|recovery|church|nobody follows|no one follows|93|routine", "So it's the adding up. One sighting is nothing and a thousand is a diary. I see the point, though I'll have to find a number.", "I know that he was upset. I asked what was private about a van on Route 9.", "I think the answer was the whole and not the parts. I'd have liked to hear you say it."),
      grill("Carpenter was about phones. Why isn't that the end of it?", "phone|location|movement*|no choice|must|plate|required|chatrie|where he went|backward|back in time|same", "Yes, both look backward and neither gives him a say. That's a fair comparison.", "You're telling me this is bad. Tell me why it's the same kind of bad.", "I'll read Carpenter again on my own."),
      grill("Suppose I agree with you about the search. The detective then got a warrant for the van. Why isn't that good enough?", "without|came from|came out of|because of|fruit*|based on|only reason|no van warrant|wouldn't have|would not have|enough|affidavit|depend*", "So the second warrant stands on the first search, and if one falls they both do. She more or less said so.", "The magistrate signed it. What's wrong with the signature?", "The affidavit rests on the cameras. You might have mentioned that."),
    ],
    respondent: [
      grill("Mr. Dreyer, thirty-nine pages. What did the church have to do with the pharmacies?", "nothing|not relevant|accept|concede|irrelevant|more than|too much|by product|comes with|system|range", "Nothing. I thought not. So the question is what follows from taking more than she needed.", "I asked about the church, counsel.", "I'll take it that it had nothing to do with them."),
      grill("The Supreme Court decided Chatrie three weeks after this search. Why doesn't that finish you?", "phone|google|different|public street|fixed|corners|gaps|good faith|after|at the time|june|left open|exclu*|did not decide", "So you say that phones are different, and if they aren't, that she couldn't have known. Those are two answers, and I'll need to deal with both.", "It's the newest case we have. You can't just tell me that you were unlucky with the date.", "I don't think you've found a way around it."),
      grill("If I let this in, what does the next detective learn?", "warrant|order|training|thirty|approval|narrow*|limit*|accept|policy|legislat*|rules|be careful", "That there's an order and somebody ought to read it. It isn't much, but it's something.", "That tells me about this case. I'm asking about the next one.", "I think the next detective learns that ninety-three is fine. That troubles me."),
    ],
  },
  issues: [
    issue("i1", "Was looking up ninety-three days of plate records a search under the Fourth Amendment?", "search|privacy|private|expect*|warrant needed|need a warrant|fourth amendment|camera*|plate*|movement*|track*|public street*",
      { core: "us-2a", fine: "pol-41 us-14a", lead: "carpenter chatrie", also: "jones smith-md" }, "d2.1 d2.2 d2.3 d3.1 d3.3 d4.1 d4.2 d5.1 d5.2 q1 q5 q6 q7 q8",
      ["how much the records showed about him :: church|recovery|pruett|routine|whole|pattern|private life|everywhere|39|1,167|where he goes", "that each sighting was in public :: public|anyone|street*|road*|visible|open", "how this compares with a phone :: phone|google|cell|gaps|dots|corners|continuous|carpenter|chatrie"]),
    issue("i2", "If it was, does the evidence have to be kept out?", "kept out|keep out|exclu*|suppress*|thrown out|throw out|evidence|pills|good faith|van warrant|come in|admit*|remedy|what follows",
      { core: "us-2a", fine: "pol-41", lead: "", also: "chatrie carpenter" }, "d1.2 d1.3 d3.2 q2 q3 q4",
      ["whether the detective acted in good faith :: good faith|honest*|did not know|didn't know|no court|rules|order|lieutenant|careless|training", "that the van warrant rested on the camera search :: without|rest*|based on|came from|depend*|enough|van warrant|led to|affidavit"], { relief: true }),
  ],
  contradictions: [
    clash("d3.2", "q2", "The department's order says a search of more than thirty days needs a lieutenant's approval. Nobody gave one."),
    clash("d3.3", "d5.2", "The department says plate readers only see what's public. The company sells them as a picture of a person's routine."),
    clash("d1.2", "q3", "The affidavit says she selected Tallis because of his conviction. She told you he was the third name on a list of sixty-one."),
    clash("q1", "q6", "She searched the whole period because it was the same amount of typing. The system could have given her the four nights alone."),
  ],
  remedies: [
    order("suppress-all", "Suppress the plate records and the pills", "allow", "follows if the search was unlawful and everything else came from it"),
    order("suppress-rest", "Suppress the records except for sightings near the burglaries on those four nights, and let the pills in", "part", "draws the line at the nights that mattered"),
    order("later", "Let this evidence in, but rule that from now on a search of this length needs a warrant", "part dismiss", "tells the police where they stand without undoing what was done in good faith"),
    order("deny", "Deny the motion", "dismiss", "goes with finding that there was no search, or that the evidence should come in anyway"),
    order("switch-off", "Order the city to take down its cameras", "", "goes far beyond a motion in one man's criminal case"),
    order("acquit", "Find the defendant not guilty", "", "is a matter for the trial, which hasn't happened yet"),
  ],
  values: [
    { name: "the freedom to go about your life without being recorded", any: "privacy|private|watched|free|freedom|follow*|left alone|recorded|liberty|track*|diary|file on|everywhere they|where they've been|snoop*|spied".split("|") },
    { name: "the need to catch people who break the law", any: "crime|burglar*|police|catch|safe*|victim*|pharmac*|evidence|guilty|solve|detective".split("|") },
  ],
  learning: {
    precedents: [
      { id: "carpenter", say: "The turning point. Before it, whatever a company knew about you the police could simply ask for. The Court was careful to say that it wasn't ruling on security cameras, which is why your case is hard." },
      { id: "chatrie", say: "Decided in the same summer as the arrest. It took away the argument that a short search doesn't count, at least for phones, and it left the good faith question for another day." },
      { id: "smith-md", say: "The old rule in its purest form. It made sense when the only thing a company knew was the number you dialled." },
    ],
    readings: {
      allow: "Ninety-three days of sightings told the police about his faith, his recovery and his friends. That's the whole of his movements in the sense Carpenter meant, and the public street doesn't cure it. The van warrant rested on the search, so the pills go too, because a detective who ignores her own department's rule can't claim good faith.",
      part: "The eleven sightings near the crime scenes are the sort of thing any officer might have noticed. The other eleven hundred aren't. On this view the court keeps what the police could fairly have asked for, throws out the rest, and lets the van search stand on what remains.",
      dismiss: "Plates are made to be read, and the cameras see corners and not lives. Even if that's wrong, in June 2026 no binding court had said so, the detective went to a judge before she opened the van, and losing the evidence would punish the public for a question nobody had answered yet.",
    },
    history: [
      "The Fourth Amendment came out of a hatred of general warrants, which let the King's officers search anyone they liked. For most of its life it protected things you could touch: a house, a letter, a locked drawer.",
      "In 1967 the Supreme Court changed the question. In Katz, a case about a listening device on a public phone box, it said that the amendment protects people and not places. Every case in this file is an argument about what that sentence means once a machine can remember everything.",
    ],
    philosophy: [
      "Jeremy Bentham designed a prison where one guard could watch every cell and no prisoner could tell if he was being watched. The point was that the watching hardly had to happen. Tallis still goes to his meetings, but he says he parks three streets away now.",
      "The other side has a serious case too. A camera that reads every plate treats a judge's car and a burglar's the same way. An officer working from a hunch doesn't. She tried Tallis third because he had a record, and some people would say that the machine was the fairer of the two.",
      "What a court can do here is narrow. It can't decide whether a city ought to have cameras. It can decide whether somebody should have to give a reason before looking back through them, which is about all that a warrant is.",
    ],
    consequences: [
      "If the motion is granted, Corliss will need a warrant to look back more than a few days, and some burglaries will go unsolved that might have been solved.",
      "If it's denied, every daily driver in the city has a year-long diary that can be opened by typing the word investigation.",
    ],
  },
});
