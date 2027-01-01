import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and places. The law and the judgments cited are real. */
export const BRIGHT = shortCase({
  id: "bright", jurisdiction: "uk", court: "High Court of Justice, King's Bench Division, Divisional Court",
  title: "Bright and others v Director of Public Prosecutions", short: "Ninety-seven minutes on Quay Road", number: "AC-2024-LON-002215", heard: "February 2025",
  area: "Protest, criminal law", minutes: 30, difficulty: "Steady",
  question: "Six people sat in the road outside a water company for an hour and a half because of what it had put in the river. They've been convicted. Should they have been?",
  intro: [
    "Severn Reach Water let raw sewage into the River Leam on 212 days in 2023. On 3 June 2024 six people from the town of Leamouth sat down across Quay Road, outside its head office, and wouldn't move. Two of them had glued their hands to each other.",
    "The road was blocked for ninety-seven minutes. A bus was sent round another way. A man missed a hospital appointment. The police carried the last of them off at 9.52.",
    "The magistrates convicted all six of obstructing the highway and fined them £200 each. They've appealed on a point of law, and the facts come to you already written down.",
  ],
  names: { petitioner: "the protesters", respondent: "the prosecution", petitionerCounsel: "Ms Orla Devane KC", respondentCounsel: "Mr Stephen Pryce" },
  calls: { petitioner: "Counsel for the protesters", respondent: "Counsel for the prosecution", allow: "Appeals allowed", part: "Appeals allowed in part", dismiss: "Appeals dismissed", judgment: "Approved judgment" },
  parties: [
    { name: "Hannah Bright", about: "Teaches swimming. Three of her pupils were ill after a lesson in the Leam." },
    { name: "Five others", about: "A plumber, two students, a retired vicar and a man who sells bait." },
    { name: "Director of Public Prosecutions", about: "Asks the court to leave the convictions alone." },
  ],
  chronology: [
    { when: "2023", what: "Sewage is released into the Leam on 212 days." },
    { when: "20 May 2024", what: "Ms Bright emails the police to say that there'll be a protest outside the offices." },
    { when: "3 June, 8.15 am", what: "Six people sit down in Quay Road." },
    { when: "8.40 am", what: "The police ask them to move to the verge. They refuse." },
    { when: "9.52 am", what: "The last of them is removed." },
    { when: "11 October", what: "The magistrates convict." },
  ],
  documents: [
    doc("d1", "Case stated by the magistrates", "Leamouth Magistrates' Court", "14 November 2024", [
      "We found that the appellants sat across both lanes of Quay Road from 8.15 am until 9.52 am, that they were peaceful throughout, and that they intended to obstruct traffic.",
      "We found that there was an alternative route by Mill Lane which added about six minutes to a journey.",
      "We were of the opinion that, as the obstruction was deliberate, the appellants could not have a lawful excuse. We did not go on to consider proportionality.",
      "The question for the High Court is whether we were right to convict on the facts that we found.",
    ]),
    doc("d2", "Statement of PC Daniel Okafor", "Leamouth Police", "3 June 2024", [
      "I attended at 08.31. I saw six persons seated in the carriageway with banners. They were polite. One offered me a biscuit.",
      "I asked them to move to the grass verge where they could be seen from the building. Miss BRIGHT said that nobody had noticed them on the verge in March and she wasn't going to sit there again.",
      "An ambulance was called to an unrelated matter at 09.05. It used Mill Lane.",
    ], { look: "typed" }),
    doc("d3", "Statement of Kenneth Lowe", "Witness", "19 June 2024", [
      "I had an appointment at the eye clinic at 9 and the bus didn't come. I am 77. I have waited eight months for that appointment and they have now given me one in January.",
      "I agree with them about the river. I used to fish it. But it wasn't the water company that missed its appointment, was it.",
    ]),
    doc("d4", "Email to the police", "Hannah Bright", "20 May 2024", [
      "Just to let you know that a few of us will be outside Severn Reach on the morning of 3 June. We will be peaceful and we'll be gone by lunch.",
      "We don't plan to block anything for long. Happy to talk.",
    ], { look: "screen" }),
    doc("d5", "Leamouth Gazette", "Front page", "5 June 2024", [
      "The chief executive of Severn Reach has agreed to meet residents for the first time since the spill. A spokeswoman said that the meeting \"had been in the diary for some time\".",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "The magistrates stopped too soon", "They found that it was deliberate and put their pens down. Ziegler says that's where you start. They never asked whether a conviction was proportionate, and they say so themselves.", "did not consider|didn't consider|never asked|stopped|deliberate|ziegler|proportion*|wrong test|misdirect*|error of law", "The magistrates say in terms that they didn't consider proportionality. That had to be dealt with."),
      arg("p2", "Six minutes", "There was another road and it took six minutes longer. The ambulance used it. The bus used it. {court}, people lose more than that at the level crossing.", "six minutes|mill lane|other road|alternative|way round|ambulance|short|97|ninety seven|minor", "Traffic had an easy way round. A ruling for the prosecution had to take account of it."),
      arg("p3", "They'd tried the verge", "They stood on the grass in March and wrote letters for a year. The day they sat in the road, the company found a date in its diary.", "verge|march|letters|notice*|ignored|tried|effective|heard|meeting|company", "They had tried quieter ways. Whether that counts needed a word."),
    ],
    respondent: [
      arg("r1", "Ziegler has been pulled back", "Since then the Divisional Court and the Supreme Court have both said that you don't weigh the Convention afresh in every protest case. The offence has a balance built into it already.", "cuciurean|safe access|pulled back|since|every case|built in|already|retreat|narrow*|later cases", "Later cases have narrowed Ziegler. A ruling for the protesters had to say why it still governs this offence."),
      arg("r2", "Somebody else paid", "Mr Lowe waited eight months to see an eye doctor. He'd done nothing to the river. You may annoy people to make a point, but you can't choose whose morning it costs.", "lowe|appointment|others|other people|rights of others|eye|bus|innocent|public|bystander*|hospital", "People with nothing to do with it were harmed. Mr Lowe had to be answered."),
      arg("r3", "They were offered a place to stand", "In full view of the building, with banners and their biscuits. They could say everything they wanted to say from there. They wanted the road.", "verge|offered|elsewhere|could have|full view|other place|choice|asked to move|grass|refus*", "They were offered the verge and refused. Why that wasn't enough, or was, needed saying."),
    ],
  },
  provisions: split("uk-hw137 uk-art10 uk-art11 uk-art14 uk-sca-31"), own: [],
  precedents: split("ziegler saz cuciurean unison"),
  form: "written", examination: "An appeal like this is decided on the facts the magistrates found. Nobody gives evidence. You may send the case back with questions for them to answer, or ask the police. You have five.",
  people: [{ id: "bench", name: "Chair of the magistrates", who: "Will answer about what they found and why." }, { id: "police", name: "Leamouth Police", who: "Holds the log for the morning." }],
  questions: [
    ask("q1", "bench", "Their reasons", "If you had weighed proportionality, what would you have decided?", "We discussed it afterwards. Two of us would have acquitted. We had been advised that the question didn't arise.", "if|weighed|proportion*|would have|decided|otherwise"),
    ask("q2", "bench", "The facts", "Was anyone unable to get where they were going?", "We heard of one person, Mr Lowe. The evidence was that the bus was diverted and that he'd been waiting at the stop on Quay Road.", "anyone|unable|stopped|how many|affected|lowe|bus"),
    ask("q3", "bench", "The facts", "How busy is Quay Road?", "It serves the water company, a tyre depot and eleven houses. About ninety vehicles would normally have used it in that time.", "busy|traffic|vehicles|how many|important|road"),
    ask("q4", "bench", "The defendants", "Did they differ in what they did?", "Two were glued together, and removing them took from 9.20 to 9.52. The other four walked when an officer took them by the arm.", "differ*|same|each|glue*|individual*|others|two"),
    ask("q5", "police", "The morning", "Could the road have been cleared sooner?", "We had two officers until 9.10. Nobody was in a hurry, if we're honest. We thought they'd get bored.", "sooner|quicker|cleared|why so long|earlier|police"),
    ask("q6", "police", "The morning", "What did you do with Ms Bright's email?", "It was forwarded to the events team. It was read on 4 June.", "email|warning|notice|told|advance|may"),
    ask("q7", "police", "Before", "Have there been other protests there?", "One in March. Nine people on the verge with signs. No log was kept, because nothing happened.", "other protests|march|before|previous|verge"),
    ask("q8", "police", "The ambulance", "Did the obstruction delay any emergency vehicle?", "No. Mill Lane is actually the quicker way to where it was going.", "ambulance|emergency|delay*|fire|hospital"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms Devane, if I agree with you, may anyone block any road for an hour and a half?", "No, {court}. Change one fact and I might lose. Make it the motorway, or make it all day, or take away Mill Lane. That's the trouble with proportionality, and it's also the point of it.", "any road|anyone|limit|motorway|how long|where"),
      say("h2", "What do you say about the two who glued themselves together?", "I'd say it took half an hour longer than it need have done, and that if {court2} wants to treat them differently I can see why. I'd ask that the vicar doesn't pay for it.", "glue*|two|differ*|together"),
    ],
    respondent: [
      say("h3", "Mr Pryce, this offence has the words lawful excuse in it. Isn't that exactly what Ziegler was about?", "It is, and I can't tell {court2} that Ziegler has gone away for this offence. What I say is that the facts aren't as good. There, the road led to an arms fair. Here it also led to the eye clinic.", "lawful excuse|ziegler|same offence|words|137"),
      say("h4", "The magistrates say they never considered proportionality. Shouldn't I at least send it back?", "{court2} could. I'd say that on these findings there's only one answer, so sending it back would only make more work. But I accept that it's the least I can expect to lose.", "send it back|never considered|remit|magistrates|proportion*"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms Devane, they meant to block the road. Isn't that the end of it?", "ziegler|deliberate*|intention*|still|lawful excuse|proportion*|not the end|start|protected", "It's where the question begins and not where it ends. Yes, I've read Ziegler too.", "You've told me why they did it. I asked whether meaning to do it is fatal.", "I think you wanted to say Ziegler."),
      grill("What would you say to Mr Lowe?", "sorry|accept|weigh*|serious|one|cost|another route|taxi|bus|regret*|matters|factor|not enough", "That it counts, and that it's one thing in the scales. I'm not sure he'd be satisfied, but it's an honest answer.", "He isn't a traffic figure, Ms Devane. He's a man who lost his appointment.", "I don't think you've got anything to say to him."),
      grill("The police offered them the verge. Why wasn't that enough?", "march|ignored|nobody noticed|effective|sight and sound|tried|manner|choose how|location|article 10|article 11|place matters", "Because they'd tried it and nobody looked up. The way you protest can be part of what you're saying.", "I know where they'd have liked to sit. What was wrong with where they were told to?", "I'll have to decide it without you."),
    ],
    respondent: [
      grill("Mr Pryce, did the magistrates ask themselves the right question?", "no|accept|concede|should have|did not|failed|but|same result|only one answer|facts|however", "Thank you. They didn't, and you say that it makes no difference. That's a cleaner case than the one in your skeleton.", "I asked about the question and not the answer.", "They say they didn't. You might have said so too."),
      grill("Six minutes by Mill Lane. Is that really worth a criminal record?", "lowe|appointment|others|deliberate|refus*|asked to move|not the point|law|rights of others|fine|small|glue*|97|length", "So it's the refusal and Mr Lowe, more than the six minutes. I see how you put it.", "I asked if it was worth it.", "I didn't get an answer, and I suspect there isn't a good one."),
      grill("If I allow these appeals, what do I tell the next police officer who's offered a biscuit?", "facts|each case|depends|guidance|time|how long|verge|ask|warn*|proportion*|factors|impact", "That it depends, which officers love to hear. Well, it's the law.", "You keep telling me it'll cause trouble. I'm asking you to help me prevent some.", "I'll have to write the guidance myself."),
    ],
  },
  issues: [
    issue("i1", "Did the magistrates ask the right question?", "right question|magistrates|test|wrong in law|error|misdirect*|consider*|deliberate|ask the right|proportion* considered|approach",
      { core: "uk-hw137", fine: "uk-art10 uk-art11", lead: "ziegler", also: "saz cuciurean" }, "d1.1 d1.3 d1.4 q1",
      ["that blocking a road on purpose isn't automatically a crime :: deliberate*|on purpose|intend*|automatic*|meant to|lawful excuse", "whether later cases changed that :: cuciurean|safe access|later|since|narrow*|still|every case"]),
    issue("i2", "On the facts they found, was it proportionate to convict?", "proportionate|convict*|fair|facts|balance|justif*|necessary|too much|disproportionate|lawful excuse",
      { core: "uk-art10 uk-art11", fine: "uk-hw137", lead: "ziegler saz", also: "cuciurean" }, "d1.1 d1.2 d2.1 d2.2 d2.3 d3.1 d3.2 d4.1 d4.2 d5.1 q2 q3 q4 q5 q6 q7 q8",
      ["how long and how bad the obstruction was :: 97|ninety seven|minutes|mill lane|hour|short|road|diver*|alternative", "the people it affected :: lowe|appointment|bus|others|public|eye|clinic", "why they chose the road :: verge|march|ignored|company|notice*|sewage|river|outside"]),
    issue("i3", "Should all six be treated alike, and what should the court do?", "alike|same|all six|each|differ*|what should|order|send back|quash|glued|relief|remit",
      { core: "uk-hw137", fine: "uk-art11", lead: "", also: "ziegler" }, "d1.4 q1 q4",
      ["the two who were glued together :: glue*|two|longer|half an hour|32 minutes|differ*", "whether to decide it here or send it back :: send back|remit|decide|quash|rather than|myself|ourselves|magistrates"], { relief: true }),
  ],
  contradictions: [
    clash("d4.2", "d1.1", "She told the police that they didn't plan to block anything for long. The magistrates found that they meant to block the road, and did it for ninety-seven minutes."),
    clash("d1.3", "q1", "The magistrates wrote that proportionality didn't arise. Two of them would have acquitted if they'd been told that it did."),
    clash("d5.1", "q7", "The company says that the meeting had long been planned. After the protest on the verge nobody had even made a note."),
  ],
  remedies: [
    order("quash", "Quash all six convictions", "allow", "follows if convicting them was disproportionate"),
    order("split", "Quash four convictions and uphold the two who were glued together", "part", "follows from looking at each of them"),
    order("remit", "Send the case back to the magistrates to weigh proportionality", "part allow", "puts right the question they didn't ask, and leaves the answer to them"),
    order("uphold", "Leave the convictions as they are", "dismiss", "goes with finding that they had no lawful excuse"),
    order("company", "Fine the water company", "", "punishes somebody who isn't charged with anything in this court"),
    order("offence", "Strike section 137 out of the Highways Act", "", "is something no court here can do"),
  ],
  values: [
    { name: "the freedom to make yourself heard", any: "protest*|heard|speech|voice|express*|assembl*|democra*|free*|complain*|notice".split("|") },
    { name: "other people's right to get on with their day", any: "others|public|lowe|road|appointment|inconvenien*|neighbour*|order|law|travel*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "ziegler", say: "The same offence, nearly the same length of time, and a split court. The list of factors in it is the nearest thing that the police have to a rule book." },
      { id: "cuciurean", say: "Two High Court judges making it clear that Ziegler isn't a pass for every protest. It was about trespass, which is why it only half helps the prosecution here." },
      { id: "saz", say: "Seven justices, no dissent. They said that Parliament can do the balancing in advance. Section 137 is different because it leaves the words lawful excuse for a court to fill in." },
    ],
    readings: {
      allow: "The magistrates asked the wrong question, and on the facts they found there's only one right answer. Ninety-seven minutes on a side road with an easy way round, peaceful throughout, outside the very company they were complaining about. A criminal conviction is a heavy answer to that.",
      part: "Four of them went when they were asked by an officer with a hand on their arm. Two made sure that they couldn't be moved, and that cost another half an hour. Proportionality is about what each person did. Or the court can say what the right question was and let the magistrates answer it.",
      dismiss: "They were offered a place in full view of the building and turned it down. They told the police that they wouldn't block anything for long and then did it until they were carried off. Mr Lowe lost something that couldn't be given back. The right to protest isn't a right to choose who pays for it.",
    },
    history: [
      "For most of its history English law had no right to protest. You could do whatever wasn't forbidden, and the highway was for passing along. A judge in the nineteenth century would have thought that the vicar's position was hopeless.",
      "That changed with the Human Rights Act, which came into force in October 2000 and brought the Convention into the daily work of magistrates. The suffragettes, the Kinder Scout trespassers and the women at Greenham Common all managed without it, and quite a lot of them went to prison.",
    ],
    philosophy: [
      "Hannah Arendt thought of protest as a way of reminding a government that its power rests on people going along with it. Sitting in a road is a small way of not going along.",
      "John Rawls was stricter. Civil disobedience, he wrote, should be public, peaceful and a last resort, and the people who do it should be ready to take the penalty. On that view Ms Bright may have been right to sit there and the magistrates right to fine her.",
      "A court has no view about the river. All it can ask is whether a conviction is a fair price for ninety-seven minutes, and who ought to have been asked before it was charged.",
    ],
    consequences: [
      "If they win, the police will give a protest like this a little more time, and somebody else will miss a bus.",
      "If they lose, the law will say that there's a right to protest and a strip of grass to do it on.",
    ],
  },
});
