/** Judgments written the way a careful student might write them. Used to check that the marking is fair to every result. */
import type { Work } from "@/engine/court";
const f = (text: string, ...cites: string[]) => ({ text, cites });

export const INDIA_ALLOW: Work = {
  facts: [
    f("The Superintendent asked for a suspension in two tehsils for 72 hours.", "d3.4"),
    f("The Home Department suspended data in all nine tehsils for fourteen days.", "d1.3"),
    f("There were no incidents in the district after 6 August.", "d4.1"),
    f("The second order uses the same words as the first.", "d2.1", "d1.1"),
    f("Neither order was published and Ms. Telang's letters went unanswered.", "d6.3", "d6.4"),
  ],
  findings: [
    { question: "Were the orders made lawfully under the Telegraph Act and the Rules, given that they were kept secret?", holds: "petitioner",
      text: "No. The Supreme Court has said these orders must be published and this State did not publish them, although its own circular told it to. The reasons recorded are a formula which could be used for any district on any day. The Review Committee met seven working days after the order, when the Rules give it five, and got through its agenda in fifteen minutes without seeing the police report.",
      provisions: ["in-tel-5", "in-rule-2", "in-rule-6"], precedents: [{ id: "bhasin", why: "Orders suspending the internet must be published so that they can be challenged, and reviewed at short intervals." }], cites: ["d6.3", "d5.1", "d5.2", "q7"] },
    { question: "Was cutting off mobile data for three weeks a proportionate restriction on free speech and trade?", holds: "petitioner",
      text: "I accept there was an emergency on 2 August. But seven tehsils were peaceful and the police wanted two. The State told us that data can be cut tower by tower, so a smaller area was possible and something less restrictive was open to it. By 17 August there had been no violence for eleven days and the second order was simply the first one again.",
      provisions: ["in-19-1-a", "in-19-1-g", "in-19-2"], precedents: [
        { id: "bhasin", why: "An internet shutdown has to be proportionate in area and time, and cannot be indefinite." },
        { id: "modern-dental", why: "A restriction is only proportionate if no less restrictive measure would do the job." },
        { id: "chintaman", why: "A total ban which catches people who cause no problem goes beyond what is needed and is excessive." }], cites: ["d3.3", "d3.4", "q2", "d4.1"] },
    { question: "The orders have lapsed, so what relief should the court give?", holds: "petitioner",
      text: "These orders always expire before a court can reach them, so if the point is moot now it will be moot every time. The committee's minutes show two other districts on the same agenda. The State must publish every order on its website within a day, and put the police report before the committee.",
      provisions: ["in-226"], precedents: [{ id: "bhasin", why: "The court gave directions on publication and review of internet suspension orders for the future." }, { id: "fmp", why: "The court may leave the details of a restriction to a review committee, but blanket orders need reasons for each district." }], cites: ["d5.3"] },
  ],
  replies: {
    r1: "The violence on 2 August was real and nobody should make light of it. It justified action in two tehsils for the first few days. It can't carry an order lasting three weeks.",
    r2: "Five people came from other tehsils and three of them were students living in town. That doesn't show the message would have spread across nine.",
    r3: "Courts give the executive some latitude on security, but here there was nothing on the file to defer to, since no reason was written down for the wider area.",
    r4: "The orders have lapsed, but the same thing can happen again next month, in this district or another, and nobody would ever get a ruling.",
  },
  outcome: "allow", remedies: ["declare-both", "publish", "committee"], order: "Both orders are declared unlawful. The State will publish all such orders in future.",
  reflection: "The State has a duty to keep people safe, and on the night of 2 August safety was not an abstract idea. But the freedom to speak and to publish is what would have ended the rumour, because Ms. Telang had the photograph. A government that wants this much power over people has to say why in public. I would let it act fast, and then make it explain itself just as fast.",
};

export const INDIA_DISMISS: Work = {
  ...INDIA_ALLOW,
  findings: [
    { question: "Were the orders made in accordance with the Telegraph Act and the 2017 Rules?", holds: "respondent",
      text: "The Home Secretary had the power and recorded reasons, which were brief but sufficient for an emergency. The orders should have been published and the State accepts that. The failure is serious, yet it does not make the order itself bad. The Review Committee met a little late and recorded its finding.",
      provisions: ["in-tel-5", "in-rule-2", "in-rule-6"], precedents: [{ id: "bhasin", why: "The court required orders suspending the internet to be published but did not strike the orders down for want of it." }], cites: ["d1.2", "d5.2", "d7.5", "q6"] },
    { question: "Was it a reasonable and proportionate restriction on speech and trade?", holds: "respondent",
      text: "Messages were passing through sixty groups telling people to come with lathis. The area was wider than the police asked for, but those arrested came from six tehsils and the Home Secretary had to think about the whole district. The second order was shorter, at seven more days, and was tied to the award on 22 August. Blocking particular numbers would not have worked in time as an alternative.",
      provisions: ["in-19-2", "in-19-1-a", "in-19-1-g"], precedents: [
        { id: "modern-dental", why: "Proportionality needs a proper purpose, a rational connection, necessity and a fair balance." },
        { id: "fmp", why: "Where security is at stake the court should defer to those with the information on restrictions." }], cites: ["d3.1", "d3.2", "d7.2", "d4.2"] },
    { question: "Should any relief be given when both orders have expired?", holds: "respondent",
      text: "There is nothing left to quash and the matter is academic. The direction to publish already exists and the State has promised to follow it in future.",
      provisions: ["in-226"], precedents: [{ id: "bhasin", why: "Publication and review of internet orders are already required by law." }], cites: ["d7.5"] },
  ],
  replies: {
    p1: "The order should have been published. But a failure to publish calls for a direction to publish, and does not turn a necessary order into an unlawful one.",
    p2: "The Superintendent's recommendation was advice. The Rules put the decision on the Home Secretary, who had to look beyond Kharsal Sadar.",
    p3: "It is unfortunate that the second order was copied from the first. The report of 15 August still gave a real reason for a further seven days.",
    p4: "I am troubled by the photograph. But nobody in the department knew it existed, and the same rumour was still bringing people out.",
  },
  outcome: "dismiss", remedies: ["publish", "nothing"], order: "The petition is dismissed. The State will publish future orders.",
};

export const LAZY: Work = {
  facts: [f("There was a riot and the internet was shut.")],
  findings: [{ question: "Was it fair to the people?", text: "I think the government was wrong because people need the internet for many things in the modern world today.", holds: "petitioner", provisions: ["in-356"], precedents: [{ id: "kesavananda", why: "Important case." }], cites: [] }],
  replies: {}, outcome: "allow", remedies: ["ban"], order: "Internet should never be shut down.", reflection: "Freedom is very important.",
};

export const UK_PART: Work = {
  facts: [
    f("Section 3 says the Secretary of State shall pay the full value within twelve months.", "d1.2", "d1.3"),
    f("On 20 March officials were told to stop all work on section 3 claims, including the 41 certified.", "d6.1"),
    f("Officials recommended asking both Houses to approve regulations.", "d3.2", "d3.5"),
    f("Of the 64 households paid, 59 had no certificate.", "q6"),
  ],
  findings: [
    { question: "Could the minister use common law powers to replace a scheme Parliament had enacted?", holds: "petitioner",
      text: "No. Section 3 uses the word shall and that is a duty. He had two ways to change it, regulations under section 7 or a Bill, and both needed Parliament. In practice section 3 stopped on 20 March, because the email paused every claim and no payment has been made since.",
      provisions: ["act-3", "act-7"], precedents: [
        { id: "fbu", why: "A minister can't use the prerogative to bring in his own cheaper scheme that defeats the one Parliament passed." },
        { id: "keyser", why: "Once a statute covers the ground the prerogative power is displaced while it is in force." }], cites: ["d1.2", "d6.1", "q3", "d3.5"] },
    { question: "Does section 9 allow the Fund as other assistance?", holds: "split",
      text: "Section 9 keeps alive any existing power to help. It does not give a new one. Read with section 1 and the purpose of relocating people without financial loss, it is there for help over and above the payment. So the Fund may run alongside section 3 for people with no certificate, but not instead of it.",
      provisions: ["act-9"], precedents: [{ id: "nlc", why: "Ministers have some ordinary administrative powers that need no statute, so long as they do not cut across one." }, { id: "fbu", why: "The minister's own scheme was unlawful since it was inconsistent with the statutory scheme." }], cites: ["d1.5", "d7.3", "q6"] },
    { question: "What order should be made, when people have already been paid?", holds: "split",
      text: "The 64 households took the money in good faith and should keep it. The 41 who hold certificates are owed a decision under the Act. I would quash the instruction to stop work, and suspend that for six weeks so that the Department can restart.",
      provisions: ["uk-sca-29a", "uk-sca-29"], precedents: [], cites: ["q6", "d4.2", "q9"] },
  ],
  replies: {
    r1: "Section 9 lets him do more for people. If it let him do less then section 3 would mean nothing from the day it was passed.",
    r2: "The cost is real, but affordability is a reason to go back to Parliament and ask for a change, and not a reason to ignore the duty.",
    r3: "The Act may be on the statute book but in practice nobody is applying it, and the minister told the Commons that the Fund replaces it.",
    r4: "I have dealt with the 64 who have already been paid by leaving their grants alone and acting only for the future.",
    p1: "I agree that shall means shall, and that he had no discretion over those already certified.",
    p2: "Fire Brigades Union governs the instruction to stop work, though not the whole of the Fund.",
    p4: "Mrs Ashby had her certificate and had paid a deposit, and she is exactly who section 3 was meant for.",
  },
  outcome: "part", remedies: ["declare", "quash", "suspend", "mandatory"], order: "The decision to stop work is quashed, suspended for six weeks.",
  reflection: "Parliament chose the amount in 2014 and only Parliament can unchoose it. That matters more than whether the amount was wise. I do see that a government has to live within a budget, and ministers need some room to help people quickly when a cliff is falling. He can have that room. He can't make it by switching off an Act.",
};

export const US_DISMISS: Work = {
  facts: [
    f("She posted from home on a Saturday night, calling for a walkout at 10am on Monday.", "d1.3"),
    f("Sixty-three students left class and two periods were affected.", "d6.1", "d6.2"),
    f("The notice cites Policy 5.12 and mentions disrespect.", "d4.1", "d4.2"),
    f("She knew it would be in class time and meant it to be noticed.", "q8"),
  ],
  findings: [
    { question: "Does a public school have any authority over a post written off campus?", holds: "respondent",
      text: "She wrote it at home, where her parents were in charge, and schools have less leeway there. But the post was aimed at the school day. It told students to walk out of class at 10am on Monday and they did.",
      provisions: ["us-1a"], precedents: [{ id: "mahanoy", why: "A school's power over off campus speech is diminished but it does not disappear." }], cites: ["d1.3", "q8", "q7"] },
    { question: "Was there a substantial disruption, or was the opinion the real reason?", holds: "respondent",
      text: "Eight or nine classes out of forty-four were disturbed and 31 parents rang. The notice is badly drawn and speaks of disrespect, which worries me, and the email from the board chair worries me more. But the other 62 followed a plan which was hers, and the principal acted the day after it.",
      provisions: ["us-1a", "pol-512"], precedents: [{ id: "tinker", why: "The school must show material and substantial disruption or a reasonable forecast of it, more than a vague fear." }], cites: ["d6.2", "d6.3", "q3", "d4.2"] },
    { question: "Is the case moot now that she has graduated, and what relief follows?", holds: "respondent",
      text: "It is not moot, because a claim for nominal damages over a past suspension keeps it alive. But since the suspension was lawful there is nothing to award. I say nothing about how Policy 5.12 might apply to other students.",
      provisions: ["us-1983"], precedents: [{ id: "uzuegbunam", why: "Nominal damages are enough to keep a claim alive for a completed violation." }], cites: ["d4.3", "q9"] },
  ],
  replies: {
    p1: "Mahanoy involved a student swearing about a team on a weekend. It did not involve a call to empty classrooms on Monday morning.",
    p2: "The notice should have mentioned the walkout. I accept the principal's evidence that he thought it was understood from the day before.",
    p3: "Criticising elected officials is protected and she was free to do it. She was disciplined for organising the walkout that came with it.",
    p4: "It lasted twenty five minutes, but that was because staff brought them back, and the students who followed had one detention as followers.",
  },
  outcome: "dismiss", remedies: ["nothing"], order: "Judgment for the defendant.",
  reflection: "A student should be able to criticise the people who run her school, and it took some courage to do it. A school also has to be able to teach, and a class can't be emptied by whoever has the most followers. I think she could have said every word about the board and been safe. It was the last line that gave the school something to answer.",
};

/* The next two were written without looking at the marking, to see how it treats an ordinary good answer. */
export const UK_DISMISS: Work = {
  facts: [
    f("The Act obliges the minister to pay certified households full value.", "d1.2"),
    f("Payments were forecast at 61 million pounds against a budget of 22 million.", "d3.1"),
    f("The Fund has paid 64 households in three months.", "d5.3"),
    f("The Act has not been repealed.", "d5.2"),
    f("Mrs Ashby has been offered 28,000 pounds.", "d4.3"),
  ],
  findings: [
    { question: "Did the Secretary of State have power to set up the Fund although the 2014 Act already had a scheme?", holds: "respondent",
      text: "Section 3 imposes a duty and the minister accepts it. But nothing he did repealed that duty. Mrs Ashby can still sue for her money if it isn't paid in time. I don't like the email telling staff to pause claims, and he should have gone to Parliament for regulations, but pausing work is not the same as abolishing the scheme.",
      provisions: ["act-3"], precedents: [
        { id: "fbu", why: "There the minister announced the statutory scheme would never start, so his own scheme defeated what Parliament had passed." },
        { id: "keyser", why: "The prerogative gives way only where the statute covers the same ground, and here the Act leaves room." }], cites: ["d5.2", "d6.1", "d3.1"] },
    { question: "Does section 9 preserve his power to give a different kind of help?", holds: "respondent",
      text: "Yes. Parliament said in plain words that no other power is affected. It would be odd to read the Act as removing a power that it says it leaves alone. The minister in 2014 said it was meant for help in addition to the payment, and so it has been for the 59 who had no certificate.",
      provisions: ["act-9"], precedents: [{ id: "nlc", why: "Ministers can do ordinary things without a statute to point to." }], cites: ["d1.5", "d7.3", "q6"] },
    { question: "Should any order be made?", holds: "respondent",
      text: "No. If I had found the other way I would have left the 64 alone, since they applied in good faith, and given the Department time. The 41 certified households keep their claims under section 3 and may come back if they are not paid within a reasonable time.",
      provisions: ["uk-sca-29"], precedents: [], cites: ["q6", "d4.2"] },
  ],
  replies: {
    p1: "It does say shall. The duty is still there and can be enforced by each household. What is challenged here is the Fund.",
    p2: "In Fire Brigades Union the statutory scheme was killed off before it started. This one has run for nine years and is still law.",
    p3: "He could have used section 7, and it would have been better if he had. That he chose another lawful route for political reasons does not make it unlawful.",
    p4: "I have a good deal of sympathy for Mrs Ashby, who relied on what she was told. Her remedy is to claim the payment she is owed.",
  },
  outcome: "dismiss", remedies: ["nothing"], order: "",
  reflection: "The worry on one side is that a minister can get round Parliament by leaving an Act alone and not using it. The worry on the other is that courts start running the budget, and telling a government which of its bills to pay first. I think the first worry is the more serious one. But it is answered by letting people sue on the duty, and not by stopping a fund that helps others.",
};

export const US_ALLOW: Work = {
  facts: [
    f("She wrote the post at home on a Saturday evening on her own phone.", "d1.1"),
    f("The suspension notice says the post was disrespectful and harmed the district's reputation.", "d4.2"),
    f("The board chair wrote to the principal on Sunday asking for consequences.", "d3.2"),
    f("The walkout lasted about 25 minutes.", "d6.1", "d6.2"),
    f("The other 62 students got one detention.", "q5"),
  ],
  findings: [
    { question: "How far can a school reach into what a student says from her own home?", holds: "petitioner",
      text: "Not very far. If the school can punish what she says on campus and also what she says in her bedroom, there is no hour of the day when she can speak freely. Her parents were responsible for her on Saturday night. It's true that she called for something to happen on Monday, and I've thought about that, but the school had a rule for people who leave class.",
      provisions: ["us-1a", "us-14a"], precedents: [{ id: "mahanoy", why: "Once a student is off campus the school has much less leeway, because her parents are in charge." }], cites: ["d1.1", "d1.3", "q8"] },
    { question: "Was she suspended for causing disruption or for what she thought of the board?", holds: "petitioner",
      text: "For what she thought. The notice speaks only of disrespect. The principal told me he was thinking of a detention until the chair of the board rang him. As for disruption, one chemistry test was moved and the teacher said it was quieter than a pep rally. He had no source for his fear of another walkout.",
      provisions: ["us-1a"], precedents: [
        { id: "tinker", why: "The school has to show real and substantial interference with its work, and a vague fear doesn't count." },
        { id: "barnette", why: "No school board can lay down what opinions are acceptable." }], cites: ["d4.2", "q2", "q11", "q4"] },
    { question: "What can the court still do for her now that she's left?", holds: "petitioner",
      text: "Quite a lot. The suspension is still on her record and a scholarship form asks about it. She is entitled to a dollar for a wrong that has already been done. And the policy can't go on being used against what other students say at home.",
      provisions: ["us-1983"], precedents: [{ id: "uzuegbunam", why: "A claim for one dollar is enough to keep a case alive when the wrong is over." }], cites: ["d4.3", "q9", "d5.1"] },
  ],
  replies: {
    r1: "She did ask people to walk out, and they did. That's why I'd have had no trouble with a detention.",
    r2: "There were phone calls and a scuffle, but the scuffle was about a parking space and the calls were about the library.",
    r3: "I agree that Mahanoy does not say never. It lists threats and bullying, and this was neither.",
    r4: "Principals do need room, and I would give it to a principal who had written down what he was afraid of and why.",
  },
  outcome: "allow", remedies: ["expunge", "nominal", "enjoin"], order: "",
  reflection: "Schools have to keep order, and I don't want a principal to call a lawyer every time there's trouble in a corridor. But she was talking about a public decision by elected people, and she was right that hardly anyone was in the room. If you can be punished for that at seventeen you learn to keep quiet, and that's a bad thing for a school to teach.",
};

/** A middle course in India, also written cold, in a plainer style. */
export const INDIA_PART: Work = {
  facts: [
    f("A crowd of about 2,500 attacked the Collectorate and seventeen people were hurt.", "d3.1"),
    f("A message told people their friend was dead and to come back with lathis.", "d3.2", "d9.2"),
    f("Most of the district was calm.", "d3.3"),
    f("The police wanted 72 hours in two places.", "d3.4"),
  ],
  findings: [
    { question: "Did the government follow the rules when it did this?", holds: "split",
      text: "Partly. The right officer signed and he gave reasons, though they are thin. Nobody was told about the order until their phones stopped working. The body that was supposed to check it met late and wasn't shown the one document that mattered.",
      provisions: ["in-rule-2", "in-rule-6"], precedents: [{ id: "bhasin", why: "The government has to publish its orders when it shuts off the internet." }], cites: ["d5.1", "d5.2", "d6.3", "q7"] },
    { question: "Did it go further than it needed to?", holds: "split",
      text: "For the first three days in the two troubled places, no. There was a real risk of a second riot and somebody had to act that night. After that, yes. Seven places were quiet, nothing happened after 6 August, and when it was extended on 17 August nobody seems to have asked why. They could have limited it to the two places the police named.",
      provisions: ["in-19-1-a", "in-19-2"], precedents: [
        { id: "modern-dental", why: "The state must pick the option that does least harm to the right if it would work as well, so it has to be necessary." },
        { id: "fatehgarh", why: "There must be a real link between the restriction and public order, not a guess." }], cites: ["d3.3", "d3.4", "d4.1", "d4.3"] },
    { question: "Is there any point in a ruling when the internet is back on?", holds: "petitioner",
      text: "Yes. It will happen somewhere else next month and last three weeks and be over before anyone gets to court. The State should put these orders on its website the same day.",
      provisions: ["in-226"], precedents: [{ id: "bhasin", why: "Orders like this have to be published and looked at again every few days." }], cites: ["d5.3"] },
  ],
  replies: {
    p1: "They should have told people. I have said so and ordered it. But I would not throw out the first night's order for that reason.",
    p2: "This is the strongest point against the State and nobody has answered it.",
    p3: "I agree. It looks as if someone changed the date and signed it again.",
    r1: "This was an emergency and I accept that the State had to do something the same night.",
    r2: "A handful came from elsewhere, mostly students. That isn't enough for nine tehsils.",
    r3: "I would trust a government that had written down why. This one did not.",
    r4: "It is over, but it can happen again, and that is why I am ruling on it.",
  },
  outcome: "part", remedies: ["declare-second", "publish", "committee"], order: "",
  reflection: "People were hurt and it could have got worse, and I would not want to be the officer who did nothing. But whole towns that had done nothing lost their wages and their news for three weeks. What bothers me most is that nobody had to explain it to them. Keeping people safe is the State's job. So is telling them what it is doing to them.",
};

/** The American middle course. Written last, after the marking was finished, and nothing was changed to suit it. */
export const US_PART: Work = {
  facts: [
    f("Josie put the post up from her house on a Saturday.", "d1.1"),
    f("She told everyone to leave class at ten on Monday.", "d1.3"),
    f("About sixty did and they were back by 10:23.", "d6.1", "d6.2"),
    f("The others got a detention.", "q5"),
    f("She got five days.", "d4.1"),
  ],
  findings: [
    { question: "Was it any of the school's business what she wrote on a Saturday night?", holds: "split",
      text: "Some of it was. What she said about the board was none of the school's business. When she told people to get up and leave a lesson, it was. Writing it at home doesn't change where it was meant to land.",
      provisions: ["us-1a"], precedents: [{ id: "mahanoy", why: "Schools have less say over what students write outside school, but they still have some." }], cites: ["d1.2", "d1.3", "q8"] },
    { question: "What was she really punished for?", holds: "petitioner",
      text: "The form says she was rude about the board. It doesn't say a word about lessons. And everyone else who walked out got one detention, so the other four days must have been for what she wrote. I didn't find the principal convincing on this.",
      provisions: ["us-1a", "pol-34"], precedents: [{ id: "tinker", why: "You can't punish a student's opinion unless it seriously gets in the way of teaching." }], cites: ["d4.2", "q5", "q2", "d5.3"] },
    { question: "So what should I order?", holds: "petitioner",
      text: "Take the suspension off her record. The school can put down a detention and an absence like it did for everyone else. She has finished there, but the record hasn't finished with her. I don't need to decide what happens to the whole policy.",
      provisions: ["us-1983"], precedents: [{ id: "uzuegbunam", why: "She can still win a dollar even though it's all over." }], cites: ["d4.3", "q9"] },
  ],
  replies: {
    p1: "She was at home, and that counts for a lot. It doesn't count for everything when the post is an instruction for Monday.",
    p2: "I agree with this. The school wrote down its reason and has to live with it.",
    p4: "It was short and nobody was hurt. One test was moved to Wednesday.",
    r1: "Yes, and for that she can have the same detention as the people who did it.",
    r2: "Not much of one. The teacher carried on with a lab.",
    r4: "I don't want to run a school. But he told me that he was going to give her a detention until the phone rang.",
  },
  outcome: "part", remedies: ["expunge", "nominal", "detention"], order: "",
  reflection: "She has a right to say that the people in charge got it wrong, and at seventeen that's worth protecting because most people her age don't bother. The school has a right to expect people in class at ten on a Monday. Both can be true. She should have had what everyone else had and not a day more.",
};
