import { arg, ask, clash, doc, grill, issue, order, say, shortCase, split } from "../../write";

/** Fictional facts, people, tribunal and Act. The judgments cited are real. */
export const TOLLAND = shortCase({
  id: "tolland", jurisdiction: "uk", court: "High Court of Justice, King's Bench Division, Administrative Court",
  title: "R (Tolland Tenants' Union) v Lord Chancellor", short: "Three hundred and ninety pounds", number: "AC-2024-LON-001486", heard: "October 2024",
  area: "Access to justice, tribunal fees", minutes: 25, difficulty: "Steady",
  question: "Tenants with mould on the bedroom wall can take their landlord to a tribunal, if they can find £390 first. Can the government charge that much?",
  intro: [
    "The Housing Conditions Tribunal was set up in 2016 so that tenants could get repairs ordered without a lawyer. It was free. In April 2023 the Lord Chancellor made an order charging £390 to bring a case, in two parts.",
    "In the year before, 11,200 tenants brought cases. In the year after, 3,300 did. The damp hasn't got any better.",
    "A tenants' union from Tolland says that the fee is unlawful. The Lord Chancellor says that the Act lets him set fees, that there's help for the poorest, and that people who win get their money back.",
  ],
  names: { petitioner: "the tenants' union", respondent: "the Lord Chancellor", petitionerCounsel: "Ms Adwoa Mensah KC", respondentCounsel: "Mr Rupert Lyle KC" },
  calls: { petitioner: "Counsel for the union", respondent: "Counsel for the Lord Chancellor", allow: "Claim allowed", part: "Claim allowed in part", dismiss: "Claim dismissed", judgment: "Approved judgment" },
  parties: [
    { name: "Tolland Tenants' Union", about: "2,300 members, most of them in rented flats above shops." },
    { name: "Lord Chancellor", about: "The minister in charge of courts and tribunals in England and Wales." },
  ],
  chronology: [
    { when: "2016", what: "The Housing Conditions Act sets up the tribunal. No fee is charged." },
    { when: "December 2022", what: "The ministry publishes its impact assessment." },
    { when: "1 April 2023", what: "The Fees Order comes into force." },
    { when: "April 2024", what: "Cases are down by 71 per cent." },
    { when: "20 May 2024", what: "The claim is issued." },
  ],
  documents: [
    doc("d1", "Housing Conditions Act 2016, extracts", "Fictional statute", "In force", [
      "Section 1. There shall be a tribunal to which a tenant may apply for an order that a landlord carry out repairs necessary to make a dwelling fit to live in.",
      "Section 22(1). The Lord Chancellor may by order prescribe fees payable in respect of proceedings before the tribunal. (2) Before making an order the Lord Chancellor must have regard to the principle that access to the tribunal must not be denied.",
    ], { note: "This Act is invented for the case." }),
    doc("d2", "Impact assessment", "Ministry of Justice", "December 2022", [
      "The objectives are (a) to recover part of the cost of the tribunal from those who use it, (b) to encourage early settlement and (c) to deter weak claims.",
      "We expect volumes to fall by between 10 and 20 per cent.",
      "Full remission is available to households with a monthly income below £1,170 and savings below £3,000.",
    ]),
    doc("d3", "Tribunal statistics", "HM Courts and Tribunals Service", "May 2024", [
      "Applications received: 2022/23, 11,214. 2023/24, 3,260.",
      "Proportion of decided cases won by the tenant: 2022/23, 64%. 2023/24, 63%.",
      "Income from fees: £0.9m. Cost of collecting fees: £0.7m.",
    ], { look: "typed" }),
    doc("d4", "Statement of Kelly Marsh", "Care assistant", "2 May 2024", [
      "I take home £1,640 a month. My rent is £875. There's black mould in my son's room and he has an inhaler for it.",
      "I looked at the form and it said £160 to start and £230 before the hearing. The repair is probably worth two hundred pounds. I closed the laptop.",
    ]),
    doc("d5", "Statement of Philip Garrow", "Deputy director, tribunal policy", "30 August 2024", [
      "The fee is refunded by the landlord in any case where the tenant succeeds.",
      "The fall in volumes reflects a welcome move towards settling disputes without litigation.",
      "A household on Ms Marsh's income could meet the fee by reducing non-essential spending over a period of time.",
    ]),
  ],
  arguments: {
    petitioner: [
      arg("p1", "Seven thousand nine hundred people", "That's how many fewer came. They hadn't started losing. Two in three would've won before and two in three win now. {court}, the fee hasn't kept out the bad claims. It's kept out the poor ones.", "fell|fall|71|seven in ten|8,000|7,9|fewer|drop|64|63|same rate|weak claims|volumes|statistics|numbers", "Cases fell by about 71 per cent and the success rate didn't move. That had to be explained."),
      arg("p2", "£390 to get £200 of repairs", "No sensible person would do it. UNISON says a fee can block access without being impossible to pay, if it makes the case pointless.", "worth|200|pointless|futile|sensible|value|low value|mould|not worth|irrational|more than", "For many tenants the fee is more than the repair is worth. It needed an answer."),
      arg("p3", "The Act says that access mustn't be denied", "It's there in section 22. Parliament gave him a power to set fees with a condition attached, and he's kept the power and lost the condition.", "section 22|22(2)|condition|must not be denied|access|regard|parliament|power|limit", "The Act itself puts a limit on the power. The judgment had to say what it means."),
    ],
    respondent: [
      arg("r1", "Parliament said that he may charge", "This isn't a minister acting on his own. There's an Act, it says fees, and it was passed by people who knew what a fee was.", "parliament|act|may|prescribe|power|statut*|section 22|authori*|lawful|says fees", "The Act does allow fees. A ruling for the union had to explain why this one goes beyond it."),
      arg("r2", "The poorest don't pay", "Nobody on a low income pays a penny. Anyone who wins gets it back. {court} is being asked to strike down the fee for people who can find it.", "remission|refund*|poorest|low income|exempt*|back|help|1,170|waive*|winners", "There's help for the poorest and a refund for those who win. It had to be weighed."),
      arg("r3", "Somebody pays for tribunals", "It costs £14 million a year. If the people who use it pay nothing, everybody else pays all of it, including tenants whose landlords mend things.", "cost*|taxpayer*|14 million|pays for|users|contribution|money|funding|share|budget", "Tribunals cost money, and asking users to contribute is a fair aim. That had to be met."),
    ],
  },
  provisions: split("hca-22 hca-1 uk-sca-29 uk-sca-29a uk-psed"),
  own: [
    { id: "hca-1", name: "Housing Conditions Act, section 1", says: "There's a tribunal that a tenant may ask to order repairs needed to make a home fit to live in.", reality: "fictional" },
    { id: "hca-22", name: "Housing Conditions Act, section 22", says: "The Lord Chancellor may set fees by order, having regard to the principle that access to the tribunal must not be denied.", reality: "fictional" },
  ],
  precedents: split("unison witham laker jackson"),
  form: "written", examination: "There are no witnesses. The ministry has a duty to answer the court's questions fully, and the union can help with its members. You have five questions.",
  people: [{ id: "garrow", name: "Philip Garrow", who: "Deputy director, tribunal policy." }, { id: "union", name: "Tolland Tenants' Union", who: "The claimant. Surveyed its members." }],
  questions: [
    ask("q1", "garrow", "The fall", "What evidence is there that disputes are being settled without the tribunal?", "We don't collect figures on that. It was an inference from the fall in applications.", "evidence|settl*|without|figures|know|inference"),
    ask("q2", "garrow", "The fee", "How was the figure of £390 arrived at?", "It was set so as to recover a quarter of the cost if volumes fell by 15 per cent. It wasn't tested against what people earn.", "how|390|figure|arrived|set|calculated|why"),
    ask("q3", "garrow", "The help", "How many people got the fee waived last year?", "We'd expected about 4,000. It was 212. The form is eleven pages long.", "waive*|remission|how many|help|exempt*|granted"),
    ask("q4", "garrow", "The refund", "How often does a landlord actually pay the fee back?", "We don't track it. The tribunal can order it. Enforcing the order is a separate application, and there's a fee for that.", "refund*|pay back|landlord|back|how often|recover*"),
    ask("q5", "garrow", "The review", "What did the ministry do when cases fell by seven in ten?", "There was a submission in October 2023 recommending a review. Ministers decided to wait for a full year of data.", "review|when|fell|do|respond|react|october"),
    ask("q6", "union", "The members", "What did your survey find?", "We asked 640 people who'd had a problem bad enough to claim for. 71 had claimed. Of the rest, 412 said the fee was the main reason.", "survey|members|find|why|reason|asked"),
    ask("q7", "union", "The members", "Would a lower fee have been all right?", "We'd sooner there wasn't one. But nobody ever wrote to us about the old £50 that the council used to charge.", "lower|smaller|50|all right|acceptable|any fee"),
  ],
  hearing: {
    petitioner: [
      say("h1", "Ms Mensah, would any fee be unlawful?", "No, {court}. A fee that people can find and that bears some relation to what they're asking for would be fine. This one is more than most of the repairs.", "any fee|all fees|lawful|lower|how much"),
      say("h2", "Mrs Marsh could save up. Mr Garrow says so. What's wrong with that?", "It's her son's bedroom. She could go without things for a few months and he could go on breathing it. UNISON says that the question isn't whether she could manage but whether she could reasonably be expected to.", "save|marsh|afford|garrow|going without|reasonabl*"),
    ],
    respondent: [
      say("h3", "Mr Lyle, you expected a fall of 15 per cent and you got 71. At what point does the ministry think that something's gone wrong?", "It recommended a review in October, {court}, and ministers wanted a full year's figures. I understand why that sounds slow to somebody with a wet wall.", "71|15|expected|wrong|review|when|point"),
      say("h4", "If I find against you, must I undo it from the start and refund everyone?", "That's what happened in UNISON, and it cost a good deal. There's now a power to quash only for the future. Given that most of the fees were ordered back from landlords, I'd ask {court2} to use it.", "refund|undo|quash*|start|future|order|relief|29a"),
    ],
  },
  grilling: {
    petitioner: [
      grill("Ms Mensah, Parliament used the word fees. What did it expect him to charge, buttons?", "access|22(2)|condition|denied|limit|must not|reasonable|purpose|section 1|not at any price|proportion*", "A fee, but not at any price. And it said so in the next sentence. Good.", "I know that £390 is a lot. I asked what the Act allows.", "It was in subsection two, counsel."),
      grill("How do I know that it was the fee which kept people away?", "survey|412|71|immediately|same success|64|nothing else changed|timing|statistic*|sharp|straight after", "The timing, the survey, and the fact that the winners still win. That'll do for most purposes.", "You've given me the fall. I want the reason for it.", "There was a survey. You might have mentioned it."),
      grill("UNISON was about jobs and discrimination. Is a damp wall really the same?", "rule of law|rights|parliament gave|same principle|home|health|access|any right|worthless|child", "A right that you can't use isn't much of a right, whatever it's about. Yes.", "You say that it's important. Why is it the same in law?", "I'll work it out from the judgment."),
    ],
    respondent: [
      grill("Mr Lyle, 212 people got help when you'd expected four thousand. What does that tell me?", "form|eleven|accept|not claimed|could have|available|scheme exists|improve|take up|better publicised|concede", "That the help exists and hardly anybody finds it. I'm glad that you didn't tell me it was a success.", "That's what the scheme says. I asked what the number says.", "It tells me that the scheme doesn't work."),
      grill("The fee brings in £900,000 and costs £700,000 to collect. What's it for?", "deter*|settle*|early settlement|weak claims|contribution|principle|other aims|objectives|first year|set up", "So it isn't about the money after all. It's about making people think twice. I do see a difficulty with that.", "I didn't ask how much tribunals cost. I asked about this fee.", "I can't see what it's for either."),
      grill("Suppose I quash it. What happens to the people who never claimed?", "extend*|time|late|future|out of time|tribunal can|discretion|nothing|can't undo|prospective", "Perhaps the tribunal could let them in late. It's a better answer than nothing.", "I'm asking about the ones who shut the laptop, and not the ones who paid.", "Nobody seems to have thought about them."),
    ],
  },
  issues: [
    issue("i1", "Does the power to set fees allow one that keeps people from the tribunal?", "power|allow*|act|section 22|parliament|authori*|charge|fees at all|lawful|limit*|may set",
      { core: "hca-22", fine: "hca-1", lead: "unison witham", also: "laker" }, "d1.1 d1.2 d2.1",
      ["what the Act says about access :: access|22|denied|condition|section|principle", "that Parliament did allow fees :: may|prescribe|parliament|allow*|fees|power"]),
    issue("i2", "Does this fee in fact keep people out?", "keep* people out|in fact|deter*|afford*|put off|evidence|fell|fall|people away|effect|prevent*|block*|too high",
      { core: "hca-22", fine: "hca-1", lead: "unison", also: "witham" }, "d2.2 d2.3 d3.1 d3.2 d3.3 d4.1 d4.2 d5.1 d5.2 d5.3 q1 q2 q3 q4 q5 q6",
      ["the fall in cases :: 71|fell|fall|drop*|3,2|11,2|fewer|numbers", "whether the help for poorer tenants works :: remission|212|refund*|help|waive*|form|eleven", "the fee next to what a repair is worth :: 200|worth|repair*|value|mould|more than|income"]),
    issue("i3", "What should happen to the order, and to the fees already paid?", "order|quash|refund*|paid|relief|what should|already|back|remed*|future",
      { core: "uk-sca-29a", fine: "uk-sca-29 hca-22", lead: "", also: "unison" }, "q4 q7 d3.3",
      ["the money already paid :: refund*|repay|paid|back|900", "whether to undo it from the start or from now on :: start|beginning|future|from now|retrospective|always|suspend*|prospective"], { relief: true }),
  ],
  contradictions: [
    clash("d5.2", "q1", "The ministry says that the fall shows disputes being settled. It has no figures at all on settlements."),
    clash("d2.1", "d3.2", "The fee was meant to deter weak claims. The share that tenants win hasn't changed, so the weak ones weren't the ones deterred."),
    clash("d5.1", "q4", "The ministry says that winners get the fee refunded. It doesn't know how often that happens, and getting it costs another fee."),
    clash("d2.3", "q3", "The assessment relies on help for poorer households. It expected 4,000 and helped 212."),
  ],
  remedies: [
    order("quash", "Quash the Fees Order from the day it was made", "allow", "follows if it was never lawful, as in UNISON"),
    order("refund", "Declare that fees already paid must be refunded", "allow", "follows from quashing it from the start"),
    order("future", "Quash the order for the future only", "part", "stops the fee without unpicking the past"),
    order("review", "Declare that the minister must look again at the fee in the light of the fall in cases", "part", "leaves the figure to him and the law to the court"),
    order("figure", "Set the fee at £50", "", "has the judge choosing a price, which is for the minister and Parliament"),
    order("nothing", "Dismiss the claim", "dismiss", "goes with finding that the fee is within the power"),
  ],
  values: [
    { name: "everyone being able to use the law, whatever they earn", any: "access|justice|poor|everyone|law|rights|afford|tenant*|equal*|court*".split("|") },
    { name: "sharing the cost of courts fairly and sensibly", any: "cost*|taxpayer*|money|pay|contribut*|fund*|public|share|budget|expens*".split("|") },
  ],
  learning: {
    precedents: [
      { id: "unison", say: "The case that this one is modelled on. Lord Reed explained why it matters to people who never go near a court: landlords behave better when tenants can sue." },
      { id: "witham", say: "Twenty years older and written in the same spirit. The Lord Chancellor lost that one too." },
      { id: "laker", say: "Helpful on the general idea that a minister can't use a power in an Act to defeat what the Act is for." },
    ],
    readings: {
      allow: "Section 22 allows fees and says in the next breath that access mustn't be denied. Cases fell by seven in ten at once, the success rate stayed the same, and four thousand people who should have been helped weren't. That's a fee that keeps people out. An order that the Act never allowed was never an order.",
      part: "A fee isn't unlawful in itself, and the ministry was entitled to see how it worked. But by October 2023 it knew that it wasn't working and did nothing. The order has to go from now on. Undoing eighteen months of payments, many of them ordered back from landlords, would cost more than it would mend.",
      dismiss: "Parliament gave the power in plain words and told the Lord Chancellor to have regard to access, which he did. The poorest are exempt and winners get their money back. A fall in numbers may have many causes. What a tribunal should cost is a question about public money, and it's his to answer to the Commons.",
    },
    history: [
      "Magna Carta has a line about this. To no one will we sell right or justice, King John promised in 1215. People have been arguing ever since over whether a fee counts as selling.",
      "English courts lived on fees for centuries, and clerks did very well out of it. Dickens wrote Bleak House about what happens to ordinary people when going to law costs more than the thing that they're fighting for.",
    ],
    philosophy: [
      "Lon Fuller thought that law was a bargain between rulers and ruled: we'll follow the rules if you'll stick to them as well. A landlord's duty to mend a roof is a rule. If nobody can make him, it's more of a suggestion.",
      "There's a fair reply. Everything the State provides is rationed somehow, by price, by queue or by form. A free tribunal with a two-year wait isn't obviously kinder than one with a fee.",
      "The judge isn't asked to choose between them. Parliament chose, in a subsection, and the question is whether the minister noticed.",
    ],
    consequences: [
      "If the union wins, the ministry has to find another way to pay, and some of the eight thousand may still be able to claim.",
      "If it loses, a right can be kept on the books and priced out of reach, and nobody has to vote to remove it.",
    ],
  },
});
