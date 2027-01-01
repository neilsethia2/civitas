import type { Case } from "../types";

/** Fictional facts, people and places. The law and the judgments cited are real. */
export const INDIA: Case = {
  id: "kharsal",
  jurisdiction: "india",
  court: "High Court of Arunika at Vasantpur",
  title: "Chandrika Telang and another v. State of Arunika and others",
  short: "The Kharsal shutdown",
  number: "W.P. (C) No. 1184 of 2022",
  heard: "September 2022",
  area: "Free speech, trade, public order",
  question: "A district of eleven lakh people lost mobile internet for three weeks after a riot in one town. Was the State allowed to do that?",
  minutes: 45,
  difficulty: "Demanding",
  intro: [
    "On 2 August 2022 a protest against a land acquisition in the town of Kharsal turned violent. Seventeen people were hurt and two buses were burnt. That night a message went round saying a young protester had died in police custody. He hadn't.",
    "The next day the State switched off mobile internet across the whole district. It stayed off for twenty-one days, under two orders that nobody outside the government was shown.",
    "A newspaper editor and a traders' association have come to the High Court. The internet is back on. They want the court to say it should never have been off like that.",
  ],
  names: {
    petitioner: "the petitioners", respondent: "the State",
    petitionerCounsel: "Ms. Farida Qadri, Senior Advocate", respondentCounsel: "Mr. Hemant Solanki, Advocate General",
  },
  calls: { petitioner: "Petitioners' counsel", respondent: "Counsel for the State", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Chandrika Telang", about: "Editor and owner of Kharsal Varta, a weekly with an online edition. First petitioner." },
    { name: "Kharsal Vyapar Mandal", about: "An association of 412 shopkeepers and small traders. Second petitioner." },
    { name: "State of Arunika", about: "Through its Home Department, which made both orders." },
    { name: "Superintendent of Police, Kharsal", about: "Wrote the two situation reports. Joined as a respondent." },
  ],
  chronology: [
    { when: "11 July 2022", what: "The State notifies 640 hectares near Kharsal for an industrial corridor. Sit-in begins outside the Collectorate." },
    { when: "2 August", what: "Stone throwing at the Collectorate. Eleven police and six protesters hurt. Two buses burnt. Curfew in Kharsal Sadar." },
    { when: "2 August, night", what: "A false message says a protester has died in custody and tells people to gather the next day with sticks." },
    { when: "3 August", what: "First order: mobile data suspended in all nine tehsils for fourteen days." },
    { when: "6 August", what: "Curfew lifted. Last recorded incident." },
    { when: "12 August", what: "Review Committee meets on the first order." },
    { when: "17 August", what: "Second order: seven more days." },
    { when: "22 August", what: "The Collector announces the compensation award. No violence." },
    { when: "24 August", what: "Review Committee meets on the second order. Mobile data comes back that evening." },
    { when: "29 August", what: "This petition is filed." },
  ],
  documents: [
    {
      id: "d1", name: "First suspension order", from: "Home Department, State of Arunika", date: "3 August 2022", note: "Not published. Produced with the State's affidavit.",
      body: [
        "Whereas inputs have been received that certain anti-social elements are likely to misuse mobile internet services to spread rumours and inflame passions in District Kharsal,",
        "And whereas I am satisfied that it is necessary and expedient so to do in the interest of public safety and for maintaining public order,",
        "Now therefore, in exercise of the powers conferred by section 5(2) of the Indian Telegraph Act, 1885 read with the Temporary Suspension of Telecom Services (Public Emergency or Public Safety) Rules, 2017, I hereby direct the suspension of all mobile data services in the whole of District Kharsal, comprising nine tehsils, for a period of fourteen days with immediate effect.",
        "Voice calls, SMS and fixed line broadband shall not be affected. Copy to the Review Committee and to all telecom service providers for compliance.",
      ],
    },
    {
      id: "d2", name: "Second suspension order", from: "Home Department, State of Arunika", date: "17 August 2022", note: "Not published. Produced with the State's affidavit.",
      body: [
        "Whereas inputs have been received that certain anti-social elements are likely to misuse mobile internet services to spread rumours and inflame passions in District Kharsal,",
        "And whereas I am satisfied that it is necessary and expedient so to do in the interest of public safety and for maintaining public order,",
        "Now therefore I hereby direct the suspension of all mobile data services in the whole of District Kharsal for a further period of seven days.",
      ],
    },
    {
      id: "d3", look: "typed", name: "Superintendent's situation report, 3 August", from: "Superintendent of Police, Kharsal", date: "3 August 2022, 06:40", note: "Marked Secret. Produced on the direction of the court.",
      body: [
        "Crowd of approx. 2,500 at Collectorate on 02.08. Stone pelting from 15:10. 11 police personnel and 06 civilians injured, 02 of them grievously. 02 State transport buses set ablaze at the stand. 34 persons detained.",
        "A forwarded message regarding alleged custodial death of one Ramesh Kol is in circulation since 21:00 hrs in at least 60 groups. The said Ramesh Kol is alive and has been released on bond. The message exhorts people to reach Collectorate at 10:00 hrs on 03.08 with lathis.",
        "Situation is confined to Kharsal Sadar and adjoining parts of Bhawani tehsil. Remaining seven tehsils are peaceful.",
        "It is recommended that mobile data be suspended in Kharsal Sadar and Bhawani for 72 hours, to be reviewed thereafter.",
      ],
    },
    {
      id: "d4", look: "typed", name: "Superintendent's situation report, 15 August", from: "Superintendent of Police, Kharsal", date: "15 August 2022, 19:00", note: "Marked Secret. Produced on the direction of the court.",
      body: [
        "No untoward incident reported since 06.08. Markets open. Sit-in continues with 80 to 100 persons, peaceful.",
        "Compensation award is due to be announced on 22.08. There is an apprehension that restoration of data prior to the announcement may be used to mobilise persons from outside the district.",
        "No specific input in this regard is available at present. Situation is tense but under control.",
      ],
    },
    {
      id: "d5", name: "Minutes of the Review Committee, 12 August", from: "Review Committee, State of Arunika", date: "12 August 2022",
      body: [
        "Present: Chief Secretary (Chair), Secretary Law, Secretary Public Works. The meeting commenced at 17:30 hrs.",
        "Agenda item 4. Suspension order dated 03.08.2022 in respect of District Kharsal. The Committee perused the order and found the same to be in accordance with section 5(2) of the Act.",
        "Agenda item 5. Suspension orders in respect of Districts Mandla Road and Tarapur. Found in order. The meeting concluded at 17:45 hrs with a vote of thanks to the Chair.",
      ],
    },
    {
      id: "d6", name: "Affidavit of Chandrika Telang", from: "First petitioner", date: "27 August 2022",
      body: [
        "I say that my reporters file by mobile phone. We have no broadband at our Bhawani and Nimoda offices. From 3 August to 24 August we could not update our website and printed two issues out of three.",
        "I say that our reporter had met Ramesh Kol on the morning of 3 August and had a photograph of him, alive, holding that day's newspaper. We could not publish it. The rumour ran for two more days.",
        "I say that no order was published in any newspaper, in the Gazette, or on any website. I learnt of it from an SMS sent by my service provider, which gave no reasons and no end date.",
        "I say that I wrote to the Home Department on 5 August and 10 August asking for a copy of the order. I have had no reply.",
      ],
    },
    {
      id: "d7", name: "Affidavit in reply of the State", from: "Mr. Alok Bhargava, Additional Secretary (Home)", date: "12 September 2022",
      body: [
        "I say that the situation on the night of 2 August was grave, and that on the recommendation of the police a suspension covering the whole district was unavoidable.",
        "I say that messages do not respect tehsil boundaries. Persons from six tehsils were among the 34 detained on 2 August.",
        "I say that fixed line broadband, voice calls and SMS continued throughout, and that no citizen was prevented from speaking, only from using one means of doing so.",
        "I say that since the suspension came into force there has been no loss of life in the district, which is the best proof of its necessity.",
        "I say that publication of the order was not considered advisable, as it would itself have alerted those intending mischief.",
      ],
    },
    {
      id: "d8", name: "Note from the Lead District Manager", from: "Arunika Gramin Bank, Kharsal", date: "26 August 2022", note: "Filed by the second petitioner.",
      body: [
        "Average daily value of UPI transactions in the district for July 2022 was Rs. 4.1 crore. For 4 to 24 August it was Rs. 31 lakh.",
        "There are 3,204 fixed broadband connections in the district for a population of about eleven lakh.",
        "Of 212 banking correspondents who pay out pensions and wages in villages, 198 depend on mobile data and could not work.",
      ],
    },
    {
      id: "d9", look: "screen", name: "The forwarded message", from: "Author unknown", date: "2 August 2022, from about 21:00", note: "Translated from Hindi. Printed from a seized phone.",
      body: [
        "Brothers, Ramesh has been killed inside the Sadar thana. They are hiding the body. Share this with everyone before they delete it.",
        "Tomorrow 10 o'clock, Collectorate. Nobody comes empty handed. Bring lathis. Let them see what happens when they kill our boys.",
      ],
    },
  ],
  arguments: {
    petitioner: [
      { id: "p1", head: "Secret orders are no orders at all", body: "In Bhasin the Supreme Court directed every State to publish these orders. This State didn't, and when the editor wrote twice to ask, it ignored her. You can't challenge what you aren't allowed to see.", met: ["publish*", "publication", "secret*", "hidden", "nobody was told", "not told", "never told", "notif*", "disclos*", "gazette", "sms"], reply: "The failure to publish had to be dealt with one way or the other: it was a direction of the Supreme Court and it was not followed." },
      { id: "p2", head: "The police asked for two tehsils and three days", body: "The officer on the ground wanted 72 hours in the two places where there was trouble. The Home Department gave him nine tehsils and two weeks. Nobody has explained the difference.", met: ["two tehsil*", "72 hour*", "three day*", "superintendent*", "police report", "recommend*", "nine tehsil*", "whole district", "sadar", "two places", "police wanted", "police asked"], reply: "The gap between what the police asked for and what was ordered is the strongest fact in the petitioners' case." },
      { id: "p3", head: "The second order was copied from the first", body: "Word for word, a fortnight later, after eleven quiet days. Nobody had sat down and asked whether it was still needed.", met: ["second order", "extension", "extended", "copied", "copy", "identical", "same words", "word for word", "verbatim", "application of mind", "17 august", "seven more", "seven days", "changed date", "signed it again"], reply: "The second order repeats the first exactly, although the police had reported no incident since 6 August." },
      { id: "p4", head: "It silenced the people who could have helped", body: "Ms. Telang had a photograph that would have ended the rumour on the first morning. The shutdown kept the lie going and stopped the truth.", met: ["rumour*", "rumor*", "photograph*", "photo", "picture", "proof", "alive", "correct*", "truth", "press", "journalis*", "newspaper", "counter productive", "counterproductive"], reply: "There was evidence that the shutdown kept the rumour alive, since the paper couldn't publish proof that the man was living." },
    ],
    respondent: [
      { id: "r1", head: "Two buses were burning", body: "A mob of 2,500 had already hurt seventeen people and was being told to come back with sticks. {court}, a government that waits for the second riot in order to be proportionate has failed in its first duty.", met: ["violence", "riot*", "emergency", "urgent*", "lathis", "sticks", "buses", "injur*", "hurt", "mob", "crowd", "first few days", "first night", "immediate*", "incit*", "real danger", "genuine"], reply: "The emergency on 2 and 3 August was real, and a judgment against the State needs to say so and explain why it doesn't carry twenty-one days." },
      { id: "r2", head: "Messages cross tehsil lines", body: "People from six tehsils were arrested. Cut off two and the message arrives from the third. The Home Secretary saw the whole district. The Superintendent was looking at his own town.", met: ["six tehsil*", "elsewhere", "students", "boundar*", "cross*", "spread*", "other tehsils", "34", "detained", "outside", "whole district", "mobile people"], reply: "The State's best answer on area is that those arrested came from six tehsils. It needed to be met." },
      { id: "r3", head: "This court shouldn't second-guess security", body: "In the J&K matter the Supreme Court itself left it to a committee. Judges don't have the inputs, and they aren't the ones who answer for it when a district burns.", met: ["defer*", "second guess*", "margin", "trust*", "judges", "court can", "court should", "leave it to", "benefit of doubt", "latitude", "committee", "executive judgment", "executive's judgment", "security", "expert*", "inputs", "hands off"], reply: "The State asked for deference and had a Supreme Court order to rely on. That needed an answer." },
      { id: "r4", head: "It's over", body: "The last order lapsed on 24 August. There's nothing left to quash, and courts don't give opinions on history.", met: ["moot*", "infructuous", "lapsed", "expired", "over", "academic", "recur*", "again", "future", "other districts", "ended"], reply: "Both orders had expired before the petition was filed. Whether the court should still act had to be addressed." },
    ],
  },
  provisions: ["in-19-1-a", "in-19-1-g", "in-19-2", "in-19-6", "in-tel-5", "in-rule-2", "in-rule-2a", "in-rule-6", "in-226", "in-14", "in-21", "in-356"],
  own: [],
  precedents: ["bhasin", "fmp", "modern-dental", "puttaswamy", "shreya", "fatehgarh", "lohia-bihar", "chintaman", "kesavananda"],
  form: "written",
  examination: "There are no witnesses in a writ petition. What the court can do is direct a further affidavit. Two officers will answer, in writing, and you can put six questions between them.",
  people: [
    { id: "bhargava", name: "Mr. Alok Bhargava", who: "Additional Secretary (Home). Swore the State's affidavit." },
    { id: "sp", name: "Ms. Nandini Rautela, IPS", who: "Superintendent of Police, Kharsal. Wrote both situation reports." },
  ],
  questions: [
    { id: "q1", to: "bhargava", topic: "The area", ask: "The police recommended two tehsils. Who decided on nine, and why?", answer: "The decision was of the then Home Secretary. The file does not record a separate reason for enlarging the area. I am informed that it was discussed over the telephone.", ideas: [["nine", "area", "two tehsil*", "whole district", "enlarg*", "widen*", "extend*"], ["who", "why", "reason*", "decid*", "explain"]] },
    { id: "q2", to: "bhargava", topic: "The area", ask: "Was it technically possible to suspend data in two tehsils only?", answer: "Yes. Service providers can restrict data tower by tower. It was done in Tarapur in 2021.", ideas: [["possible", "technical*", "tower*", "could", "able", "feasible"], ["two", "area", "only", "smaller", "part", "local*", "tehsil*"]] },
    { id: "q3", to: "bhargava", topic: "Other ways", ask: "Did the department consider blocking particular groups, numbers or websites instead?", answer: "The file does not show that it was considered. It is submitted that there was no time to do so on 3 August.", ideas: [["block*", "alternative*", "instead", "less*", "other way*", "option*", "particular"]] },
    { id: "q4", to: "bhargava", topic: "The second order", ask: "What was before the Home Secretary when the second order was signed?", answer: "The Superintendent's report of 15 August, and the earlier order. No other inputs are on the file.", ideas: [["second order", "17 august", "extend*", "further seven", "renew*"], ["before", "what", "basis", "material", "input*", "why", "evidence"]] },
    { id: "q5", to: "bhargava", topic: "Publication", ask: "Why were Ms. Telang's letters of 5 and 10 August not answered?", answer: "The letters were received. They were marked to the section concerned. I regret that no reply was sent.", ideas: [["letter*", "telang", "request*", "wrote", "reply", "replied"]] },
    { id: "q6", to: "bhargava", topic: "Publication", ask: "Was the department aware that the Supreme Court had directed these orders to be published?", answer: "The department is aware of the judgment in Anuradha Bhasin. A circular on the subject was issued in March 2020. It was not followed in this instance.", ideas: [["aware", "know*", "bhasin", "supreme court", "circular"], ["publish*", "publication", "direct*", "bhasin"]] },
    { id: "q7", to: "bhargava", topic: "Review", ask: "What material was placed before the Review Committee on 12 August?", answer: "The order itself. The Superintendent's report was not placed before the Committee.", ideas: [["committee", "review*"], ["material", "before", "placed", "shown", "see", "saw", "consider*", "what"]] },
    { id: "q8", to: "sp", topic: "On the ground", ask: "Did the suspension help, in your view?", answer: "On 3 and 4 August, yes. The crowd called for 10:00 hrs on 3 August did not exceed 300, and I believe the suspension contributed. After the curfew was lifted on 6 August I can't say that it made a difference either way.", ideas: [["help*", "work*", "effect*", "difference", "useful", "necessary"]] },
    { id: "q9", to: "sp", topic: "On the ground", ask: "Where did the 34 people detained on 2 August come from?", answer: "29 were from Kharsal Sadar and Bhawani. Five were from four other tehsils, of whom three are students living in Kharsal town.", ideas: [["34", "detained", "arrest*"], ["where", "from", "tehsil*", "live*", "resid*"]] },
    { id: "q10", to: "sp", topic: "On the ground", ask: "Were you consulted before the area was extended to nine tehsils?", answer: "No. I learnt of it when I received a copy of the order at about 14:00 hrs.", ideas: [["consult*", "asked", "told", "informed"], ["nine", "area", "extend*", "whole", "district", "before"]] },
    { id: "q11", to: "sp", topic: "The second order", ask: "Did you recommend the second suspension?", answer: "My report of 15 August records an apprehension. It does not contain a recommendation. I was not asked for one.", ideas: [["recommend*", "ask for", "want*", "support*"], ["second", "further", "extension", "15 august", "17 august", "seven"]] },
    { id: "q12", to: "sp", topic: "Rumours", ask: "What did the police do to correct the false message?", answer: "A statement was read out by loudspeaker in Kharsal Sadar on 3 August and an SMS was sent on 4 August. We had prepared a video of Ramesh Kol speaking, but it could not be circulated as mobile data was down.", ideas: [["correct*", "false", "rumour*", "deny", "counter*", "message", "truth", "ramesh"]] },
  ],
  questionsAllowed: 6,
  hearing: {
    petitioner: [
      { id: "h1", ask: "Ms. Qadri, if you had been Home Secretary on the night of the second, what would you have done?", answer: "{court}, I'd have done what my Superintendent asked me to do. Two tehsils, seventy-two hours, and a phone call to her on the third day. I don't say the State had to do nothing. I say it had to do that, and it did seven times that.", ideas: [["what would you", "home secretary", "accept", "instead", "done", "nothing", "emergency"]] },
      { id: "h2", ask: "You still had broadband, telephones and SMS. Weren't your clients free to speak?", answer: "{court2} will see there are 3,204 broadband lines for eleven lakh people. That's one for every three hundred and forty. My client's reporter in Nimoda would have had to travel thirty kilometres to send a photograph. In this district, in 2022, mobile data isn't one way of publishing. It's the press.", ideas: [["broadband", "sms", "telephone*", "voice", "other means", "still speak"]] },
      { id: "h3", ask: "The orders have lapsed. What is it you actually want from me?", answer: "Three things, {court}. Say it was unlawful, because if it isn't said it will happen again, and the minutes show two other districts on the same agenda. Make them publish. And make them go to the committee with the police report in their hands, not just the order.", ideas: [["lapsed", "relief", "want", "moot", "over", "what order"]] },
      { id: "h4", ask: "In the J&K case the Supreme Court declined to interfere. Why should I go further than they did?", answer: "Because of what they were looking at, {court}. That was a border, and militancy, and material in a sealed cover. This is a land dispute with eighty people sitting under a tent. They deferred to security of the State. My friend is asking you to defer to a photocopier.", ideas: [["j k", "jammu", "kashmir", "supreme court", "further", "defer*", "foundation"]] },
    ],
    respondent: [
      { id: "h5", ask: "Mr. Solanki, your affidavit says the police recommended a district-wide suspension. Where do I find that?", answer: "{court2} won't find it in those words. The affidavit could have been happier on that point. The recommendation was for a suspension. The extent was the Home Secretary's own judgment, as the Rules require it to be.", ideas: [["affidavit", "recommend*", "police", "where", "superintendent"]] },
      { id: "h6", ask: "What had changed between the sixth of August and the seventeenth?", answer: "Nothing had got worse, {court}, I accept that. What was coming was the award on the twenty-second. Six hundred and forty hectares, four thousand families. The State took the view that it would rather be criticised for a week of slow phones than for another second of August.", ideas: [["changed", "second order", "17", "seventeenth", "quiet", "no incident", "sixth"]] },
      { id: "h7", ask: "Why wasn't the order published?", answer: "I won't defend that with any enthusiasm, {court}. It ought to have been. What I do say is that a failure to publish is a reason to direct publication. It doesn't turn a necessary order into an unnecessary one.", ideas: [["publish*", "publication", "secret"]] },
      { id: "h8", ask: "The Review Committee disposed of this in, what, five minutes?", answer: "There were five items and fifteen minutes, {court}, so I can't claim it was longer. The Rules say they must meet and record a finding. They met and recorded one. If {court2} thinks the Rules ask for more, that would be of assistance to us for the future.", ideas: [["committee", "review", "minutes", "fifteen"]] },
    ],
  },
  hearingAllowed: 5,
  grilling: {
    petitioner: [
      { ask: "Seventeen people were in hospital and there was a call to come back with lathis. Are you telling me the State couldn't touch the internet at all?", ideas: [["no", "not saying", "accept", "concede", "could have", "two tehsil*", "72 hour*", "limited", "shorter", "narrower"]], good: "So your complaint is about how much and how long. Very well. That's a narrower case than the one in your petition, and a better one.", press: "I'm asking you something simpler. Could they have suspended it anywhere, for any time?", settle: "I'll take it that you don't want to concede the point. You may find it costs you." },
      { ask: "Show me where the Rules say the order has to be published.", ideas: [["bhasin", "supreme court", "article 141", "direction*", "judgment"]], good: "Yes. It comes from the Supreme Court and not from the Rules, and it binds the State all the same.", press: "I've read the Rules. It isn't in them. So where do you get it from?", settle: "I think the answer you wanted was Anuradha Bhasin. Go on." },
      { ask: "People from six tehsils were arrested. Doesn't that justify more than two?", ideas: [["students", "living in", "29", "five", "most", "not nine", "still not", "peaceful", "seven", "no trouble", "affidavit"]], good: "So even on the State's figures, nine doesn't follow. I see.", press: "You haven't dealt with the number. Six tehsils. It's in the affidavit.", settle: "Well, I shall have to look at the figures myself." },
      { ask: "It's over, Ms. Qadri. Why am I writing a judgment?", ideas: [["again", "recur*", "other district*", "future", "declar*", "short*", "expire*", "never be", "evade*", "escape*", "rights were"]], good: "That's fair. If these orders always lapse before we reach them, nobody would ever look at one.", press: "That tells me why you're aggrieved. It doesn't tell me why the court should act now.", settle: "I'll consider whether it's moot. I'd have liked more help on it." },
    ],
    respondent: [
      { ask: "Your own Superintendent asked for two tehsils and three days. Help me with that.", ideas: [["home secretary", "wider", "district", "six tehsil*", "spread*", "messages", "boundar*", "judgment", "own view", "rules", "mobilis*"]], good: "So the Home Secretary had the wider picture. You see the difficulty, though. Nobody wrote it down.", press: "I understand the area was large. I'm asking why it was larger than your own officer wanted.", settle: "The file is silent and so, it seems, are you." },
      { ask: "The second order is the first order with the date changed. Was anybody thinking?", ideas: [["award", "22 august", "compensation", "apprehen*", "outside", "mobilis*", "report", "shorter", "seven days", "accept", "should have"]], good: "So there was a reason, even if the order doesn't give it. I'm not sure the Act lets you supply reasons afterwards, but I follow you.", press: "That was true on the third of August. I'm asking about the seventeenth.", settle: "I'll read the two orders side by side and draw my own conclusions." },
      { ask: "You relied on rumours. Your shutdown stopped a newspaper from printing the photograph that would have killed the rumour. What do you say to that?", ideas: [["loudspeaker", "sms", "broadband", "not known", "didn't know", "could not know", "didnt know", "incite*", "lathis", "gather*", "crowd", "on balance", "accept"]], good: "Yes. The message did two things, and the call to gather was the dangerous half. That's a proper answer.", press: "With respect, that's an answer about the message. I asked about the newspaper.", settle: "I think the truth is nobody thought of it." },
      { ask: "Suppose I'm against you. Why shouldn't I strike both orders down and say so loudly?", ideas: [["first order", "3 august", "emergency", "separate*", "distinguish*", "directions", "future", "publish*", "only the second", "hindsight"]], good: "So you'd have me treat the two orders differently. That may be where this ends up.", press: "That's why you think you should win. I asked you to suppose you don't.", settle: "Then I'll have to work out the order without your help." },
    ],
  },
  issues: [
    {
      id: "i1", label: "Were the two orders made in the way the law requires?",
      ideas: [["publish*", "publication", "procedur*", "review*", "reasons", "rules", "legal*", "lawful*", "telegraph", "authorit*", "made properly", "law require*", "required by law", "secret*", "committee", "sanction*"]],
      provisions: { core: ["in-rule-2", "in-rule-6", "in-tel-5"], fine: ["in-rule-2a", "in-14", "in-21"] },
      precedents: { lead: ["bhasin"], fine: ["puttaswamy", "fmp"] },
      passages: ["d1.1", "d2.1", "d5.1", "d5.2", "d5.3", "d6.3", "d6.4", "d7.5", "q5", "q6", "q7"],
      points: [
        { say: "that the orders were never published", any: ["publish*", "publication", "secret*", "gazette", "told about", "not told", "in public", "website"] },
        { say: "whether the reasons given were good enough", any: ["reason*", "vague", "general", "recorded", "formula*", "copied", "identical"] },
        { say: "how the Review Committee did its job, and when", any: ["review*", "committee", "fifteen minute*", "five working days", "late", "scrutin*", "rubber stamp*"] },
      ],
    },
    {
      id: "i2", label: "Was it a proportionate restriction on speech and trade?",
      ideas: [["proportion*", "necess*", "reasonable*", "restrict*", "excessive", "justif*", "too long", "too wide", "too far", "too much", "further than", "more than it needed", "go further", "overreact*", "duration", "speech", "trade", "expression", "19"]],
      provisions: { core: ["in-19-1-a", "in-19-2", "in-19-1-g"], fine: ["in-19-6", "in-tel-5", "in-rule-2a", "in-14", "in-21"] },
      precedents: { lead: ["bhasin", "modern-dental"], fine: ["chintaman", "fatehgarh", "lohia-bihar", "puttaswamy", "shreya", "fmp"] },
      passages: ["d1.3", "d2.3", "d3.1", "d3.2", "d3.3", "d3.4", "d4.1", "d4.2", "d4.3", "d6.1", "d6.2", "d7.1", "d7.2", "d7.3", "d8.1", "d8.2", "d8.3", "d9.1", "d9.2", "q1", "q2", "q3", "q4", "q8", "q9", "q10", "q11", "q12"],
      points: [
        { say: "the area covered", any: ["nine tehsil*", "two tehsil*", "whole district", "area", "territor*", "seven tehsil*", "peaceful tehsils", "two places", "two towns", "rest of district", "most of district", "calm", "quiet"] },
        { say: "how long it lasted, and the second order in particular", any: ["second order", "twenty one", "21 days", "three weeks", "duration", "seven more", "72 hour*", "fourteen"] },
        { say: "whether something less would have done", any: ["less restrictive", "least restrictive", "alternative*", "block*", "narrower", "smaller", "instead", "could have", "lesser", "milder", "tower by tower", "only two", "other ways"] },
      ],
    },
    {
      id: "i3", label: "The orders have expired. What, if anything, should the court do?", relief: true,
      ideas: [["relief", "remed*", "moot*", "infructuous", "what can court", "still do", "any order", "do now", "grant*", "ended", "expired", "lapsed", "what should", "order should", "direction*", "declar*", "over"]],
      provisions: { core: ["in-226"], fine: ["in-rule-6", "in-rule-2"] },
      precedents: { lead: ["bhasin", "fmp"], fine: [] },
      passages: ["d5.3", "d6.4", "d7.5", "q5", "q6", "q7"],
      points: [
        { say: "why the case is still worth deciding, or why it isn't", any: ["moot*", "infructuous", "again", "recur*", "future", "lapsed", "expired", "academic", "other district*", "next time", "happen again", "no longer in force", "never reach"] },
        { say: "what would stop it happening the same way next time", any: ["publish*", "direction*", "guideline*", "committee", "website", "within", "review*"] },
      ],
    },
  ],
  contradictions: [
    { a: "d7.1", b: "d3.4", why: "The State swore that the police recommended a district-wide suspension. The police recommended two tehsils for 72 hours." },
    { a: "d7.1", b: "q10", why: "The State swore that it acted on police advice about the area. The Superintendent says she found out from the order." },
    { a: "d7.2", b: "q9", why: "The State relied on people from six tehsils being detained. Most of the outsiders were students living in Kharsal town." },
    { a: "d2.1", b: "d4.3", why: "The second order says inputs had been received. The police report two days earlier says there was no specific input." },
    { a: "d7.5", b: "q6", why: "The State says it chose not to publish. Its own circular told it to." },
    { a: "d7.3", b: "d8.2", why: "The State says broadband carried on. There are about 3,200 connections for eleven lakh people." },
  ],
  remedies: [
    { id: "declare-both", text: "Declare both orders unconstitutional", goesWith: ["allow"], why: "goes with a finding that neither order was justified" },
    { id: "declare-second", text: "Declare the second order unconstitutional, and the first bad only in its extent", goesWith: ["part"], why: "goes with telling the two orders apart" },
    { id: "publish", text: "Direct the State to publish these and all future suspension orders", goesWith: ["allow", "part", "dismiss"], why: "follows from Bhasin whoever wins" },
    { id: "committee", text: "Direct that police reports be placed before the Review Committee, which must give reasons", goesWith: ["allow", "part"], why: "answers what went wrong on 12 August" },
    { id: "damages", text: "Order the State to compensate every trader for lost business", goesWith: [], why: "a writ court won't work out hundreds of private losses on affidavits" },
    { id: "ban", text: "Forbid any suspension of the internet in Arunika in future", goesWith: [], why: "goes further than any Supreme Court judgment. Suspension is allowed if it is lawful and proportionate" },
    { id: "nothing", text: "Dismiss the petition and make no order", goesWith: ["dismiss"], why: "goes with a finding for the State, or that the matter is over" },
  ],
  values: [
    { name: "the freedom to speak, publish and trade", any: ["speech", "speak", "express*", "press", "publish*", "trade", "livelihood", "wages", "news", "business*", "liberty", "freedom*", "right", "rights", "know", "silenc*"] },
    { name: "the safety of people in a riot", any: ["safe*", "security", "public order", "violence", "lives", "life", "protect*", "riot*", "peace", "order"] },
  ],
  learning: {
    precedents: [
      { id: "bhasin", say: "This is the case yours is built on. The Supreme Court laid down the test and then, to many people's disappointment, didn't apply it to strike anything down. It told the government to publish its orders and review them." },
      { id: "modern-dental", say: "Where the four steps come from. Bhasin took them from here and applied them to the internet, and added that area, duration and urgency all matter." },
      { id: "fmp", say: "The awkward one. It says in terms that blanket orders need a reason for each district, and then leaves the question to a committee of civil servants. Either side can quote it." },
      { id: "chintaman", say: "Seventy years older and nothing to do with phones, but the point is the same. The State banned everyone in a village from rolling bidis in order to get some of them into the fields." },
    ],
    readings: {
      allow: "Both orders fall. The first went far beyond what the police asked for, with no reason on the file, and neither was published. A judge who takes this path usually says that the emergency was real and that it justified something, just not this.",
      part: "The first order is largely upheld for the two troubled tehsils and the first few days. Everything after that goes. This is the most cautious reading of Bhasin, and it takes seriously what the Home Secretary knew on the morning of 3 August.",
      dismiss: "The State had a riot behind it and a call to arms in front of it. On this view a court that has never had to police a crowd should be slow to say how many tehsils was the right number, and the matter is over in any case. The reasoning has to face the second order squarely, because that is the hardest part to defend.",
    },
    history: [
      "Article 19 was written by people who had been on the wrong side of laws like this. The colonial government used the Telegraph Act of 1885 and press laws to control what Indians could say to each other, and many members of the Constituent Assembly had been to prison for speaking.",
      "They still put limits in. The first version listed only a few grounds for restricting speech, and public order wasn't one of them. In May 1950 the Supreme Court threw out a ban on one magazine and the pre-censorship of another, partly for that reason. The very next year Parliament amended Article 19(2) to add public order, and added the word reasonable at the same time. That one word is what lets a court ask whether nine tehsils was too many.",
      "For years internet shutdowns were ordered by district magistrates under a section of the Criminal Procedure Code meant for unlawful assemblies. The 2017 Rules moved the decision up to the Home Secretary and created a committee to check it. The fifteen-day limit came only after Bhasin. In 2024 a new set of rules replaced these. Your case is set in 2022, so the older ones apply.",
    ],
    philosophy: [
      "John Stuart Mill argued that a false opinion should be answered and not silenced, partly because the silencer might be wrong, and partly because people stop understanding even true things they never have to defend. Ms. Telang's photograph is that argument in one piece of evidence. The remedy for the rumour was in her reporter's pocket.",
      "Mill also gave the State its best line. He said you may print that corn dealers starve the poor, but you may not shout it to an angry mob outside a corn dealer's house. The message sent on 2 August was a good deal closer to the second than the first. Both halves of Mill are in this file.",
      "Hobbes would have had little patience with any of it. For him the whole point of a State is that buses don't get burnt, and a citizen who wants safety has to give up some say in how it is provided. Indian courts have never gone that far. The Constitution keeps the power to protect people and the duty to justify it in the same article.",
      "Proportionality is an attempt to do that without choosing a philosopher. It doesn't ask whether liberty matters more than order. It asks whether the State needed to take this much liberty to get this much order. Critics say it hands judges a political decision with a legal name. Supporters say it at least makes the government show its working.",
      "That is also where the limits of the court lie. A judge can read a file and see that no reason was written down. A judge can't know whether the district would have burned. So courts look hard at reasons, publication and review, where they know what they're doing, and more gently at the decision itself. Constitutional morality, a phrase Ambedkar used in the Assembly, is partly about governments behaving as if someone were going to check.",
    ],
    consequences: [
      "If the petition is allowed, the next Home Secretary has to write down why each tehsil is on the list. That takes time on a night when there may not be much.",
      "If it is dismissed, the orders stay secret, the committee carries on taking three minutes an item, and the next editor to write to the Home Department can expect the same silence.",
      "For people in the district the cost was never abstract. Wages went unpaid because the man who brings them needs a signal. That doesn't show up in an order about rumours, and it's one reason courts ask who else a restriction catches.",
    ],
  },
  review: { status: "source-checked", checkedOn: "2027-01-01", checkedBy: "Claude", approvedBy: null },
};
