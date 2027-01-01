import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, play and State Act. The judgments cited are real. */
export const KABIR = shortCase({
  id: "kabir", jurisdiction: "india", court: "High Court of Arunika at Vasantpur",
  title: "Nukkad Players v. District Magistrate, Shivgarh and another", short: "The play about the saint", number: "W.P. (C) No. 988 of 2022", heard: "September 2022",
  area: "Free speech, public order", minutes: 25, difficulty: "Steady",
  question: "A theatre group had sold out nine nights. Before the third, the District Magistrate banned the play in case there was trouble. There hadn't been any. Can he do that?",
  intro: [
    "The Weaver's Mouth is a play about a saint called Dhanna Julaha, who was a weaver and has been dead for five hundred years. In the second act he drinks, swears at a priest and makes up a hymn. Everybody in Shivgarh knows the hymn. Not everybody knew about the drinking.",
    "It played for two nights in July 2022. People laughed, and some walked out. On the third afternoon a group called the Dhanna Seva Samiti handed a letter to the District Magistrate. By six o'clock the play was banned throughout the district for sixty days.",
    "The Nukkad Players are eleven people with a van. They say that they can't perform anywhere if all that it takes is a letter.",
  ],
  names: { petitioner: "the players", respondent: "the State", petitionerCounsel: "Ms. Ira Banerjee", respondentCounsel: "Mr. Prakash Solanki, Government Pleader" },
  calls: { petitioner: "Counsel for the players", respondent: "Counsel for the State", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Nukkad Players", about: "A theatre group that performs in halls and at street corners." },
    { name: "District Magistrate, Shivgarh", about: "Mr. Alok Trivedi, IAS. Made the order." },
  ],
  chronology: [
    { when: "14 and 15 July 2022", what: "The first two nights. About 600 people see it." },
    { when: "16 July, 2.30 pm", what: "The Samiti's letter." },
    { when: "16 July, 6 pm", what: "The order. The audience is sent home." },
    { when: "14 September", what: "The sixty days run out. The case goes on, because the players want to come back." },
  ],
  documents: [
    doc("d1", "Order under section 9", "District Magistrate, Shivgarh", "16 July 2022", [
      "Whereas it has been made to appear to me that the play titled The Weaver's Mouth is likely to hurt the sentiments of a section of the public and there is apprehension of breach of peace,",
      "now therefore I prohibit the performance, reading or display of the said play or any part of it anywhere in the district for sixty days.",
    ]),
    doc("d2", "Letter to the District Magistrate", "Dhanna Seva Samiti", "16 July 2022", [
      "Our saint has been shown as a drunkard. The feelings of lakhs of devotees are wounded.",
      "If this filth is not stopped by tonight the administration will be responsible for whatever our youth may do.",
    ]),
    doc("d3", "Report of the Station House Officer, Shivgarh town", "Inspector B. Chauhan", "16 July 2022, 11 am", [
      "Two shows held peacefully. About 20 persons walked out. Some shouting outside on second night, 8 to 10 persons, dispersed on request.",
      "Two constables are sufficient for the remaining shows.",
    ]),
    doc("d4", "Affidavit of the District Magistrate", "Mr. Alok Trivedi, IAS", "22 August 2022", [
      "I say that I acted on credible inputs that a large mob was likely to gather and that there was no time for any other step.",
      "I say that I read the script with care before passing the order.",
      "I say that in 2014 there was a riot in Shivgarh over a procession, in which two persons died.",
    ]),
    doc("d5", "Extract from the script, Act Two", "The Weaver's Mouth, by Rehana Siddiqui", "2021", [
      "DHANNA: You've a clean thread and a dirty hand, panditji. I have it the other way about. (He drinks.) Which of us shall God wear?",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Nothing had happened", "Two full houses and eight people shouting. The Inspector asked for two constables. {court}, that isn't a riot, it's a review.", "nothing|two shows|peaceful*|constables|eight|walked out|no violence|inspector|police report|calm", "Two nights had passed off peacefully and the police asked for two constables. The danger had to be measured against that."),
      arg("p2", "You don't reward a threat", "The Samiti said stop it or our youth will do something. The Magistrate stopped it. What he should have done is send for the Samiti.", "threat*|heckler*|reward|samiti|veto|those who threaten|youth|mob|protect the|giving in|hold", "The only danger came from people who threatened it. Whether that can justify silencing the others had to be faced."),
      arg("p3", "He banned the whole thing everywhere", "Every word, in every village, for sixty days. They couldn't even have read it aloud at home. He could have asked them to move the hall or start earlier.", "whole|every|district|sixty|60|any part|too wide|everywhere|less|constables|other step*|reading|broad", "The order covered every part of the play in the whole district for sixty days. Its width needed looking at."),
    ],
    respondent: [
      arg("r1", "Two people died here in 2014", "He's the one who has to go to the funerals. He had three hours and a town with a history.", "2014|died|riot|history|three hours|funeral*|past|urgent|town|lives", "The town had seen a deadly riot. The Magistrate's fear had to be taken seriously."),
      arg("r2", "Article 19(2) allows it", "Free speech isn't absolute. Public order is on the list of reasons and it's there for days like that one.", "19(2)|public order|restriction*|absolute|reasonable|list|allowed|limit*", "The Constitution does allow limits for public order. Whether this was one had to be decided."),
      arg("r3", "It was for sixty days", "He didn't burn the script. He asked them to wait till the town had cooled down. They're free to do it today.", "temporary|sixty|60|wait|expired|short|cooled|over now|lapsed|today|postpone*", "The ban was temporary and has run out. What that means for the case needed saying."),
    ],
  },
  provisions: split("in-19-1-a in-19-2 ppa-9 in-21 in-226 in-356"),
  own: [{ id: "ppa-9", name: "Arunika Public Performances Act 1961, section 9", says: "If the District Magistrate is satisfied that a performance is likely to cause an immediate breach of the peace, he may by order with reasons prohibit it for not more than sixty days. The performers shall be heard first unless there is no time.", reality: "fictional" }],
  precedents: split("shreya fatehgarh lohia-bihar chintaman modern-dental kesavananda"),
  form: "written", examination: "You may direct the Magistrate and the Inspector to answer on affidavit. You have five questions.",
  people: [{ id: "dm", name: "Mr. Alok Trivedi, IAS", who: "District Magistrate, Shivgarh." }, { id: "sho", name: "Inspector B. Chauhan", who: "In charge of the town police station." }],
  questions: [
    ask("q1", "dm", "The inputs", "What were the credible inputs about a mob?", "The letter from the Samiti, and a telephone call from its president. There was nothing else in writing.", "inputs|mob|credible|information|what were|intelligence"),
    ask("q2", "dm", "The script", "Which pages of the script did you read?", "I was shown two lines that had been marked in the letter. I've read the whole of it since. I thought that it was rather good.", "script|read|pages|which|play"),
    ask("q3", "dm", "Other steps", "Did you speak to the players before you banned the play?", "No. They were four hundred metres away, in the hall. I should have sent for them.", "players|speak|heard|hear|before|talk"),
    ask("q4", "dm", "Other steps", "Was any action taken about the threat in the letter?", "No case was registered. The Samiti has a good deal of influence in the town.", "threat|action|samiti|letter|case|against"),
    ask("q5", "sho", "The danger", "Did you tell the Magistrate that the play should be stopped?", "No, sir. I said two constables. Nobody asked me again after the letter came.", "tell|stopped|advice|recommend*|magistrate|constables"),
    ask("q6", "sho", "The danger", "How many people came from the Samiti that evening?", "Around thirty, with a garland for the Magistrate. There was no trouble. They'd got what they wanted.", "how many|samiti|evening|came|that night|crowd"),
    ask("q7", "sho", "The danger", "How many officers could you have put there?", "Forty from the town lines, and a hundred more from the district by eight o'clock.", "officers|police|how many|could|force|available"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Banerjee, the sixty days are over. Why am I still hearing this?", "Because they've nine more towns on their list, {court}, and three Magistrates have already rung up to ask about it. If nobody says that it was wrong, it'll be done again on the strength of a letter.", "over|still|expired|why|sixty|lapsed"),
      say("h2", "Would there ever be a case for stopping a play?", "I can imagine one. If there really were a mob at the door and the police couldn't hold it, then for that night. And the order should say so.", "ever|stopping|any case|when|circumstances"),
    ],
    respondent: [
      say("h3", "Mr. Solanki, are hurt sentiments a ground under Article 19(2)?", "Not by that name, {court}. Public order is, and the order mentions that as well. I accept that it mentions it second.", "sentiment*|hurt|ground|19(2)|feelings"),
      say("h4", "What was the emergency between eleven in the morning and six in the evening?", "The letter. I can't put it higher. There had been nothing at eleven.", "emergency|eleven|six|between|changed|what was"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Banerjee, people love this saint. Is there no limit to what one may say about him?", "limit*|19(2)|walk out|don't have to|ticket|disagree|critici*|public order|incite*|affection|offend*|hurt|listed|free to", "They can leave, and some did. I suppose that's what the door is for.", "I asked about limits, and you've told me that it's a good play.", "There's a limit somewhere, and we haven't found it this afternoon."),
      grill("If he'd let it go on and somebody had been killed, you'd be here for the widow. What would you say then?", "police|protect|constables|forty|hundred|prevent|duty|arrest*|samiti|threat*|those who|blame|should have", "That the police should have been there, and they'd have had time to send a hundred. All right.", "I know that nobody was killed. I'm asking what he was supposed to do with the letter.", "It's easier from here than it was from his chair."),
      grill("Isn't this all over? What use is an order now?", "nine|other towns|again|repeat|future|declar*|principle|come back|next|other magistrate*|guid*|return", "Other towns and other letters. It's a fair reason to write something down.", "I understand that they were upset. What can I do for them now?", "I'm not sure how much use it'll be."),
    ],
    respondent: [
      grill("Mr. Solanki, the Inspector wanted two constables. Why did the Magistrate want sixty days?", "letter|2014|caution|history|accept|concede|over|excessive|careful|responsib*|too much|fear", "Because of the letter, and because he remembered 2014. I understand that better than I do the order.", "You're telling me what he could do. I asked why he did it.", "I think that he took fright."),
      grill("The letter threatens violence if he doesn't ban the play. Who should he have acted against?", "samiti|both|them|accept|should have|threat*|case|also|concede|letter writers|organis*", "The people who wrote it. Thank you. It sounds so simple when you say it.", "I asked who made the threat.", "I think that he had the wrong address on his order."),
      grill("He says he read the script with care. He'd read two lines. What weight do I give the rest of his affidavit?", "less|careful|regret*|unfortunate|accept|corrected|honest|later|admitted|apolog*|wrong|little", "Less than it asks for. I'm glad that we agree.", "You're repeating the affidavit to me.", "Not very much, I think."),
    ],
  },
  issues: [
    issue("i1", "Was there a real danger to public order?", "danger|public order|real|risk|riot|trouble|breach|likely|mob|immediate",
      { core: "in-19-2 ppa-9", fine: "in-19-1-a", lead: "fatehgarh lohia-bihar", also: "shreya" }, "d1.1 d2.1 d2.2 d3.1 d3.2 d4.1 d4.3 q1 q5 q6",
      ["what the police on the spot thought :: inspector|police|constables|two nights|peaceful*|report", "the difference between upsetting people and public order :: sentiment*|hurt|upset|offen*|feelings|disorder|spark", "what the town's history is worth as evidence :: 2014|history|riot|died|past"]),
    issue("i2", "If there was a danger, did it justify stopping the play?", "justify|justified|stopping|proportion*|necessary|ban|reasonable|too far|less|heckler*|instead",
      { core: "in-19-1-a in-19-2", fine: "ppa-9 in-21", lead: "chintaman modern-dental", also: "shreya lohia-bihar" }, "d1.2 d2.2 d4.1 d4.2 q2 q3 q4 q7",
      ["who was really making the threat :: threat*|samiti|letter|youth|heckler*|who made", "what else could have been done :: constables|police|forty|hundred|other|hall|earlier|speak|heard", "how wide the ban was :: whole|district|sixty|60|every|any part|wide|everywhere"]),
    issue("i3", "The order has run out. What should the court say now?", "run out|expired|now|what should|lapsed|order|relief|future|over|declar*",
      { core: "in-226", fine: "ppa-9 in-19-1-a", lead: "", also: "modern-dental" }, "q3 q4",
      ["whether it still matters :: still|again|nine|other towns|future|matters|come back|no longer", "what magistrates should do next time :: next time|magistrate*|hear|reasons|guid*|police|protect*"], { relief: true }),
  ],
  contradictions: [
    clash("d4.1", "d3.2", "The Magistrate says that a mob was expected. That morning his own police had asked for two constables."),
    clash("d4.1", "q1", "The credible inputs were the letter itself and a call from the man who wrote it."),
    clash("d4.2", "q2", "He swore that he'd read the script with care. He had read two lines that somebody else had marked."),
    clash("d4.1", "q3", "He says that there was no time for any other step. The players were four hundred metres away."),
  ],
  remedies: [
    order("declare", "Declare that the order of 16 July was unlawful", "allow", "says so for the next time, even though the sixty days are over"),
    order("protect", "Direct the police to protect future performances", "allow part", "puts the duty where the threat comes from"),
    order("guidance", "Direct that no such order be made without hearing the performers and recording reasons, unless there's truly no time", "allow part", "keeps the power and makes it harder to misuse"),
    order("narrow", "Hold that one night could have been stopped, but not sixty days across the district", "part", "accepts the fear and rejects the width"),
    order("cut", "Order the players to take out the drinking", "", "would make the court the censor, and nobody has asked for it"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that the Magistrate was entitled to be careful"),
  ],
  values: [
    { name: "being able to say something that not everybody wants to hear", any: "speech|play|say|art|express*|offend*|disagree|laugh|theatre|free*|hear".split("|") },
    { name: "a town getting through the week without anyone being hurt", any: "peace|safe*|order|riot|violence|hurt|town|died|protect*|calm".split("|") },
  ],
  learning: {
    precedents: [
      { id: "lohia-bihar", say: "Three circles, one inside the other: law and order, then public order, then the security of the State. Twenty people walking out of a play doesn't get into the first." },
      { id: "fatehgarh", say: "Asks for a real and close connection between the words and the disorder. Here the connection ran through somebody else's letter." },
      { id: "chintaman", say: "From 1950, about making beedis. It's the origin of the idea that a limit has to be no wider than it needs to be." },
    ],
    readings: {
      allow: "Two nights had gone by with nothing worse than eight people shouting. The danger came from a threat, and the Magistrate acted against the people who were threatened. He hadn't read the play or sent for the players, and his police had asked for two constables. An order like this has to be called unlawful even after it's run out, or it will be made again.",
      part: "In a town where two people died, with a threat in his hand and the doors opening at seven, a Magistrate may stop one performance while he finds out more. He can't stop all of it, everywhere, for two months, without hearing the people concerned. The power is valid. It was used far too widely.",
      dismiss: "Judges have weeks and he had three hours. Article 19(2) allows limits for public order, the Act lets him prevent an immediate breach of the peace, and the town had buried two people the last time. The ban was temporary and is over. He should have read the script and heard the players, and an affidavit should be accurate. None of that makes his fear unreasonable.",
    },
    history: [
      "The British passed a Dramatic Performances Act in 1876 after some plays in Calcutta made fun of the Prince of Wales's visit. Several States kept versions of it long after the Prince had gone home.",
      "In 1951 the Constitution was amended for the first time, and public order was added to the reasons for limiting speech. The courts had just struck down two bans because it wasn't on the list.",
    ],
    philosophy: [
      "Mill's point about unpopular opinions was that we lose something by silencing them even when they're wrong, because we forget why we thought otherwise. Shivgarh had forgotten that its saint was a man with a job.",
      "American lawyers call it the heckler's veto. If the threat of a riot is enough to stop a speech, then anyone who wants it stopped knows what to threaten.",
      "The Magistrate's side deserves a hearing too. Hobbes would have said that plays are for people who are safe, and that keeping them safe comes first. The question is whether he kept anybody safe or only kept them quiet.",
    ],
    consequences: [
      "If the players win, the next Magistrate who gets a letter will have to do something harder than sign an order.",
      "If they lose, the Samiti has a template.",
    ],
  },
});
