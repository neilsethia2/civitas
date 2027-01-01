import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people and council. The law and the judgments cited are real. */
export const FENWICK = shortCase({
  id: "fenwick", jurisdiction: "uk", court: "High Court of Justice, King's Bench Division, Administrative Court",
  title: "R (Pocock) v Fenwick Borough Council", short: "Five libraries", number: "AC-2023-LDS-000318", heard: "March 2024",
  area: "Consultation, equality, local government", minutes: 25, difficulty: "Steady",
  question: "A council asked people what they thought about closing five libraries after it had already given notice on the buildings. Was anybody really being asked?",
  intro: [
    "Fenwick has nine libraries and a hole of £14 million in its budget. In September 2023 it asked the public what they thought of a plan to close five of them. 3,870 people answered. Ninety-one per cent were against it.",
    "In December the cabinet voted to close all five. It came out afterwards that the council had given notice on two of the leases in August.",
    "Jean Pocock is 79 and can't manage the bus. Her library is four minutes from her door, and it's where she goes to be warm.",
  ],
  names: { petitioner: "Mrs Pocock", respondent: "the council", petitionerCounsel: "Mr Tobias Renn", respondentCounsel: "Ms Gillian Hart KC" },
  calls: { petitioner: "Counsel for Mrs Pocock", respondent: "Counsel for the council", allow: "Claim allowed", part: "Claim allowed in part", dismiss: "Claim dismissed", judgment: "Approved judgment" },
  parties: [
    { name: "Jean Pocock", about: "Retired telephonist. Has had a ticket at Cattle Market Library since 1952." },
    { name: "Fenwick Borough Council", about: "Has to set a balanced budget by law. Spends 71p of every pound on social care." },
  ],
  chronology: [
    { when: "4 August 2023", what: "The council gives notice on the leases at Cattle Market and Dunmore Road." },
    { when: "11 September to 20 October", what: "The consultation." },
    { when: "28 November", what: "Officers publish their report." },
    { when: "12 December", what: "The cabinet votes, seven to two, to close five libraries." },
    { when: "9 January 2024", what: "Mrs Pocock brings her claim." },
  ],
  documents: [
    doc("d1", "Have Your Say: the future of our libraries", "Consultation leaflet", "September 2023", [
      "We have to save £14 million. Sadly there is no alternative to reducing the number of libraries from nine to four.",
      "No decision has been taken. Your views will help us to shape the plan.",
      "Question 3. Which of the following would help you most if your library closed? (a) a longer loan period (b) e-books (c) a mobile library visiting monthly.",
    ]),
    doc("d2", "Report to cabinet", "Director of Communities", "28 November 2023", [
      "3,870 responses were received, of which 91% opposed the closures. A petition of 6,200 signatures was also received.",
      "Other options considered by officers in the spring were shorter hours at all nine sites (saving £610,000), and transfer to community trusts (saving £480,000). These were not taken forward. Closing five sites saves £840,000.",
      "Equality: an impact assessment is at Appendix K. Older and disabled residents may be affected. Mitigation: e-books.",
    ]),
    doc("d3", "Appendix K, equality impact assessment", "Communities department", "24 November 2023", [
      "Age: some impact. Disability: some impact. Overall: LOW.",
      "Data on the age of library users is held but was not analysed in the time available.",
    ], { look: "typed" }),
    doc("d4", "Email from the property team", "To the director of communities", "3 August 2023", [
      "Landlord at Cattle Mkt needs six months so if you want to be out by Feb we have to serve notice tomorrow. OK to go?",
      "Reply: Yes go. Keep it quiet till after the consultation.",
    ], { look: "screen", note: "Disclosed in these proceedings" }),
    doc("d5", "Statement of Jean Pocock", "Claimant", "8 January 2024", [
      "I don't have a computer. I wouldn't know what to do with an e-book. I go in every morning at ten and read the paper and talk to Maureen.",
      "I filled in the form. There wasn't a box for don't close it.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "They'd already handed in the keys", "Notice on the leases in August, questions in September. Keep it quiet, the director wrote. {court}, you can't help to shape a plan that's already been posted to the landlord.", "lease*|notice|august|already|keep it quiet|made up|closed mind|formative|predetermin*|before", "The council served notice before it asked anybody. A ruling for the council had to explain that."),
      arg("p2", "They said there was no alternative, and there were two", "Shorter hours would have saved three quarters as much and kept all nine open. Nobody was told. That's Moseley to the letter.", "no alternative|alternatives|options|shorter hours|610|trust*|moseley|not told|other ways", "The leaflet said that there was no alternative. The council's own report lists two. It had to be dealt with."),
      arg("p3", "Low", "They had the ages of every borrower on a computer and didn't look. Then they wrote low. Mrs Pocock can't see an e-book that she hasn't got.", "low|equality|data|not analysed|age|older|disab*|e-book*|ebook*|appendix|assessment|elderly", "The equality assessment was thin and ignored data the council held. That needed an answer."),
    ],
    respondent: [
      arg("r1", "Somebody has to add up", "Seventy-one pence in the pound goes on people who can't wash or feed themselves. Every pound for a library comes from there. Councillors were elected to make that choice and judges weren't.", "budget|money|14 million|social care|elected|councillors|choice|afford|savings|balanced|cost*", "The council has to balance its budget, and that's a political choice. It had to be given weight."),
      arg("r2", "Consultations don't have to be perfect", "Nearly four thousand people answered and every councillor knew what they'd said. The court steps in when something has gone badly wrong, and not when a leaflet might have been better written.", "perfect|brompton|badly wrong|3,870|four thousand|responses|knew|listened|high bar|flaws|imperfect", "The law doesn't ask for perfection, and the council did know what people thought. That needed meeting."),
      arg("r3", "It would have come out the same", "The cabinet had the options in front of it in the report. It chose the one that saved most. Do it all again and it'll choose it again, with less money left.", "same|highly likely|31|no difference|again|would have|outcome|in front of|cabinet knew|anyway", "The Act says relief must be refused if the result would very likely have been the same. It had to be considered."),
    ],
  },
  provisions: split("uk-psed uk-sca-31 uk-sca-29 uk-sca-29a uk-art10"), own: [],
  precedents: split("moseley bracking brompton keyser"),
  form: "written", examination: "Judicial review is done on paper, but the council has to be open with the court. You can ask it five questions, and ask Mrs Pocock too.",
  people: [{ id: "director", name: "Marcus Thule", who: "Director of communities at the council." }, { id: "jean", name: "Mrs Jean Pocock", who: "The claimant." }],
  questions: [
    ask("q1", "director", "The leases", "Could the notices on the leases have been withdrawn?", "With the landlord's agreement. We did ask, in October, informally. He said that he had someone interested.", "lease*|notice*|withdraw*|undo|cancel*"),
    ask("q2", "director", "The leases", "Were councillors told about the leases before they voted?", "Not in the report. The leader knew. I believe that two of the cabinet found out from the newspaper in January.", "councillors|cabinet|told|knew|leases|before they voted"),
    ask("q3", "director", "The options", "Why didn't the leaflet mention the other options?", "We thought it would confuse people. And we'd ruled them out.", "why|options|leaflet|mention|alternatives|shorter hours"),
    ask("q4", "director", "The saving", "Is the saving of £840,000 after everything's paid?", "Before redundancy and the cost of the leases. In the first year it's nearer to £390,000.", "saving*|840|after|cost*|net|true|money"),
    ask("q5", "director", "Equality", "What does the data on borrowers' ages show?", "I've had it run since the claim was issued. At Cattle Market 58 per cent of visits are by people over 70.", "age*|data|borrowers|show|older|how many"),
    ask("q6", "director", "The responses", "Did the plan change in any way because of what people said?", "The mobile library will come every two weeks and not every month.", "change*|because|responses|result|difference|what people said"),
    ask("q7", "jean", "The library", "How would you get to the next nearest library?", "Two buses and a hill. I did it once, to see. I was out from nine until half past three.", "next|nearest|get to|bus*|travel|how would"),
    ask("q8", "jean", "The library", "What would shorter hours have meant for you?", "I'd have gone at eleven.", "shorter hours|hours|instead|mean*|option"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Mr Renn, if I send this back, won't they just do it again properly and close them in June?", "They may, {court}. They'd have to do it knowing that most of the people who use Cattle Market are over seventy, and having told them about the shorter hours. Councillors do sometimes change their minds when they know things.", "again|send back|june|properly|same|what's the point"),
      say("h2", "Is every early step fatal? A careful council plans ahead.", "Planning ahead is fine. Getting quotes is fine. Serving notice and writing keep it quiet isn't a plan, it's a secret.", "early|plan*|fatal|ahead|careful|prepar*"),
    ],
    respondent: [
      say("h3", "Ms Hart, no decision has been taken. Was that true?", "As to seven of the nine buildings, yes. As to two of them, {court}, I can't put my hand on my heart. I'd say that the cabinet was still free to keep the libraries and find another building.", "true|no decision|leaflet|statement|honest"),
      say("h4", "Why should I think that the result would have been the same?", "Because all the figures were in the report. What was missing from the leaflet wasn't missing from the meeting. Seven councillors had it in front of them and voted for the bigger saving.", "same|result|highly likely|difference|why should|anyway"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Mr Renn, where does the law say that a council has to consult about libraries at all?", "once|chose|choose*|embark*|if you|having decided|moseley|must be fair|volunt*|when it does|properly", "So nobody made them do it, but once they did it had to be a real one. That's right, I think.", "You've told me it was done badly. I asked whether it had to be done.", "The point is that they chose to, counsel."),
      grill("The equality assessment exists. It's three pages and it says low. Isn't that due regard?", "data|not analysed|substance|real|bracking|know*|58|over seventy|older|tick|box|open mind|effect", "A page that says low isn't the same as looking. They had the figures and left them in the drawer.", "I know that you don't like the word. What should they have done?", "Bracking would have helped you there."),
      grill("If the council is £14 million short, what good will a judgment do your client?", "options|shorter hours|decide again|informed|properly|fresh|reconsider|right to be|trust|chance|listen*", "A decision made by people who knew what they were doing. It isn't a library, but it's something.", "That's why it's unlawful. I asked what good it does her.", "I hope somebody's told her that."),
    ],
    respondent: [
      grill("Ms Hart, read me the director's reply on the third of August.", "keep it quiet|accept|unfortunate|regret*|yes go|concede|two|leases|should not|wrong|cabinet still", "Keep it quiet till after the consultation. Thank you. Now tell me why it doesn't sink you.", "I was hoping that you'd read it out.", "I've read it myself, several times."),
      grill("The leaflet says that there's no alternative. The report lists two. Which is it?", "report|cabinet|ruled out|rejected|not viable|less|saving|accept|could have|councillors knew|better worded", "So they'd been thought of and rejected, and the public wasn't told. That was the trouble in Moseley.", "You're telling me they were poor alternatives. They were still alternatives.", "It's both, and that's your difficulty."),
      grill("How can I be sure that they'd do the same again?", "figures|report|vote|seven|saving|budget|nothing new|largest|highly likely|already knew|same councillors", "Same people, same sums and the same hole in the budget. It's a fair bet. I have to decide if it's highly likely.", "That's about money. I asked about their minds.", "I can't be sure. I don't think you can either."),
    ],
  },
  issues: [
    issue("i1", "Was the consultation fair?", "consult*|fair|asked|leaflet|already decided|made up|formative|sham|genuine|real consultation|mind|listen*",
      { core: "uk-sca-29", fine: "uk-psed uk-sca-31", lead: "moseley brompton", also: "" }, "d1.1 d1.2 d1.3 d2.1 d2.2 d4.1 d4.2 d5.2 q1 q2 q3 q6",
      ["whether the council's mind was made up :: lease*|notice|already|august|made up|mind|quiet|decided", "what people weren't told about other options :: option*|alternative*|shorter hours|trust*|no alternative|not told", "that it doesn't have to be perfect :: perfect|badly wrong|responses|3,870|flaw*|mistake*|serious"]),
    issue("i2", "Did the council give proper thought to older and disabled people?", "equality|older|disab*|age|due regard|149|elderly|impact|proper thought|discriminat*|assessment",
      { core: "uk-psed", fine: "uk-sca-29", lead: "bracking", also: "" }, "d2.3 d3.1 d3.2 d5.1 q5 q7",
      ["what the council knew and didn't look at :: data|analys*|figures|held|looked|58|ages", "what the closures would mean for them :: bus*|seventy|70|e-book*|computer|mrs pocock|walk|warm|impact"]),
    issue("i3", "Would it have come out the same, and what order should follow?", "same|order|relief|quash|what should|difference|highly likely|again|remed*|outcome|send back",
      { core: "uk-sca-31", fine: "uk-sca-29 uk-sca-29a", lead: "", also: "moseley" }, "d2.2 q2 q4 q8",
      ["how likely the same result was :: likely|same|would have|cabinet|vote*|seven|different", "what happens to the five libraries now :: open|close*|again|fresh|consult again|all five|two|reconsider"], { relief: true }),
  ],
  contradictions: [
    clash("d1.2", "d4.1", "The leaflet says that no decision has been taken. Notice had been served on two leases a month before."),
    clash("d1.1", "d2.2", "The leaflet says that there's no alternative. The officers had costed two."),
    clash("d3.1", "q5", "The assessment calls the impact low. Once somebody looked, 58 per cent of visits at Cattle Market were by people over seventy."),
    clash("d2.2", "q4", "The report says that closing five sites saves £840,000. In the first year it's less than half that, which is under the figure for shorter hours."),
  ],
  remedies: [
    order("quash", "Quash the decision, so that the council has to consult again and decide afresh", "allow part", "is the usual order when a consultation was unfair"),
    order("two", "Quash the decision for Cattle Market and Dunmore Road only", "part", "fits if the secret about the leases was what spoiled it"),
    order("declare", "Declare that the council breached its equality duty", "allow part", "says what went wrong with Appendix K"),
    order("open", "Order the council to keep all nine libraries open for good", "", "decides how the council should spend its money, which isn't for a court"),
    order("budget", "Order the council to cut something else", "", "has the judge writing the budget"),
    order("nothing", "Dismiss the claim", "dismiss", "goes with finding that it was fair enough, or that the result would have been the same"),
  ],
  values: [
    { name: "people's right to be listened to before something is taken away", any: "listen*|asked|heard|fair*|honest*|respect|say|old*|consult*|trust".split("|") },
    { name: "a council's duty to make hard choices with too little money", any: "money|budget|choice*|elected|council*|social care|afford|saving*|difficult|cuts".split("|") },
  ],
  learning: {
    precedents: [
      { id: "moseley", say: "The Supreme Court had never ruled on consultation before this. Notice that the council in that case lost over one sentence that suggested there was no choice." },
      { id: "bracking", say: "The best known case on the equality duty. The minister made the decision again afterwards, with better information, and it came out the same way." },
      { id: "brompton", say: "A useful reminder for anyone who thinks that a bad leaflet is enough." },
    ],
    readings: {
      allow: "The council told the public that nothing had been decided when it had served notice on two buildings, and that there was no alternative when it had costed two. It had figures on the ages of its borrowers and didn't look at them. Any one of those might be forgiven. Together they aren't a consultation.",
      part: "The leases spoiled the consultation on two libraries. On the other three the council's mind was open and the cabinet had all the options in its report. The equality assessment was poor, and a declaration says so without undoing a budget for the whole borough.",
      dismiss: "Nearly four thousand people replied and every councillor knew what they thought. The cabinet had the other options and the costs in front of it. Consultation isn't a vote. The same seven councillors with the same hole to fill would very likely do the same again, and Parliament has said what a court must do in that case.",
    },
    history: [
      "The rules about consultation started as one barrister's argument. In 1985 Stephen Sedley, who was acting for parents fighting school closures in Brent, suggested four things that a fair consultation needs. The judge agreed. It took the highest court another twenty-nine years to say so.",
      "Free public libraries came from an Act of 1850. Its opponents in the Commons said that working people would only use them to get excited about politics. Mrs Pocock mostly reads the paper.",
    ],
    philosophy: [
      "Edmund Burke told the voters of Bristol that he owed them his judgment and not his obedience. Councillors who vote against ninety-one per cent of the replies are in good company, as long as they've used their judgment.",
      "Jürgen Habermas would ask a harder question. He thinks that a decision is fair only if the people affected could have taken part in the argument. Nobody can argue for shorter hours if they haven't been told that it's possible.",
      "The court keeps out of whether five libraries matter more than a care home. It asks if the people were told the truth when they were asked. That's a small thing to insist on, and it's surprising how often it decides the case.",
    ],
    consequences: [
      "If she wins, the council spends the spring asking again, and it may close them anyway. Somebody will have to say out loud why.",
      "If she loses, councils will learn that it's safest to put the awkward facts in the report and leave them out of the leaflet.",
    ],
  },
});
