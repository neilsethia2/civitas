import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and town. The law and the judgments cited are real. */
export const ARJUN = shortCase({
  id: "arjun", jurisdiction: "india", court: "High Court of Udaygiri at Karanpur",
  title: "Arjun Kamble v. State of Udaygiri and others", short: "Handcuffed through the market", number: "W.P. (C) No. 733 of 2023", heard: "August 2023",
  area: "Arrest, dignity, compensation", minutes: 25, difficulty: "Steady",
  question: "The police walked a student through the main bazaar in handcuffs, and somebody filmed it. They say that he might have run away. Was it lawful, and if it wasn't, who pays?",
  intro: [
    "On 2 March 2023 about forty students sat down outside the district office in Hemgiri to complain that the hostel hadn't had water for nine days. Three windows were broken. Arjun Kamble, who's twenty and is studying to be a teacher, was arrested.",
    "The jeep was outside. The police walked him to the station instead, in handcuffs, with a rope through them, by way of the bazaar. It's eight hundred metres and it took twenty-five minutes. One of the constables called out his name and his father's name.",
    "Four lakh people have seen the film. The charge was dropped in May. He hasn't gone back to college.",
  ],
  names: { petitioner: "Mr. Kamble", respondent: "the State", petitionerCounsel: "Ms. Pooja Waghmare", respondentCounsel: "Mr. Digvijay Rana, Additional Advocate General" },
  calls: { petitioner: "Counsel for Mr. Kamble", respondent: "Counsel for the State", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Arjun Kamble", about: "Aged twenty. Hadn't been arrested before." },
    { name: "State of Udaygiri", about: "Answers for its police." },
    { name: "Sub-Inspector Mahesh Tomar", about: "Made the arrest. Joined as the third respondent." },
  ],
  chronology: [
    { when: "2 March 2023, 11.40 am", what: "The arrest." },
    { when: "11.45 am to 12.10 pm", what: "The walk through the bazaar." },
    { when: "3 March, 4 pm", what: "He's brought before a magistrate and given bail." },
    { when: "19 May", what: "The charge is dropped. He isn't on the film of the windows being broken." },
    { when: "June", what: "He comes to the High Court." },
  ],
  documents: [
    doc("d1", "Station diary, Hemgiri", "Entry No. 14", "2 March 2023", [
      "12.15 hrs. SI Tomar returned with one accused Arjun s/o Baban Kamble, arrested u/s 147, 427 IPC at 11.40. Accused brought on foot as vehicle was not available.",
      "Handcuffs used. Reasons: ________",
    ], { look: "typed" }),
    doc("d2", "Affidavit of Sub-Inspector Tomar", "Third respondent", "10 July 2023", [
      "I say that the accused was aggressive and tried to run, and that handcuffs were used as a last resort.",
      "I say that the shortest way to the station was taken.",
      "I say that his family was informed at once by telephone.",
    ]),
    doc("d3", "Transcript of the film", "Made by a shopkeeper and filed by the petitioner", "2 March 2023, 11.51 am", [
      "Constable: \"See him. This is Arjun, Baban Kamble's son. This is what becomes of leaders.\" The petitioner is looking at the ground. Two other officers are laughing.",
      "A police jeep, number 4417, passes them at 11.53, empty except for the driver.",
    ], { note: "The film runs for 3 minutes and 10 seconds" }),
    doc("d4", "Affidavit of Arjun Kamble", "Petitioner", "12 June 2023", [
      "I say that I gave my hands when I was asked to.",
      "I say that my father has a tea stall in the bazaar and that he was serving when I was brought past. Nobody had telephoned him.",
      "I say that I have not been able to go back to the college or to the bazaar.",
    ]),
    doc("d5", "Report of the Superintendent of Police", "Internal inquiry", "20 April 2023", [
      "The use of handcuffs was not in accordance with standing orders. SI Tomar has been advised to be careful in future.",
      "No memo of arrest was found on the file.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "You don't handcuff a boy for sitting down", "The Supreme Court settled this in 1980. It has to be a last resort and the reasons have to be written down. {court}, they've a form for it, and they left the line blank.", "1980|shukla|last resort|reasons|blank|recorded|written|escape|no reason|necessary", "Handcuffs need a real risk of escape and written reasons. The space for reasons was empty. That needed dealing with."),
      arg("p2", "It wasn't to take him to the station. It was to show him to the town", "They said his father's name. They took him past his father's stall. There was a jeep.", "show|parade*|father|bazaar|jeep|humiliat*|public|name|film|punish*|stall|leaders", "The walk looks like a punishment. Whether it was had to be decided."),
      arg("p3", "Somebody has to pay for it", "He's been told that the officer was advised to be careful. He was going to be a teacher, and he can't walk past a shop.", "compensat*|pay|money|advised|careful|nilabati|damages|remedy|teacher|college|harm", "He asks for compensation from this court and not from a civil suit. That had to be answered."),
    ],
    respondent: [
      arg("r1", "There were forty of them and windows were being broken", "It's calm in here. An officer with four men and a crowd has to decide quickly, and nobody sends him a law report.", "forty|crowd|windows|quickly|heat|split second|pressure|four men|disorder|riot*|tense", "The arrest was made in a crowd with damage being done. It had to be given fair weight."),
      arg("r2", "The officer has been dealt with", "There was an inquiry, and it found against him. The system worked. The court needn't do it a second time.", "inquiry|internal|advised|dealt with|superintendent|disciplin*|system|already|standing orders", "The police held their own inquiry. Whether that's enough needed an answer."),
      arg("r3", "If he wants money there are civil courts", "They can hear witnesses and decide how much. A writ petition on affidavits isn't the place to put a price on hurt feelings.", "civil|suit|witness*|disputed|affidavit*|how much|amount|money|ordinary court*|wrong place|writ", "The State says that compensation belongs in a civil suit. Whether a writ court can award it had to be decided."),
    ],
  },
  provisions: split("in-21 in-22 in-226 in-14 in-19-1-a in-356"), own: [],
  precedents: split("shukla dkbasu nilabati olga"),
  form: "written", examination: "You may direct the officers to file answers and the station to produce its records. You have five questions.",
  people: [{ id: "tomar", name: "Sub-Inspector Mahesh Tomar", who: "Arrested Mr. Kamble." }, { id: "sp", name: "Ms. Ananya Roy, IPS", who: "Superintendent of Police, Hemgiri." }],
  questions: [
    ask("q1", "tomar", "The handcuffs", "Why is the space for reasons blank?", "I was told to fill it in later. After the film came out I was told to leave it.", "reasons|blank|space|why|diary|recorded"),
    ask("q2", "tomar", "The handcuffs", "When did he try to run?", "He turned round when he heard the jeep. I took it that he might run.", "run|escape|when|aggressive|tried"),
    ask("q3", "tomar", "The walk", "Why wasn't he taken in the jeep?", "The Inspector said that it'd do the others good to see it.", "jeep|vehicle|why|walk*|foot|taken"),
    ask("q4", "tomar", "The walk", "Is the bazaar the shortest way?", "By the canal road it's three hundred metres. By the bazaar it's eight hundred.", "shortest|bazaar|route|way|canal|distance"),
    ask("q5", "sp", "The inquiry", "What happened to the Inspector who gave that instruction?", "His name didn't come up in the inquiry. I've learnt of it from this affidavit. He's been promoted.", "inspector|instruction|happened|order|superior|who"),
    ask("q6", "sp", "The inquiry", "How often are people handcuffed in your district?", "We had 212 entries last year. I've looked at fifty of them since this case began. The reasons were blank in thirty-eight.", "how often|handcuff*|others|district|entries|practice"),
    ask("q7", "sp", "The family", "Is there any record of a call to his father?", "No. The calls from that telephone are logged, and there isn't one.", "father|family|call|record|telephone|informed"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms. Waghmare, how much are you asking for?", "Five lakh, {court}. I can't tell you that it's the right number. I can tell you that the police thought that the right number was a word of advice.", "how much|amount|asking|lakh|money"),
      say("h2", "Should the Sub-Inspector pay it himself?", "The State should pay and then decide whom to ask. He had an instruction. I don't want the smallest man in the film to be the only one who's out of pocket.", "sub inspector|himself|pay|who should|officer|personal*"),
    ],
    respondent: [
      say("h3", "Mr. Rana, will you defend the handcuffs?", "I've read the answer about the jeep, {court}. No, I don't think that I will. I'd ask {court2} to deal with what ought to follow.", "defend|handcuffs|will you|lawful|justify"),
      say("h4", "Why shouldn't I order compensation myself?", "{court2} has the power. I say that it's for clear cases and serious ones, and that nobody was beaten here. If something is to be paid, I'd ask that it be modest.", "compensation|why shouldn't|order|myself|power"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms. Waghmare, nobody hit him. Nilabati Behera's son was dead. Isn't this a long way from that?", "dignity|21|principle|same right|amount|less|degree|not as serious|breach|sum|smaller|accept", "The principle's the same and the amount isn't. I can work with that.", "I've seen the film. I'm asking about the law on compensation.", "It is a long way from that."),
      grill("There was a crowd and there were broken windows. Is an officer never to use handcuffs?", "last resort|reasons|violent|escape|sometimes|when|real risk|record|magistrate|not never|necessary", "Sometimes, with a reason and a record. It's what the Supreme Court has been saying since before you were born.", "That's about this boy. I asked about the rule.", "You might have said when they can."),
      grill("Why should taxpayers in Hemgiri pay for what one policeman did?", "state|recover*|responsib*|inspector|uniform|instruction|training|officer*|38|practice|on behalf|system", "Because he did it in their uniform and on somebody's orders. And the State can go after them if it likes.", "You're telling me that he deserves it. I asked who should bear it.", "I'll have to explain it to them myself."),
    ],
    respondent: [
      grill("Mr. Rana, the form says reasons, and then there's a line. What was in the officer's mind?", "nothing|accept|no reason|concede|can't|instruction|blank|unable|inspector|should have|example", "Nothing that he could write down. Thank you for your candour.", "I can see what the affidavit says. I asked about the line.", "I think that there was something in his mind, and that he knew better than to write it."),
      grill("He was advised to be careful in future. Careful of what?", "inadequate|accept|lenient|not enough|procedure|film*|reconsider|review|concede|proper inquiry|weak", "Quite. Of shopkeepers with telephones, perhaps.", "You tell me that the system worked. I'm asking what it did.", "I've been wondering that since I read it."),
      grill("Thirty-eight blank lines out of fifty. Is this about one sub-inspector?", "no|wider|training|practice|accept|systemic|direct*|problem|concede|review|standing orders|all stations", "No, it isn't. Then the order shouldn't be either.", "I didn't ask about his record. I asked about the thirty-eight.", "I don't believe that it is."),
    ],
  },
  issues: [
    issue("i1", "Was it lawful to handcuff him?", "handcuff*|lawful|escape|reasons|last resort|risk|cuffs|necessary",
      { core: "in-21", fine: "in-14 in-22", lead: "shukla", also: "dkbasu" }, "d1.2 d2.1 d4.1 d5.1 q1 q2",
      ["whether there was a real risk that he'd run :: run|escape|risk|turned|aggressive|gave my hands|crowd", "the reasons that weren't written down :: reasons|blank|record*|written|diary|line"]),
    issue("i2", "Was the walk through the bazaar a punishment?", "walk|bazaar|parade*|punish*|humiliat*|dignity|father|market|shame*|show",
      { core: "in-21", fine: "in-22 in-14", lead: "dkbasu", also: "shukla" }, "d1.1 d2.2 d2.3 d3.1 d3.2 d4.2 d5.2 q3 q4 q7",
      ["the jeep and the longer way round :: jeep|vehicle|longer|800|eight hundred|canal|shortest|route", "what was said on the way :: leaders|name|laugh*|father|said|film|example", "what wasn't done for an arrested person :: memo|telephone*|family|informed|record|call"]),
    issue("i3", "Should this court order compensation, or leave him to a civil suit?", "compensat*|civil suit|pay|money|order|relief|remed*|who pays|damages",
      { core: "in-226 in-21", fine: "", lead: "nilabati", also: "dkbasu" }, "d4.3 d5.1 q5 q6",
      ["whether the facts are clear enough to decide here :: clear|film|disputed|admitted|civil|affidavit*|witness*|no dispute", "whether it's about more than one officer :: inspector|38|thirty eight|district|practice|training|others|promoted|system*"], { relief: true }),
  ],
  contradictions: [
    clash("d1.1", "d3.2", "The diary says that there was no vehicle. The film shows an empty police jeep going past."),
    clash("d2.1", "q2", "He swore that the student tried to run. What he saw was the student turning round."),
    clash("d2.2", "q4", "He swore that they took the shortest way. It was nearly three times as long as the other."),
    clash("d2.3", "q7", "He swore that the family was telephoned. The log shows no call."),
  ],
  remedies: [
    order("declare", "Declare that the handcuffing and the walk broke Article 21", "allow part", "says plainly what was wrong"),
    order("pay", "Order the State to pay compensation, and leave it free to recover it from those responsible", "allow", "is what Nilabati Behera allows when the facts are clear"),
    order("civil", "Leave the amount of compensation to a civil court", "part", "accepts the breach and is careful about the money"),
    order("inquiry", "Direct a fresh inquiry by an officer from outside the district, covering the Inspector as well", "allow part", "asks the question that the first inquiry missed"),
    order("audit", "Direct every station in the State to report all use of handcuffs, with reasons, to the magistrate", "allow", "deals with the thirty-eight blank lines"),
    order("jail", "Send the Sub-Inspector to prison for a month", "", "isn't possible without a charge and a trial. He has rights too"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that the police have already dealt with it"),
  ],
  values: [
    { name: "a person's dignity, which doesn't stop at the door of a police station", any: "dignity|humiliat*|shame|respect|father|human|person|parade*|innocent|treated".split("|") },
    { name: "giving the police enough room to do a hard job", any: "police|officer*|job|crowd|hard|quick*|order|pressure|difficult|safe*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "shukla", say: "It began with a telegram from a prisoner to a judge. Justice Krishna Iyer wrote it, and his anger comes through even in the parts about procedure." },
      { id: "dkbasu", say: "The eleven requirements are supposed to be displayed in every police station. Look for them the next time that you're in one." },
      { id: "nilabati", say: "Before this you usually had to sue and wait. It lets a High Court say that a right was broken and make the State pay in the same breath." },
    ],
    readings: {
      allow: "There was no risk of escape, and the officer admitted as much by leaving the line blank. There was a jeep, and there was a shorter road. He was taken past his father's stall because an Inspector thought that it would do the others good. It was a punishment, in public, of somebody who turned out to have done nothing. The facts are on film, so there's no reason to send him elsewhere for his money.",
      part: "The handcuffs were unlawful and so was the walk, and the court should say so. How much it's worth is harder. He wasn't beaten, and a judge with affidavits isn't well placed to measure what it's done to him. A declaration, a real inquiry that includes the Inspector, and a civil court for the amount would be a careful answer.",
      dismiss: "What was done was wrong and nobody now defends it. The police have held an inquiry that says so, and the standing orders are clear. There were broken windows and a crowd, and no one was hurt. If he wants money he has a good case for a civil court, which can hear him properly. This reading has to explain why a word of advice is enough.",
    },
    history: [
      "Article 22 came late. Ambedkar brought it to the Constituent Assembly in September 1949, because many members thought that Article 21 on its own left too much to the police. A good number of them had been arrested themselves.",
      "The Supreme Court has repeated the rule about handcuffs several times since 1980, which tells you something. In 2023 Parliament passed a new code of criminal procedure. It lists some serious offences for which the police may use them. Sitting outside an office isn't one of those.",
    ],
    philosophy: [
      "Kant said that a person must never be used only as a means. The Inspector wanted the other students to see what happens to leaders, and Arjun Kamble was what he used to show them.",
      "Foucault describes how punishment went from the public square into the prison, where it could be tidier. Now and again it comes back out. The shopkeeper's telephone is new.",
      "It's fair to ask whether a court can do anything about shame. Money doesn't undo a film. Saying clearly that it was wrong, in a judgment with his name on it, might do a little, and his father could put it up in the stall.",
    ],
    consequences: [
      "If he wins, a good many officers will begin to fill in the line.",
      "If he loses, they'll be careful in future, as advised.",
    ],
  },
});
