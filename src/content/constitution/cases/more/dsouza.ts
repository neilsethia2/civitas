import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, city and company. The law and the judgments cited are real. */
export const DSOUZA = shortCase({
  id: "dsouza", jurisdiction: "india", court: "High Court of Arunika at Vasantpur",
  title: "Lorna D'Souza v. State of Arunika and others", short: "Every face at the festival", number: "W.P. (C) No. 3391 of 2023", heard: "February 2024",
  area: "Privacy, police technology", minutes: 25, difficulty: "Demanding",
  question: "The police photographed four million faces at a festival and ran them all through a computer. They found eleven wanted men and nine lost children. Was it worth it, and was it legal?",
  intro: [
    "The Vasantpur river festival lasts nine days and brings in about four million people. In October 2023 the city police put up 640 cameras with software that could put a name to a face.",
    "It was a good week for the police. Eleven men wanted for serious crimes were arrested and nine lost children were given back to their parents. There were also 1,904 people who were stopped because the computer had taken them for somebody else.",
    "Lorna D'Souza, a retired headmistress of 68, was one of those. The computer thought that she was a pickpocket called Sheela. She isn't asking for an apology. She's asking what they've done with her photograph.",
  ],
  names: { petitioner: "Mrs. D'Souza", respondent: "the State", petitionerCounsel: "Mr. Arjun Pillai", respondentCounsel: "Ms. Kavita Menon, Government Pleader" },
  calls: { petitioner: "Counsel for Mrs. D'Souza", respondent: "Counsel for the State", allow: "Petition allowed", part: "Petition partly allowed", dismiss: "Petition dismissed", judgment: "JUDGMENT" },
  parties: [
    { name: "Lorna D'Souza", about: "Taught for forty years. Was held for three hours in a police tent." },
    { name: "State of Arunika", about: "Through the Commissioner of Police, Vasantpur." },
  ],
  chronology: [
    { when: "2016", what: "A stampede at the festival kills 23 people." },
    { when: "August 2023", what: "The police sign a contract with Drishti Analytics." },
    { when: "14 to 22 October 2023", what: "The festival." },
    { when: "17 October", what: "Mrs. D'Souza is stopped and held." },
    { when: "November", what: "She asks for her data. She's told that it's confidential." },
  ],
  documents: [
    doc("d1", "Order of the Commissioner of Police", "Vasantpur", "28 August 2023", [
      "In view of the large gathering expected, it is directed that facial recognition cameras be installed at all entry points and ghats for the safety of pilgrims.",
      "Images shall be matched against the database of wanted and missing persons. Images shall be retained as long as necessary.",
    ]),
    doc("d2", "Contract with Drishti Analytics, clause 14", "City Police and the company", "4 August 2023", [
      "The Company may retain and use anonymised images for the improvement of its products.",
      "Accuracy: not less than 80 per cent in conditions of good light.",
    ]),
    doc("d3", "Police press note", "Office of the Commissioner", "24 October 2023", [
      "The system scanned over 40 lakh faces. 11 wanted criminals were arrested and 9 missing children traced.",
      "The system worked without any inconvenience to the public.",
    ]),
    doc("d4", "Affidavit of Lorna D'Souza", "Petitioner", "4 December 2023", [
      "I say that two constables took me by the arm in front of several hundred people, among them three former pupils.",
      "I say that I was kept in a tent from 10.40 am to 1.35 pm, and that a young man held a telephone next to my face and said, \"Seventy-one per cent, sir.\"",
      "I say that I have asked three times whether my picture is still on their computer and that nobody will tell me.",
    ]),
    doc("d5", "Internal evaluation", "Special Branch", "November 2023", [
      "Alerts generated: 1,915. Correct: 11. Incorrect: 1,904. Of the nine children, six were found by volunteers at the lost persons booth and matched afterwards.",
      "Suggest threshold be raised to 90 per cent. Suggest also that a written policy be framed, as there is none.",
    ], { look: "typed", note: "Produced on the direction of the court" }),
  ],
  arguments: {
    petitioner: [
      arg("p1", "There's no law", "Puttaswamy says that the State needs a law before it goes into people's privacy. {court}, this was one page signed by a policeman. Nobody voted for it and nobody was told.", "no law|legislat*|sanction*|order of|policeman|one page|statute|act|backed by law|authori*|puttaswamy", "There's no statute behind this, only the Commissioner's order. It's the first question in Puttaswamy and it needed an answer."),
      arg("p2", "It was wrong one thousand nine hundred and four times", "For every criminal it found, it stopped a hundred and seventy-three people who weren't. If a constable had that record he'd be given a desk.", "1,904|1904|173|wrong|error*|false|accura*|mistake*|innocent|71|threshold|eighty|80", "The error rate was enormous. That had to be weighed."),
      arg("p3", "They kept the pictures, and gave them to a company", "As long as necessary. Nobody has said for what. And clause 14 lets the company use four million pilgrims to improve its products.", "kept|retain*|retention|company|clause 14|delete*|as long as|store*|data|how long|drishti|share*", "The images were kept without limit and could be used by a private company. That needed dealing with."),
    ],
    respondent: [
      arg("r1", "Twenty-three people died in 2016", "It's the biggest crowd in the State. A police force that doesn't use what's available to it would be blamed the next time, and rightly.", "2016|stampede|23|died|crowd|safety|safe|four million|public order|dangerous", "The crowd is dangerous and the aim is a good one. It had to be recognised."),
      arg("r2", "Nobody has privacy on a riverbank", "She was walking in front of four million people. Any constable could have looked at her. The camera did the same and then forgot.", "public place|public|riverbank|anyone could|constable|no privacy|seen|open|crowd|looked", "She was in a public place where anybody could see her. Whether that ends the matter had to be decided."),
      arg("r3", "Ask the nine mothers", "Nine children went home. I'm content to be judged on that, {court}.", "children|nine|mothers|missing|found|eleven|criminals|results|benefit*|worth", "The system did some good, and that had to be weighed along with how much of the good was really its own."),
    ],
  },
  provisions: split("in-21 in-14 in-226 in-19-1-d in-356"), own: [],
  precedents: split("puttaswamy modern-dental bhasin maneka kesavananda"),
  form: "written", examination: "You may direct the State to file further affidavits. Five questions, to the police and to the company.",
  people: [{ id: "commissioner", name: "Mr. Anil Bhosale, IPS", who: "Commissioner of Police, Vasantpur." }, { id: "drishti", name: "Ms. Tanvi Shah", who: "Chief technology officer, Drishti Analytics." }],
  questions: [
    ask("q1", "commissioner", "The images", "Are the four million images still held?", "Yes. They take up less room than one would think. We thought they might be useful for next year.", "still|held|kept|images|stored|deleted|where"),
    ask("q2", "commissioner", "The law", "Under what power did you make the order?", "Under my general powers to maintain order. I didn't think that a camera needed a separate law. We've had cameras for years.", "power|law|authority|legal|under what|statute"),
    ask("q3", "commissioner", "The mistakes", "What happened to the 1,904 people who were stopped by mistake?", "They were released. I don't have figures for how long it took. We didn't record it.", "mistake|1,904|wrong*|happened|released|stopped"),
    ask("q4", "commissioner", "The children", "How many of the nine children would have been found without the cameras?", "Six had been found already. Of the other three I can say that the cameras helped with two.", "children|without|nine|found|volunteers|six"),
    ask("q5", "drishti", "The system", "Could the system have run without keeping anyone's picture?", "Yes. It can compare and discard in under a second. The police asked us to switch that off.", "without keeping|discard|delete*|store|possible|retain*"),
    ask("q6", "drishti", "The system", "Is it equally accurate for everybody?", "No. It's less good with women and with darker skin. In our tests it was wrong about women twice as often as men.", "equal*|everybody|women|accura*|bias|same|who"),
    ask("q7", "drishti", "The company", "What have you done with the images?", "We used about 300,000 to train the next version. They were anonymised. I accept that a face is a hard thing to make anonymous.", "done|company|images|train*|use*|clause|you"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr. Pillai, should the police have no cameras at all next year?", "They can have all the cameras they like, {court}. A camera watches a crowd. This gave every one of four million people a name. If they want that, they can go to the Assembly and ask for it.", "no cameras|next year|at all|ban|police"),
      say("h2", "What harm came to the other four million, who never knew?", "None that they've noticed. That's why it matters. Nobody complains about a file that they've never been told of.", "harm|other|four million|never knew|what harm"),
    ],
    respondent: [
      say("h3", "Ms. Menon, as long as necessary. How long is that?", "I asked the same question when I got the brief. I don't have an answer that I'd be happy to give {court}. The State would accept a limit.", "how long|necessary|retain*|limit|keep"),
      say("h4", "Eleven right and nineteen hundred wrong. Would you call that a success?", "I'd call it a first year. The threshold was too low. Special Branch has said so itself, and it'll be raised.", "eleven|wrong|success|1,904|accura*|rate"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr. Pillai, she was in a crowd, in daylight, with her face uncovered. What was private?", "identity|name|file|record|kept|who she|not seen but|puttaswamy|database|anonym*|track*|matched|biometric", "Being seen is one thing and being identified and filed is another. I see that.", "I know that she was embarrassed. I asked what was private.", "I'd have thought that the answer was her name."),
      grill("Nine children were found. Would you tell their parents that it was unlawful?", "six|volunteers|booth|three|without storing|discard|could have|law first|same result|yes|less intrusive", "Most of them were found by volunteers, and the machine could have done the rest without keeping a picture. It's a fair reply.", "I notice that you haven't mentioned the children.", "You might at least have told me about the six."),
      grill("What should the law say, if there has to be one?", "delete*|time limit|retention|threshold|independent|judge|oversight|safeguard*|notice|wanted list|audit|serious crime|accuracy", "How long, how accurate and who checks. It'd fit on a page, and it'd be a better page than this one.", "You keep asking for a law. Tell me what you'd put in it.", "I'd have welcomed a few suggestions."),
    ],
    respondent: [
      grill("Ms. Menon, show me the law.", "general powers|police act|order|accept|no specific|concede|none|duty|maintain order|not needed|existing", "General powers and an order. I see. I'm not sure that they'll carry four million faces.", "I asked for the law and you've shown me the need.", "There isn't one, is there?"),
      grill("The machine could have thrown the pictures away at once. Why didn't it?", "next year|useful|switched off|accept|no good reason|investigat*|evidence|will delete|undertak*|concede", "Because somebody thought that they might come in handy. I appreciate your not making it sound better than that.", "That's why you scanned them. I asked why you kept them.", "Nobody has given me a reason."),
      grill("It's wrong about women twice as often. Did anyone tell the constables?", "no|accept|should have|not known|training|next time|threshold|regret*|verify|human check|unaware", "No. I thought not. They'd have been a little slower with her arm.", "I asked about the constables, and not the contract.", "I'll take that as a no."),
    ],
  },
  issues: [
    issue("i1", "Is a face in a public crowd protected by the right to privacy at all?", "privacy|face|public|protected|crowd|right at all|identif*|private|expect*",
      { core: "in-21", fine: "in-14", lead: "puttaswamy", also: "" }, "d1.1 d3.1 d4.1 d4.2",
      ["the difference between being seen and being identified :: seen|look*|identif*|name|match*|recogni*|known", "that it happened in a public place :: public|crowd|open|riverbank|street"]),
    issue("i2", "Was there a law behind it, and was it proportionate?", "law behind|proportion*|necessary|legal basis|authori*|justif*|excessive|order|statute|worth it|accurate|safeguard*",
      { core: "in-21 in-14", fine: "", lead: "puttaswamy modern-dental", also: "bhasin maneka" }, "d1.1 d1.2 d2.1 d2.2 d3.2 d5.1 d5.2 q1 q2 q3 q4 q5 q6",
      ["whether the Commissioner's order is enough :: order|law|statute|power*|legislat*|commissioner|authority", "what good it did and how often it was wrong :: eleven|1,904|nine|children|wrong|mistake*|error*|accura*", "whether the police could have done it without keeping the pictures :: keep*|kept|discard|delete*|retain*|store*|without"]),
    issue("i3", "What should happen to the pictures, and to next year's festival?", "pictures|images|delete*|next year|what should|order|direct*|relief|future|destroy",
      { core: "in-226", fine: "in-21", lead: "", also: "bhasin" }, "d4.3 d5.2 q1 q7",
      ["the four million images, and the company's copies :: delete*|destroy|images|pictures|company|copies|300,000", "what has to be in place before it's used again :: law|policy|rules|threshold|next year|before|again|safeguard*"], { relief: true }),
  ],
  contradictions: [
    clash("d3.2", "d5.1", "The press note says that nobody was inconvenienced. Special Branch counted 1,904 people who were stopped by mistake."),
    clash("d3.1", "q4", "The press note claims nine children. Six of them had already been found by volunteers."),
    clash("d1.2", "q5", "The order says that images would be kept as long as necessary. The company says that it was never necessary to keep them at all."),
    clash("d2.1", "q7", "The contract speaks of anonymised images. The company accepts that a face is hard to make anonymous."),
  ],
  remedies: [
    order("stop", "Forbid the use of facial recognition on crowds until there's a law that allows it", "allow", "follows if an order from the police isn't enough"),
    order("delete", "Order the police and the company to delete every image of a person who wasn't wanted or missing", "allow part", "deals with the part that nobody could explain"),
    order("conditions", "Allow it at the next festival on conditions: no storage, a higher threshold and a person to check each match", "part", "keeps the use and removes most of the harm"),
    order("policy", "Direct the State to publish a policy within three months", "allow part dismiss", "is what Special Branch itself recommended"),
    order("police", "Order the police to release the eleven men who were arrested", "", "isn't what anybody has asked, and it would be decided in their own cases"),
    order("nothing", "Dismiss the petition", "dismiss", "goes with finding that it was lawful, or near enough, in a public place"),
  ],
  values: [
    { name: "being able to walk through a crowd without being put on file", any: "privacy|private|watched|file|anonym*|free*|dignity|recorded|name|stranger*|left alone".split("|") },
    { name: "the safety of a very large crowd", any: "safe*|crowd|children|criminal*|stampede|protect*|police|lost|lives|find".split("|") },
  ],
  learning: {
    precedents: [
      { id: "puttaswamy", say: "Nine judges and not one dissent. Before it, lawyers for the government had argued in earnest that Indians had no constitutional right to privacy." },
      { id: "modern-dental", say: "Gives you the steps. The one about less intrusive ways is where the delete button comes in." },
      { id: "bhasin", say: "Not about faces, but it says that orders which limit people's rights have to be published. Nobody at the festival was told about these." },
    ],
    readings: {
      allow: "Puttaswamy asks for a law first, and a one-page order from the Commissioner isn't one. Even if it were, the system was wrong 1,904 times for every eleven that it was right, and it kept four million pictures for no reason that anyone can give. The police can go to the Assembly and make their case.",
      part: "The aim was good and the crowd is dangerous. A police force may use new tools to look for wanted men and lost children. What it can't do is keep everybody, or hand them to a company, or march a woman off at seventy-one per cent. Delete the pictures, raise the threshold, and let it be used again under conditions.",
      dismiss: "People at a festival are in public, and the police have always looked at faces in crowds. Their general powers cover keeping four million people safe, and a stampede killed twenty-three not long ago. Mrs. D'Souza was badly treated by two constables. That's a reason to train them, and the State has said that it will accept a limit on storage.",
    },
    history: [
      "In 1954 and again in 1962 the Supreme Court said that the Constitution didn't protect privacy as such. The second case was about policemen who used to knock on a man's door at night to check that he was in. It took until 2017 to put that right.",
      "India passed a law on digital personal data in August 2023, two months before this festival. It gives the State wide exemptions, and it hadn't been brought into force when the cameras went up.",
    ],
    philosophy: [
      "Michel Foucault thought that power had learned to work by watching. You don't need walls if people believe that they can be seen. Nobody at the festival believed it, because nobody had been told, and that's a slightly different worry.",
      "Helen Nissenbaum has a useful idea. Information comes with rules about where it may go. Your face belongs to the people who pass you in the street. When it turns up in a company's training set, something has been broken, even if nobody can point to a loss.",
      "On the other side there are two children who got home a little sooner. Most people would put up with a good deal for that. The court's question is whether they had to put up with all of this.",
    ],
    consequences: [
      "If she wins, next year's festival will go back to volunteers and a loudspeaker, unless the Assembly moves quickly.",
      "If she loses, the cameras will be at the railway station by spring.",
    ],
  },
});
