import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, fund and Act. The Convention, the Human Rights Act and the judgments cited are real. */
export const TEAGUE = shortCase({
  id: "teague", jurisdiction: "uk", court: "High Court of Justice, King's Bench Division, Administrative Court",
  title: "R (Teague) v Secretary of State for Transport", short: "Not his widow", number: "AC-2023-CDF-000164", heard: "November 2023",
  area: "Equality, family life, Acts of Parliament", minutes: 25, difficulty: "Demanding",
  question: "She lived with him for nineteen years and they had three children. He was lost at sea. Because they never married, the fund for seafarers' families won't pay. Can a judge do anything about an Act?",
  intro: [
    "The Seafarers' Families Act 1996 pays a monthly sum to help bring up the children of British seafarers who die at work. It's paid to the widow, the widower or, since 2005, the surviving civil partner.",
    "Danny Coyle was lost overboard from a supply ship in February 2022. He left Ffion Teague and three children aged fourteen, eleven and six. They'd talked about getting married. There'd always been something else to spend it on.",
    "The Act is perfectly clear. She isn't his widow. She says that it's the Act that's wrong.",
  ],
  names: { petitioner: "Ms Teague", respondent: "the Secretary of State", petitionerCounsel: "Ms Rhiannon Vaughan KC", respondentCounsel: "Mr Edmund Strake" },
  calls: { petitioner: "Counsel for Ms Teague", respondent: "Counsel for the minister", allow: "Claim allowed", part: "Claim allowed in part", dismiss: "Claim dismissed", judgment: "Approved judgment" },
  parties: [
    { name: "Ffion Teague", about: "Works in a school kitchen in Milford Haven." },
    { name: "Secretary of State for Transport", about: "Runs the fund. 211 families get money from it." },
  ],
  chronology: [
    { when: "1996", what: "The Act is passed." },
    { when: "2003", what: "Ms Teague and Mr Coyle start living together." },
    { when: "2018", what: "The Supreme Court decides McLaughlin. Officials at the department ask whether the Act needs changing." },
    { when: "9 February 2022", what: "Mr Coyle is lost at sea." },
    { when: "May 2022", what: "Her claim is refused." },
    { when: "March 2023", what: "She asks for judicial review." },
  ],
  documents: [
    doc("d1", "Seafarers' Families Act 1996, as amended", "Fictional statute", "In force", [
      "Section 2(1). Where a seafarer dies in the course of employment leaving a child under 18, the Secretary of State shall pay to the surviving spouse or civil partner a monthly sum in respect of each child.",
      "Section 2(3). In this Act spouse means a person who was lawfully married to the seafarer at the date of death.",
      "Section 2(5). The sum ceases to be payable in respect of a child who reaches 18 or ceases to live with the recipient.",
    ], { note: "This Act is invented for the case." }),
    doc("d2", "Decision letter", "Seafarers' Families Fund", "16 May 2022", [
      "I am very sorry for your loss.",
      "You have told us that you and Mr Coyle were not married. The Fund can only pay a spouse or civil partner. There is no discretion in the Act. I am sorry that I cannot give you a different answer.",
    ]),
    doc("d3", "Submission to ministers", "Department for Transport", "November 2018", [
      "Following McLaughlin there is a significant risk that section 2 is incompatible with Article 14. The Fund exists to support children and the children of unmarried parents are excluded.",
      "Extending the Fund would cost about £340,000 a year. Recommendation: amend at the next opportunity.",
      "Minister's note: Agree it looks wrong. No space in the programme. Revisit next year.",
    ], { note: "Disclosed in these proceedings" }),
    doc("d4", "Statement of Ffion Teague", "Claimant", "20 February 2023", [
      "We had a joint account and a joint mortgage. His name is on all three birth certificates. It was me the coastguard rang.",
      "Ieuan is six. He asked whether we'd have got the money if Dad had married me. I didn't know what to say to him.",
    ]),
    doc("d5", "Statement for the Secretary of State", "Deputy director, maritime", "1 September 2023", [
      "Marriage is a public commitment with legal consequences, and a bright line which can be applied quickly to a grieving family without intrusive questions.",
      "Ministers have kept the matter under active review since 2018.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "The money is for the children", "So much for each child, until they're eighteen, and it follows the child. {court}, nobody ever asked Ieuan whether he'd like his parents to get married.", "children|child|each child|ieuan|for the child*|purpose|until 18|not for her|upbringing", "The payment is for bringing up children. That makes the parents' marriage hard to justify as a test, and it needed dealing with."),
      arg("p2", "The Supreme Court has decided it already", "McLaughlin. A couple who'd been together for years, children, a contributory benefit and no wedding. They held that it couldn't be justified. I've looked for a difference and I can't find one.", "mclaughlin|already decided|same|supreme court|bound|indistinguishable|2018|precedent|follows", "McLaughlin is very close. It had to be followed or told apart."),
      arg("p3", "They knew", "In 2018 their own officials told them that it was wrong and what it would cost. The minister wrote that it looked wrong, and put it off. Steinfeld says that you can't put it off for ever.", "knew|2018|submission|officials|delay*|put off|steinfeld|five years|review|340|minister", "The department had known since 2018. Whether delay can be a justification had to be addressed."),
    ],
    respondent: [
      arg("r1", "A bright line is a kindness", "The fund pays within three weeks, because the only thing it asks for is a certificate. The alternative is an official asking a grieving woman who slept where.", "bright line|simple|certificate|quick*|certain*|intrusive|administrat*|easy|clear rule|questions|three weeks", "A simple rule has real advantages. It needed an answer."),
      arg("r2", "Marriage is a choice, and it means something", "People are free not to marry. Plenty don't, because they don't want what comes with it. Parliament is allowed to take marriage seriously.", "choice|choose|chose|marriage|commitment|free|legitimate|promote|status|respect|parliament allowed", "Supporting marriage is a legitimate aim and the couple had a choice. Both points had to be met."),
      arg("r3", "It's an Act of Parliament", "{court} can't pay her. {court} can't change a word of section 2. The most there can be is a declaration, and the minister already knows what it would say.", "act of parliament|parliament|cannot change|can't change|declaration|sovereign*|section 4|no power|strike|only", "The court can't alter the Act. What a judgment could achieve had to be explained."),
    ],
  },
  provisions: split("uk-art14 uk-art8 uk-hra4 sfa-2 uk-sca-29 uk-art10"),
  own: [{ id: "sfa-2", name: "Seafarers' Families Act, section 2", says: "When a seafarer dies at work, a monthly sum for each child is paid to the surviving spouse or civil partner. Spouse means someone who was lawfully married.", reality: "fictional" }],
  precedents: split("mclaughlin steinfeld jackson laker"),
  form: "written", examination: "The facts aren't in dispute. You may put five questions to the department and to Ms Teague.",
  people: [{ id: "dept", name: "Deputy director, maritime", who: "For the Secretary of State." }, { id: "ffion", name: "Ms Ffion Teague", who: "The claimant." }],
  questions: [
    ask("q1", "dept", "The review", "What has the active review since 2018 consisted of?", "It has been on the agenda of an official meeting four times. On each occasion it was carried forward.", "review|active|2018|consist*|done|what has"),
    ask("q2", "dept", "The line", "How would you tell whether an unmarried couple was genuine?", "Other funds ask for two years at the same address. The armed forces scheme has done it since 2005. I'm told that it takes them about a week longer.", "tell|genuine|unmarried|prove|how would|couple|other funds|other schemes"),
    ask("q3", "dept", "The numbers", "How many families have been turned away for this reason?", "Seventeen since 2018. There were thirty-one children.", "how many|turned away|refused|families|numbers|others"),
    ask("q4", "dept", "The numbers", "Is the fund short of money?", "No. It has a surplus of £6 million.", "short|money|surplus|afford|cost|fund"),
    ask("q5", "dept", "The line", "If they'd married a week before he sailed, would she have been paid?", "Yes, in full.", "week before|married the day|if they had|paid|last minute|short marriage"),
    ask("q6", "ffion", "The family", "Did you know about the rule?", "No. I don't think Danny did either. He used to say that the boat would see us right.", "know|knew|rule|aware|danny"),
    ask("q7", "ffion", "The family", "What would the money have been?", "It's £212 a month for each of them. I do evenings now as well.", "how much|money|worth|amount|difference|month"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms Vaughan, the Act defines spouse as a person who was lawfully married. Can I read it any other way?", "No, {court}, and I won't ask you to. There are limits to what reading can do, and that definition is one of them. I ask for a declaration under section 4.", "read|spouse|define*|other way|interpret*|meaning|lawfully married"),
      say("h2", "If I make a declaration, your client doesn't get a penny. What's the use of it?", "On the day, none. But nobody has ignored many of them, {court}. After McLaughlin the law was changed, and it was made to look back. She'd sooner have your declaration than another meeting.", "declaration|penny|use|point|not get|help her"),
    ],
    respondent: [
      say("h3", "Mr Strake, your minister wrote that it looked wrong. What's left to argue?", "What he wrote was a politician's first thought. What I defend is the line that Parliament drew. It's a matter of social policy, and courts usually give it room.", "looked wrong|minister|note|left to argue|what's left|defend"),
      say("h4", "The armed forces manage to pay unmarried partners. Why can't the merchant navy?", "They can, I accept, and it could be done here. The question is whether the Convention requires it. Lots of sensible things aren't compulsory.", "armed forces|army|others|manage|why can't|merchant"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms Vaughan, they could have got married. Nineteen years is a long time to put it off.", "children|not their choice|child*|no say|for the children|ieuan|same needs|mclaughlin|choice was|parents", "The children didn't choose. That was the heart of McLaughlin, and I don't think I can get away from it.", "I asked about her choice, and you've told me about her loss.", "I'd have thought that the children were your best point."),
      grill("What's Article 8 got to do with money from a fund?", "family life|respect|support*|ambit|within|family|mclaughlin|linked|one of the ways|connect*", "Because it's one of the ways that the State shows respect for family life. I remember the passage.", "You've said that it's discrimination. Article 14 needs another right to lean on. Which?", "It's a technical point, and I'd have been glad of some help with it."),
      grill("What exactly can I do for her?", "declaration|section 4|incompatible|can't strike|parliament|no power to|can't pay|change the law|remedial", "I can say that the Act is incompatible and hope that somebody's listening. It's an odd sort of power.", "You'd like me to put it right. I'm asking if I'm able to.", "Section 4, counsel. It's in the title of your claim."),
    ],
    respondent: [
      grill("Mr Strake, who's the money for?", "children|child|accept|family|household|widow|spouse|each child|parent|upbringing|concede", "For the children. So then, why does it matter what their parents signed?", "I asked who it was for and not who it's paid to.", "It says in respect of each child. You might have read it to me."),
      grill("How is this case different from McLaughlin?", "contribut*|fund|small*|occupation|different scheme|northern ireland|accept|hard|not very|close|narrow*|seafarer*|certificate", "It isn't very. I'm grateful to you for not pretending otherwise.", "You tell me that marriage matters. They told the Supreme Court that too.", "I couldn't find a difference, and I don't think you have either."),
      grill("Five years under active review. What's the difference between that and doing nothing?", "accept|priorit*|programme|legislative time|parliament|brexit|pandemic|unfortunate|no excuse|steinfeld|busy", "There were other things to do, and I daresay there were. Steinfeld isn't very patient with that.", "I didn't ask if it was difficult.", "I couldn't see the difference either."),
    ],
  },
  issues: [
    issue("i1", "Is this the kind of thing that Article 14 covers?", "article 14|article 8|covers|kind of|family life|discriminat*|within|engaged|apply|status|unmarried|differently",
      { core: "uk-art14 uk-art8", fine: "sfa-2", lead: "mclaughlin", also: "" }, "d1.1 d1.2 d2.2 d4.1",
      ["how it touches family life :: family life|article 8|respect|support*|family", "who's treated differently from whom :: married|unmarried|widow|civil partner*|compared|same position|differently"]),
    issue("i2", "Can the difference in treatment be justified?", "justif*|reason|fair|marriage|bright line|legitimate|proportion*|good enough|excuse|defend*",
      { core: "uk-art14", fine: "uk-art8 sfa-2", lead: "mclaughlin steinfeld", also: "" }, "d1.3 d3.1 d3.2 d3.3 d4.2 d5.1 d5.2 q1 q2 q3 q4 q5 q6 q7",
      ["that the money is for children :: child*|ieuan|each|upbringing|for them", "the case for a simple rule about marriage :: bright line|simple|certificate|marriage|commitment|quick*|choice", "how long the government has known :: 2018|knew|five years|review|delay*|officials|wait*"]),
    issue("i3", "What can a court do when it's the Act itself that's wrong?", "act itself|what can|declaration|parliament|strike|change the act|power|remed*|relief|court do|section 4",
      { core: "uk-hra4", fine: "uk-sca-29 sfa-2", lead: "", also: "jackson" }, "d1.2 d2.2 q3",
      ["that the court can't change the Act or strike it down :: can't|cannot|strike|parliament|no power|stays|in force|sovereign*", "what a declaration would do :: declaration|incompatible|parliament to|minister|change the law|tells"], { relief: true }),
  ],
  contradictions: [
    clash("d5.2", "q1", "The statement says that the matter has been under active review. It's been carried forward at four meetings."),
    clash("d5.1", "q2", "The department says that anything but a marriage certificate would mean intrusive questions. The armed forces ask for two years at one address."),
    clash("d5.1", "d3.3", "The department now defends the line. In 2018 its minister agreed that it looked wrong."),
    clash("d3.3", "q4", "Nothing was done for lack of room in the programme. It wasn't for lack of money: the fund has £6 million to spare."),
  ],
  remedies: [
    order("declare", "Make a declaration that section 2 is incompatible with Article 14 read with Article 8", "allow part", "is the strongest thing that this court can do about an Act"),
    order("children", "Limit the declaration to cases where there are children", "part allow", "stays close to what McLaughlin decided"),
    order("pay", "Order the fund to pay her", "", "would break the Act, which says plainly who can be paid"),
    order("strike", "Strike the words out of section 2", "", "is something no court in the United Kingdom can do"),
    order("criticise", "Make no declaration, but say that the minister should deal with it without more delay", "dismiss part", "leaves it to Parliament with a nudge"),
    order("nothing", "Dismiss the claim", "dismiss", "goes with finding that the difference is justified"),
  ],
  values: [
    { name: "treating children the same whoever their parents are", any: "child*|same|equal*|fair*|parents|unmarried|ieuan|family|discriminat*".split("|") },
    { name: "Parliament's right to decide who gets public money, and the place of marriage", any: "parliament|marriage|act|elected|policy|choice|commitment|law|money".split("|") },
  ],
  learning: {
    precedents: [
      { id: "mclaughlin", say: "Almost your case. Four of the five justices agreed, and Lord Hodge dissented, because he thought that a benefit earned by one partner's contributions could properly depend on marriage." },
      { id: "steinfeld", say: "Decided in the same summer. The government admitted that the law was unequal and asked for time. The Court thought that it had had enough." },
      { id: "jackson", say: "In the library to remind you where you are. An Act is an Act, however it came to be made, and nobody in this room can unmake it." },
    ],
    readings: {
      allow: "The payment is so much for each child, and it stops when the child leaves home. A child's needs don't change with a wedding. McLaughlin decides the point, the fund has money to spare, and five years of carrying it forward isn't a justification for anything. The court can't change the Act, but it can say that it's wrong.",
      part: "The declaration should go as far as this family and no further. Where there are children the exclusion can't be defended. Whether a partner without children should be paid is a different question that nobody has argued, and Parliament may still want to mark marriage in some way.",
      dismiss: "Marriage is a public promise with legal consequences, and a fund that pays grieving people in three weeks needs a line that it can apply in a minute. The couple were free to cross it. Courts should leave room in matters of social policy. And since Parliament alone can change the Act, a minister who already knows the problem should be left to answer for it there.",
    },
    history: [
      "English law used to be hard on the children of unmarried parents. Until 1926 they couldn't be made legitimate even if their parents married later, and it took until 1987 to remove most of what remained.",
      "The Human Rights Act was written as a compromise. Judges could say that an Act broke the Convention but they couldn't touch it. There have been a few dozen of these declarations since 2000, and nearly all of them have led to a change in the law.",
    ],
    philosophy: [
      "John Rawls asked people to imagine choosing the rules of society without knowing who they'd be in it. You wouldn't know if you'd be born to married parents. He thought that you'd choose rather carefully.",
      "Marriage has its defenders, and they aren't foolish. They say that a society which treats a promise and the lack of one as the same will get fewer promises. The trouble here is that the people who pay for it are fourteen, eleven and six.",
      "The judge's position is a peculiar one. It's possible to be sure that a law is unjust, to be told by an Act of Parliament that you may say so, and to send the claimant home with nothing but the sentence in which you said it.",
    ],
    consequences: [
      "If she wins, the Act stays exactly as it is until Parliament acts. She'll have a piece of paper, and the minister will have a problem with his name on it.",
      "If she loses, it goes back on the agenda of the same meeting.",
    ],
  },
});
