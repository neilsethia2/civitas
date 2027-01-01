import type { Review, Source } from "../../types";
import type { Jurisdiction, Precedent, Provision } from "../types";

/** Real law only. Each record was looked up on the date shown. None has been approved by a second person yet. */
const checked: Review = { status: "source-checked", checkedOn: "2027-01-01", checkedBy: "Claude", approvedBy: null };
const at = (title: string, url: string, kind: Source["kind"] = "primary"): Source => ({ title, url, kind });

export const JURISDICTIONS: Record<Jurisdiction, { name: string; how: string; lord: boolean }> = {
  india: { name: "India", how: "A High Court can strike down a law or an order that breaches fundamental rights, and can write its own directions to put things right.", lord: true },
  uk: { name: "United Kingdom", how: "The court can quash what a minister does. It cannot touch an Act of Parliament, and everybody in the room knows it.", lord: true },
  us: { name: "United States", how: "A federal trial judge hears the witnesses, finds the facts, and measures what a public body did against the Constitution.", lord: false },
};

const COI: Record<string, string> = {
  "14": "https://www.constitutionofindia.net/articles/article-14-equality-before-Law",
  "19": "https://www.constitutionofindia.net/articles/article-19/",
  "21": "https://www.constitutionofindia.net/?p=710",
  "226": "https://www.constitutionofindia.net/articles/article-226/",
  "356": "https://www.constitutionofindia.net/articles/article-356-provisions-in-case-of-failure-of-constitutional-machinery-in-state/",
};
const coi = (n: string) => at(`constitutionofindia.net, Article ${n}`, COI[n]!, "secondary");
const SCA = at("legislation.gov.uk, Senior Courts Act 1981, section 31", "https://www.legislation.gov.uk/ukpga/1981/54/section/31");
const RULES = at("Legitquest, text of the 2017 Rules", "https://www.legitquest.com/act/temporary-suspension-of-telecom-services-public-emergency-or-public-safety-rules-2017/9F11", "secondary");

export const FIRST_PROVISIONS: Provision[] = [
  // India
  { id: "in-14", name: "Article 14", says: "The State must not deny anyone equality before the law or the equal protection of the laws.", reality: "real", source: coi("14") },
  { id: "in-19-1-a", name: "Article 19(1)(a)", says: "All citizens have the right to freedom of speech and expression.", reality: "real", source: coi("19") },
  { id: "in-19-1-g", name: "Article 19(1)(g)", says: "All citizens have the right to practise any profession, or to carry on any occupation, trade or business.", reality: "real", source: coi("19") },
  { id: "in-19-2", name: "Article 19(2)", says: "The State may by law place reasonable restrictions on speech, but only for the reasons listed. Public order and incitement to an offence are two of them.", reality: "real", source: coi("19") },
  { id: "in-19-6", name: "Article 19(6)", says: "The State may by law place reasonable restrictions on trade and occupation in the interests of the general public.", reality: "real", source: coi("19") },
  { id: "in-21", name: "Article 21", says: "No one may be deprived of life or personal liberty except by procedure established by law.", reality: "real", source: coi("21") },
  { id: "in-226", name: "Article 226", says: "Every High Court may issue directions, orders and writs to any government within its territory, to enforce fundamental rights and for any other purpose.", reality: "real", source: coi("226") },
  { id: "in-356", name: "Article 356", says: "If the government of a State cannot be carried on under the Constitution, the President may take over its functions.", reality: "real", source: coi("356") },
  { id: "in-tel-5", name: "Telegraph Act 1885, section 5(2)", says: "On a public emergency, or in the interest of public safety, the government may stop messages if satisfied that it is necessary or expedient for reasons such as public order. The reasons must be recorded in writing.", reality: "real", source: RULES },
  { id: "in-rule-2", name: "Suspension Rules 2017, rule 2(1) and (2)", says: "Only the Home Secretary of the Union or the State may order a suspension. The order must contain reasons, and a copy must go to the Review Committee by the next working day.", reality: "real", source: RULES },
  { id: "in-rule-2a", name: "Suspension Rules 2017, rule 2(2A)", says: "Added in November 2020. No suspension order may be in operation for more than fifteen days.", reality: "real", source: at("Department of Telecommunications, Amendment Rules 2020", "https://dot.gov.in/sites/default/files/2020_11_11%20PEPS%20AS.pdf") },
  { id: "in-rule-6", name: "Suspension Rules 2017, rule 2(5) and (6)", says: "A Review Committee must meet within five working days of an order and record whether it complies with section 5(2) of the Telegraph Act.", reality: "real", source: RULES },
  // United Kingdom
  { id: "uk-sca-31", name: "Senior Courts Act 1981, section 31(2A)", says: "The court must refuse relief if it appears highly likely that the outcome for the claimant would not have been substantially different had the conduct complained of not occurred.", reality: "real", source: SCA },
  { id: "uk-sca-29a", name: "Senior Courts Act 1981, section 29A", says: "Added in 2022. A quashing order may be suspended until a date the court sets, or may operate only for the future.", reality: "real", source: at("legislation.gov.uk, Senior Courts Act 1981, section 29A", "https://www.legislation.gov.uk/ukpga/1981/54/section/29A") },
  { id: "uk-sca-29", name: "Senior Courts Act 1981, sections 29 and 31", says: "On an application for judicial review the High Court may make mandatory, prohibiting and quashing orders, and may grant a declaration or an injunction.", reality: "real", source: SCA },
  // United States
  { id: "us-1a", name: "First Amendment", says: "Government may make no law abridging the freedom of speech, or the right of the people peaceably to assemble and to petition for a redress of grievances.", reality: "real", source: at("Cornell LII, schools and free speech", "https://www.law.cornell.edu/constitution-conan/amendment-1/freedom-of-speech-and-the-role-of-the-government-government-as-educator") },
  { id: "us-14a", name: "Fourteenth Amendment", says: "No State may deprive any person of liberty without due process of law. It is the route by which the First Amendment binds States and their school districts.", reality: "real", source: at("Cornell LII, 319 U.S. 624, applying it to school boards", "https://www.law.cornell.edu/supremecourt/text/319/624") },
  { id: "us-1983", name: "42 U.S.C. section 1983", says: "A person who, acting under color of state law, deprives someone of a right secured by the Constitution is liable to that person in an action at law or suit in equity.", reality: "real", source: at("Cornell LII, 42 U.S.C. 1983", "https://www.law.cornell.edu/uscode/text/42/1983") },
  { id: "us-2a", name: "Fourth Amendment", says: "The people are to be secure against unreasonable searches and seizures.", reality: "real", source: at("Cornell LII, Fourth Amendment", "https://www.law.cornell.edu/wex/fourth_amendment", "secondary") },
];

export const FIRST_PRECEDENTS: Precedent[] = [
  // ---------------------------------------------------------------- India
  {
    id: "bhasin", name: "Anuradha Bhasin v. Union of India", cite: "(2020) 3 SCC 637", court: "Supreme Court of India", year: 2020,
    facts: "Communications in Jammu and Kashmir were shut down in August 2019. A newspaper editor said she could not publish. The government did not produce all of its orders.",
    held: "Speech and trade carried on over the internet are protected by Articles 19(1)(a) and 19(1)(g). Suspending the internet indefinitely is not permitted. Every order must be published, must be proportionate, and must be reviewed at short intervals. The Court did not strike the orders down. It sent them back to be reviewed.",
    source: at("Supreme Court of India, judgment of 10 January 2020", "https://api.sci.gov.in/supremecourt/2019/28817/28817_2019_2_1501_19350_Judgement_10-Jan-2020.pdf"), review: checked,
    stands: [["proportion*", "necess*", "least restrictive", "less restrictive", "publish*", "publication", "review*", "indefinite*", "temporary"], ["internet", "suspen*", "shutdown*", "order", "orders", "online"]],
    really: "It stands for two things: shutdown orders must be published and reviewed, and they must be proportionate in area and in time.",
  },
  {
    id: "fmp", name: "Foundation for Media Professionals v. Union Territory of Jammu and Kashmir", cite: "(2020) 5 SCC 746", court: "Supreme Court of India", year: 2020,
    facts: "Four months after Bhasin, mobile internet in Jammu and Kashmir was still held at 2G speed, through orders covering the whole territory.",
    held: "Orders ought to say why every district needs the restriction, and blanket orders sit badly with Bhasin. But given the security position, the Court left the decision to a special committee and granted no immediate relief.",
    source: at("Supreme Court of India, judgment of 11 May 2020", "https://api.sci.gov.in/supremecourt/2020/10817/10817_2020_33_1502_22029_Judgement_11-May-2020.pdf"), review: checked,
    stands: [["committee", "defer*", "security", "blanket", "district*", "area*", "territor*", "whole"], ["order", "orders", "restrict*", "suspen*", "internet", "court", "review*"]],
    really: "It can be used both ways. It is uneasy about blanket orders, but it shows a court holding back where security is in play.",
  },
  {
    id: "modern-dental", name: "Modern Dental College v. State of Madhya Pradesh", cite: "(2016) 7 SCC 353", court: "Supreme Court of India", year: 2016,
    facts: "Private medical colleges said State control of their admissions and fees was an unreasonable restriction on their right to run an occupation.",
    held: "A restriction is proportionate if it has a proper purpose, the measure is rationally connected to it, no less restrictive measure would do, and the gain is worth the cost to the right. The State's controls passed.",
    source: at("Indian Kanoon, judgment of 2 May 2016", "https://future.indiankanoon.org/doc/49945774"), review: checked,
    stands: [["proportion*", "proper purpose", "legitimate", "rational*", "necess*", "least restrictive", "less restrictive", "alternative*", "balanc*"]],
    really: "It sets out the four steps of proportionality: proper purpose, rational connection, necessity, and a fair balance.",
  },
  {
    id: "puttaswamy", name: "K. S. Puttaswamy v. Union of India", cite: "(2017) 10 SCC 1", court: "Supreme Court of India", year: 2017,
    facts: "A retired judge challenged Aadhaar. Nine judges sat to decide whether the Constitution protects privacy at all.",
    held: "It does. An intrusion must be backed by law, serve a legitimate aim and be proportionate. One of the judgments adds that there must be procedural guarantees against abuse.",
    source: at("Indian Kanoon, judgment of 24 August 2017", "https://indiankanoon.org/doc/91938676/"), review: checked,
    stands: [["law", "legal*", "sanction*", "legitimate", "proportion*", "procedur*", "safeguard*", "guarantee*"], ["right", "rights", "aim", "interfere*", "intru*", "restrict*", "abuse", "proportion*", "privacy"]],
    really: "It is about privacy, but courts borrow its test: a law, a legitimate aim, proportionality, and safeguards against abuse.",
  },
  {
    id: "shreya", name: "Shreya Singhal v. Union of India", cite: "(2015) 5 SCC 1", court: "Supreme Court of India", year: 2015,
    facts: "Two young women were arrested over a Facebook post. The section used against them made it a crime to send offensive messages online.",
    held: "The section was struck down. Discussion and advocacy are at the heart of free speech, however unpopular. The State may step in only when words reach the level of incitement and are closely tied to public disorder.",
    source: at("Manupatra, text of the judgment", "https://www.manupatracademy.com/legalpost/manu-sc-0329-2015"), review: checked,
    stands: [["incit*", "advoca*", "discuss*", "proxim*", "online", "public order"]],
    really: "It separates discussion and advocacy, which are protected, from incitement, which is not.",
  },
  {
    id: "fatehgarh", name: "Superintendent, Central Prison, Fatehgarh v. Ram Manohar Lohia", cite: "[1960] 2 SCR 821", court: "Supreme Court of India", year: 1960,
    facts: "Lohia was jailed for telling farmers not to pay higher canal charges. The law made it an offence to urge anyone not to pay a tax.",
    held: "A restriction in the interests of public order must have a close and real connection with public order. A far-fetched or imagined risk won't do.",
    source: at("Indian Kanoon, judgment of 21 January 1960", "https://future.indiankanoon.org/doc/1386353"), review: checked,
    stands: [["proxim*", "close", "real", "connect*", "nexus", "remote", "far fetched", "hypothetical", "imagin*"], ["public order", "restrict*", "disorder", "risk"]],
    really: "It requires a close connection between the restriction and public order. A remote or imagined risk is not enough.",
  },
  {
    id: "lohia-bihar", name: "Ram Manohar Lohia v. State of Bihar", cite: "[1966] 1 SCR 709", court: "Supreme Court of India", year: 1965,
    facts: "Lohia was detained under wartime rules to prevent him from acting against \"public safety and the maintenance of law and order\".",
    held: "Law and order, public order and the security of the State are three circles, one inside the other. An ordinary breach of the law does not disturb public order unless it affects the community at large. The detention was bad.",
    source: at("Indian Kanoon, judgment of 7 September 1965", "https://future.indiankanoon.org/doc/1733535"), review: checked,
    stands: [["public order"], ["law and order", "circle*", "communit*", "at large", "ordinary", "local", "more than"]],
    really: "It says public order is narrower than law and order: the disturbance has to reach the community at large.",
  },
  {
    id: "chintaman", name: "Chintaman Rao v. State of Madhya Pradesh", cite: "[1950] SCR 759", court: "Supreme Court of India", year: 1950,
    facts: "To keep hands free for the harvest, the State banned all bidi-making in certain villages during the farming season.",
    held: "The ban went too far. It caught people who could never have worked in the fields. A reasonable restriction must not be arbitrary or go beyond what the public interest requires.",
    source: at("Manupatra, as quoted in Shreya Singhal", "https://www.manupatracademy.com/legalpost/manu-sc-0329-2015", "secondary"), review: checked,
    stands: [["excess*", "arbitrar*", "beyond", "too far", "total", "blanket", "overbroad", "wider", "reasonable*"]],
    really: "It says a restriction that sweeps in people who pose no problem is excessive, and so not reasonable.",
  },
  {
    id: "kesavananda", name: "Kesavananda Bharati v. State of Kerala", cite: "(1973) 4 SCC 225", court: "Supreme Court of India", year: 1973,
    facts: "The head of a Hindu monastery challenged land laws, and the constitutional amendments that protected them from challenge.",
    held: "Parliament can amend any part of the Constitution but cannot destroy its basic structure.",
    source: at("Supreme Court Observer, as discussed in Puttaswamy", "https://www.scobserver.in/wp-content/uploads/2021/10/1-266Right_to_Privacy__Puttaswamy_Judgment-Chandrachud.pdf", "secondary"), review: checked,
    stands: [["basic structure", "amend*"]],
    really: "It limits Parliament's power to amend the Constitution. Nobody here is amending anything.",
  },
  // ---------------------------------------------------------------- United Kingdom
  {
    id: "keyser", name: "Attorney-General v De Keyser's Royal Hotel", cite: "[1920] AC 508", court: "House of Lords", year: 1920,
    facts: "The Army took over a London hotel in 1916. The government said it could do so under the prerogative and owed nothing. The Defence Act 1842 covered the same ground and required compensation.",
    held: "Where an Act covers the whole ground, the Act governs. While it is in force the Crown cannot fall back on the older power to escape its conditions.",
    source: at("ICLR, report of the case", "https://iclr.co.uk/document/1921000022/casereport_46904/html"), review: checked,
    stands: [["statut*", "act", "parliament"], ["prerogative", "power", "abeyance", "displac*", "same ground", "covers", "replac*", "governs"]],
    really: "Once a statute covers the ground, the prerogative goes into abeyance and the statute's conditions must be met.",
  },
  {
    id: "fbu", name: "R v Home Secretary, ex parte Fire Brigades Union", cite: "[1995] 2 AC 513", court: "House of Lords", year: 1995,
    facts: "Parliament passed a criminal injuries compensation scheme, to start on a day the Home Secretary would choose. He announced he would never start it, and set up a cheaper scheme of his own.",
    held: "Unlawful, by three to two. He did not have to start the statutory scheme at once. But he could not use the prerogative to bring in a scheme that defeated what Parliament had enacted.",
    source: at("Tribunals Service, report of the judgment", "https://cicap.decisions.tribunals.gov.uk/CaseFiles/c204/r_v_secretary_of_state_ex_parte_fbu.pdf"), review: checked,
    stands: [["prerogative", "own scheme", "minister*", "secretary", "executive", "power*"], ["frustrat*", "defeat*", "inconsistent", "parliament*", "statut*", "scheme", "abuse"]],
    really: "A minister may not use the prerogative to put a cheaper scheme in place of the one Parliament enacted.",
  },
  {
    id: "laker", name: "Laker Airways v Department of Trade", cite: "[1977] QB 643", court: "Court of Appeal", year: 1976,
    facts: "Laker had a licence under an Act for a cheap transatlantic air service. A new government disliked the policy and tried to ground it with guidance and by withdrawing its treaty designation.",
    held: "The guidance was unlawful because it contradicted the objects of the Act. Nor could the prerogative be used to take away by the side door what the Act had granted.",
    source: at("BAILII, [1976] EWCA Civ 10", "https://mansfield.bailii.org/ew/cases/EWCA/Civ/1976/10.html"), review: checked,
    stands: [["act", "statut*", "licen*", "parliament*"], ["prerogative", "guidance", "side door", "defeat*", "contradict*", "indirect*", "take away", "objects", "policy"]],
    really: "A minister who dislikes what an Act does cannot undo it with guidance or the prerogative.",
  },
  {
    id: "gchq", name: "Council of Civil Service Unions v Minister for the Civil Service (GCHQ)", cite: "[1985] AC 374", court: "House of Lords", year: 1984,
    facts: "Staff at GCHQ were banned from belonging to trade unions, without consultation, under powers that came from the prerogative.",
    held: "Courts can review how a prerogative power is used, for illegality, irrationality and procedural unfairness. Some subjects stay off limits, and here national security defeated the claim.",
    source: at("swarb.co.uk, summary with citations", "https://swarb.co.uk/council-of-civil-service-unions-v-minister-for-the-civil-service-hl-22-nov-1984/", "secondary"), review: checked,
    stands: [["review*", "justiciab*", "court*", "illegal*", "irrational*"], ["prerogative", "power*", "security"]],
    really: "It makes use of the prerogative reviewable, except in areas such as national security.",
  },
  {
    id: "miller1", name: "R (Miller) v Secretary of State for Exiting the European Union", cite: "[2017] UKSC 5", court: "Supreme Court", year: 2017,
    facts: "The government meant to give notice to leave the European Union using its treaty-making prerogative, without an Act.",
    held: "It could not. Ministers cannot use the prerogative to change domestic law or take away rights that Parliament has given.",
    source: at("UK Supreme Court, judgment", "https://supremecourt.uk/uploads/uksc_2016_0196_judgment_ce390bd976.pdf"), review: checked,
    stands: [["prerogative", "minister*", "executive"], ["domestic law", "rights", "change", "alter", "remove", "parliament*", "act", "statut*"]],
    really: "Ministers cannot use the prerogative to change the law or remove rights given by statute.",
  },
  {
    id: "miller2", name: "R (Miller) v The Prime Minister", cite: "[2019] UKSC 41", court: "Supreme Court", year: 2019,
    facts: "Parliament was to be prorogued for five weeks in the run-up to Brexit.",
    held: "The limits of a prerogative power are for the courts to decide. A power cannot be used to stop Parliament doing its job without a reasonable justification.",
    source: at("UK Supreme Court, judgment", "https://supremecourt.uk/uploads/uksc_2019_0192_judgment_6862a98b60.pdf"), review: checked,
    stands: [["limit*", "extent", "unlimited", "justif*"], ["parliament*", "sovereign*", "accountab*", "prerogative"]],
    really: "Every prerogative power has limits, set by parliamentary sovereignty and accountability, and courts decide where they are.",
  },
  {
    id: "nlc", name: "R (New London College) v Home Secretary", cite: "[2013] UKSC 51", court: "Supreme Court", year: 2013,
    facts: "A college lost its licence to sponsor foreign students. It said the licensing system had no basis in any Act.",
    held: "The system was lawful. Lord Sumption said ministers have a range of administrative powers that need no statute, so long as they don't cut across one or force anyone to do anything. Lord Carnwath was more doubtful.",
    source: at("The National Archives, [2013] UKSC 51", "https://caselaw.nationalarchives.gov.uk/uksc/2013/51?court=uksc"), review: checked,
    stands: [["without statut*", "without an act", "no act", "no statut*", "common law", "administrative", "ancillary", "ordinary power*", "incidental"], ["minister*", "power*", "government", "crown"]],
    really: "It recognises that ministers can do some things without an Act, as long as they don't cut across one.",
  },
  {
    id: "jackson", name: "R (Jackson) v Attorney General", cite: "[2005] UKHL 56", court: "House of Lords", year: 2005,
    facts: "Hunting was banned by an Act passed without the consent of the House of Lords. Hunt supporters said it was no Act at all.",
    held: "It was valid. The Parliament Acts provide a second way of making an Act of Parliament.",
    source: at("BAILII, [2005] UKHL 56", "http://www.bailii.org/cgi-bin/markup.cgi?doc=/uk/cases/UKHL/2005/56.html"), review: checked,
    stands: [["parliament acts", "valid*", "house of lords", "hunting"]],
    really: "It is about whether an Act was validly passed. Nobody doubts that here.",
  },
  // ---------------------------------------------------------------- United States
  {
    id: "tinker", name: "Tinker v. Des Moines Independent Community School District", cite: "393 U.S. 503 (1969)", court: "Supreme Court of the United States", year: 1969,
    facts: "Three students were suspended for wearing black armbands to school in protest at the war in Vietnam.",
    held: "Students keep their free speech rights at school. Officials must show that the speech would materially and substantially interfere with the work of the school. A vague fear of trouble is not enough, and nor is a wish to avoid an unpopular opinion.",
    source: at("Justia, 393 U.S. 503", "https://supreme.justia.com/cases/federal/us/393/503/"), review: checked,
    stands: [["disrupt*", "interfer*", "substantial*", "material*", "fear"]],
    really: "A school must show material and substantial disruption, or good reason to forecast it. General unease won't do.",
  },
  {
    id: "mahanoy", name: "Mahanoy Area School District v. B. L.", cite: "594 U.S. 180 (2021)", court: "Supreme Court of the United States", year: 2021,
    facts: "A student who missed out on the varsity cheer squad swore about it on Snapchat, on a weekend, from a store. She was suspended from the junior squad for a year.",
    held: "For the student, eight to one. Schools keep some power over off-campus speech, for instance over threats, bullying and cheating. But it is much weaker, because parents are in charge at home, because otherwise a student could never speak freely at all, and because schools should be protecting unpopular opinions.",
    source: at("Supreme Court of the United States, opinion", "https://www.supremecourt.gov/opinions/20pdf/20-255_g3bi.pdf"), review: checked,
    stands: [["off campus", "outside school", "out of school", "at home", "weekend", "parent*", "24 hour*"], ["dimin*", "weaker", "less", "leeway", "skeptic*", "sceptic*", "limit*", "authorit*", "power", "regulat*", "parent*"]],
    really: "A school's power over speech is diminished, though not gone, when the student is off campus.",
  },
  {
    id: "fraser", name: "Bethel School District v. Fraser", cite: "478 U.S. 675 (1986)", court: "Supreme Court of the United States", year: 1986,
    facts: "A student gave a nominating speech full of sexual innuendo at a school assembly of about six hundred.",
    held: "The school could punish it. Teaching students what manner of speech is fit for a school audience is part of a school's job.",
    source: at("Justia, as described in Morse v. Frederick", "https://supreme.justia.com/cases/federal/us/551/06-278/index.pdf", "secondary"), review: checked,
    stands: [["lewd", "vulgar*", "assembly", "offensive", "manner", "indecent", "innuendo"]],
    really: "It covers lewd speech to a captive school audience. Mahanoy says the same words off campus are another matter.",
  },
  {
    id: "morse", name: "Morse v. Frederick", cite: "551 U.S. 393 (2007)", court: "Supreme Court of the United States", year: 2007,
    facts: "A student unrolled a banner reading \"Bong Hits 4 Jesus\" across the street from school, at an outing the school had organised.",
    held: "A school may restrict speech at a school event that it reasonably reads as promoting illegal drugs. Two of the five justices joined on the basis that it went no further than that.",
    source: at("Justia, 551 U.S. 393", "https://supreme.justia.com/cases/federal/us/551/393/"), review: checked,
    stands: [["drug*", "school event", "narrow", "supervis*"]],
    really: "It is a narrow exception for pro-drug speech at a school event.",
  },
  {
    id: "hazelwood", name: "Hazelwood School District v. Kuhlmeier", cite: "484 U.S. 260 (1988)", court: "Supreme Court of the United States", year: 1988,
    facts: "A principal pulled two pages from a school newspaper that students produced in a journalism class.",
    held: "A school may control speech that carries its own name, such as a class newspaper, if it has a legitimate teaching reason.",
    source: at("Cornell Law Review, discussing the case", "https://scholarship.law.cornell.edu/cgi/viewcontent.cgi?article=2899&context=clr", "secondary"), review: checked,
    stands: [["sponsor*", "newspaper", "curricul*", "teaching", "pedagog*", "bears"]],
    really: "It is about speech the school itself sponsors, such as a class newspaper.",
  },
  {
    id: "barnette", name: "West Virginia State Board of Education v. Barnette", cite: "319 U.S. 624 (1943)", court: "Supreme Court of the United States", year: 1943,
    facts: "Children who were Jehovah's Witnesses were expelled for refusing to salute the flag.",
    held: "Schools cannot compel it. No official may lay down what is orthodox in politics or opinion, and school boards are bound by the Bill of Rights like everyone else.",
    source: at("Cornell LII, 319 U.S. 624", "https://www.law.cornell.edu/supremecourt/text/319/624"), review: checked,
    stands: [["orthodox*", "opinion*", "compel*", "board*", "politic*", "viewpoint*"]],
    really: "School boards are bound by the Bill of Rights and cannot enforce an official opinion.",
  },
  {
    id: "uzuegbunam", name: "Uzuegbunam v. Preczewski", cite: "592 U.S. 279 (2021)", court: "Supreme Court of the United States", year: 2021,
    facts: "A college stopped a student from speaking about his faith on campus, then dropped the policy and said the case was over.",
    held: "It was not. Where a right has already been violated, a claim for nominal damages keeps the case alive, even for a dollar.",
    source: at("Justia, 592 U.S. 279", "https://supreme.justia.com/cases/federal/us/592/19-968/"), review: checked,
    stands: [["nominal", "moot*", "completed", "past", "over", "dollar", "redress*"]],
    really: "Nominal damages are enough to keep a claim alive for a violation that is over.",
  },
];
