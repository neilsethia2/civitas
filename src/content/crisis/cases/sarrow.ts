import { aims, approach, clause, crisis, doc, inquiry, meter, never, news, on, open, pair, seat, secret, settledBy, worth } from "../write";

export const sarrow = crisis({
  id: "sarrow", title: "The Sarrow River", kind: "Water", place: "The Sarrow basin", minutes: 50, difficulty: "Steady",
  line: "Ardevan has closed the gates of its new dam. Two countries live downstream of it, and a third one paid for it.",
  situation: [
    "The Sarrow rises in the mountains of Ardevan, crosses the wheat country of Korsa, and comes out through the delta of Merenia. Eleven million people drink from it.",
    "In January, Ardevan closed the gates at Kessin and began to fill the biggest reservoir in the region. It says that the work will take five years and that nobody will notice. Four weeks later the river at Tarn Bridge was at its lowest since anyone began writing it down.",
    "The Basin Commission has called everybody to Lenz for a week. The Commission can't order anyone to do anything. It's paying for the sandwiches.",
  ],
  map: {
    shapes: [
      { seat: "ard", d: "M40 40 L230 24 L330 70 L318 150 L250 196 L150 190 L66 150 Z", at: [166, 64] },
      { seat: "kor", d: "M250 196 L318 150 L330 70 L452 96 L470 190 L420 262 L330 284 L236 262 L150 190 Z", at: [392, 172] },
      { seat: "mer", d: "M236 262 L330 284 L420 262 L452 322 L400 386 L296 396 L222 350 Z", at: [394, 330] },
      { seat: "val", d: "M470 190 L452 96 L560 70 L584 210 L540 300 L452 322 L420 262 Z", at: [520, 180] },
    ],
    lines: [
      { kind: "river", d: "M118 62 C150 120 190 110 214 142 C236 172 262 180 282 214 C300 246 300 262 306 290 C310 326 322 350 330 394" },
      { kind: "river", d: "M306 290 C290 330 280 350 276 388" },
      { kind: "lane", d: "M560 240 C470 236 400 226 282 214", if: "!public.corridor" },
    ],
    marks: [
      { kind: "site", text: "Kessin Dam", at: [214, 142] }, { kind: "site", text: "Tarn Bridge", at: [282, 214] },
      { kind: "city", text: "Port Amrel", at: [330, 394] }, { kind: "city", text: "Lenz", at: [556, 128] },
      { kind: "site", text: "Joint mission", at: [246, 176], if: "mission" }, { kind: "site", text: "Ost Pass", at: [156, 186], if: "doc.d13" },
    ],
  },
  history: [
    { when: "1974", text: "The Sarrow Waters Accord. Korsa may take 180 cubic metres a second. Ardevan promises not to cause \"appreciable harm\", and nobody defines it." },
    { when: "1996", text: "The Commission is set up to measure the river. It gets nine gauges and a staff of fourteen." },
    { when: "2011", text: "The first drought in a generation. Merenia trucks in drinking water for six weeks." },
    { when: "2019", text: "The wettest year for three decades. Everybody forgets about 2011." },
    { when: "2022", text: "Ardevan signs for a dam at Kessin, with money from Valtessa. Blackouts in the capital are running at five hours a day." },
    { when: "This January", text: "The gates close." },
  ],
  inForce: [
    { name: "The Sarrow Waters Accord, 1974", says: "Sets what Korsa may take. Written before anyone thought of a dam. It has no rule for a dry year and no court." },
    { name: "The Lenz Border Understanding, 2003", says: "Thirty days' notice of any military exercise within fifty kilometres of a frontier." },
  ],
  bodies: [
    { name: "The Sarrow Basin Commission", about: "Measures the river, writes it down and is thanked." },
    { name: "The Regional Development Bank", about: "Would pay for most of a sensible agreement. Hasn't been shown one." },
  ],
  known: ["The gates at Kessin closed on 9 January.", "The flow at Tarn Bridge in February was 41 per cent below its average.", "Ardevan's capital has power cuts of five hours a day."],
  unverified: ["Ardevan says that the reservoir is 18 per cent full and on a five-year plan.", "Korsa says that it takes what the Accord allows and no more.", "Merenia says that it has lost a third of its crop."],
  unknown: ["What Valtessa asked for in return for the money.", "How much water goes missing between Tarn Bridge and the delta.", "What happens next time it doesn't rain."],
  days: ["Monday 3 March", "Tuesday 4 March", "Wednesday 5 March", "Thursday 6 March", "Friday 7 March", "Saturday 8 March", "Sunday 9 March. The summit"],
  needs: ["ard", "kor", "mer"],
  clauses: [
    clause("fill", "How fast the reservoir fills", "the filling", "How long may Ardevan take to fill Kessin?", "fill*|reservoir|dam|kessin|gates", ["three :: Over three years :: three years :: three|3|quick*|fast*", "five :: Over five years :: five years :: five|5", "seven :: Over seven years :: seven years :: seven|7|slow*", "rain :: By the rain. More in a wet year, nothing in a dry one :: filling by the rain :: rain|wet year*|dry year*|pause|stop in"]),
    clause("low", "The least that's let through in a dry year", "the dry-year flow", "In a drought, how much must still come down the river?", "drought|minimum|dry-year|dry year|least|let through|release*|downstream flow|guarantee*|floor", ["low300 :: 300 cubic metres a second :: three hundred :: 300|three hundred", "low450 :: 450 cubic metres a second :: four hundred and fifty :: 450|four hundred and fifty|four fifty", "low600 :: 600 cubic metres a second :: six hundred :: 600|six hundred"]),
    clause("data", "What everybody gets to see", "the measurements", "Who sees the figures, and how often?", "data|figure*|gauge*|measure*|telemetry|inspect*|number*|publish*|transparen*", ["monthly :: Monthly averages, sent to the Commission :: monthly averages :: month*|average*", "daily :: Daily figures, open to all four :: daily figures :: daily|every day|each day", "gauges :: Daily figures, and inspectors at any gauge or pump :: inspectors at every gauge :: inspect*|any gauge|every gauge|visit*"]),
    clause("draw", "What Korsa takes out", "what Korsa takes", "How is Korsa's share to be settled?", "korsa take*|korsa's share|pump*|canal*|irrigat*|abstract*|draw|180|allocation|taking out", ["trust :: As now, on Korsa's word :: Korsa's word for it :: word|as now|trust", "back :: Back to 180 over three years, with help for the canals :: 180 over three years, with money for the canals :: three years|over time|help|phase*|gradual*|canals", "cut :: Metered, and down to 180 this season :: 180 this season, metered :: season|now|at once|immediate*|meter*"]),
    clause("body", "Who decides when you disagree", "the Commission", "What powers should the Basin Commission have?", "commission|dispute*|who decides|arbitrat*|binding|court|joint body|technical office", ["advise :: It goes on giving advice :: advice and no more :: advice|advis*|as it is", "office :: A joint technical office, all four countries on the staff :: a joint technical office :: joint|office|staff", "binding :: It can give orders, and they bind :: binding orders :: binding|order*|power*"]),
    clause("money", "Who pays, and with what", "the money", "What does Ardevan, or anyone else, give for the water?", "money|pay*|compensat*|power|electric*|fund|cheap*|price|who pays|finance", ["power :: Cheap power from Kessin for Korsa and Merenia :: cheap power from Kessin :: power|electric*|energy", "fund :: A delta fund, paid into by Valtessa and the Bank :: a fund for the delta :: fund|delta|bank", "both :: The power and the fund :: the power and the fund together :: both|power and|and the fund"]),
    clause("loan", "The timetable on the loan", "the loan", "Does the lender give Ardevan more time?", "loan|lender|deadline|repay*|valtessa's money|clause 14|interest", ["keep :: The loan is left alone :: leaving the loan alone :: leave|alone|as it is|keep", "later :: The filling deadline moves back three years :: three more years on the loan :: three|extend*|extension|later|move*|back|postpone*|more time|waive* :: d11"]),
    clause("panel", "The scientists", "the mission", "Does the joint mission stay on after this week?", "mission|scientist*|panel|team|expert*", ["home :: They go home with our thanks :: sending them home :: home|end|thank*", "stay :: They stay, and report to all four every spring :: keeping them on :: stay*|keep*|every spring|permanent|standing"], "mission"),
    clause("lift", "The measures at the border", "the border measures", "When do the trade measures come off?", "border|trade measures|measures|corridor|lorr*|embargo|lift*", ["steps :: Lifted in steps as the water comes :: lifting them in steps :: step*|gradual*|as the water", "now :: Lifted on signature :: lifting them on signature :: signature|at once|now|immediate*"], "clash"),
  ],
  seats: [
    seat({
      id: "ard", name: "Ardevan", capital: "Torvald", line: "Upstream. Has the dam, and needs the power.",
      about: ["Nineteen million people, mountains, and not enough electricity. Hospitals in the capital run on diesel in the evenings.", "It sits above everybody else on the river and has never been thanked for the water that it didn't use."],
      envoy: { name: "Ilse Torvane", post: "Minister of Energy", manner: "An engineer. Has poured concrete herself, and says so." },
      brief: {
        open: ["Minister, you have the gates, and so you have the only thing that anybody in Lenz wants. You also have a problem that nobody in Lenz knows about.", "Kessin isn't at 18 per cent. It's at 31. Clause 14 of the loan says that it has to be at 80 by the end of next November. If it isn't, our interest goes from 3.1 per cent to 9.4 and Valtessa takes the receipts until it's square. That's why we're filling at this pace. It was never because we wanted to."],
        interests: ["Power in the capital before the next election.", "A reservoir filled quickly enough to keep the lender off us, or a lender who'll wait.", "Nobody giving orders at our dam."],
        weak: ["The published figure is wrong and the satellites can count.", "We can't afford the loan at 9.4 per cent. Nobody could."],
        home: "People have sat in the dark for six years being told that Kessin is coming. They won't forgive a minister who comes home with a slower one and nothing to show for it.",
        secret: "The reservoir is filling almost twice as fast as we've announced, because of a deadline in the loan.",
        caught: "Ardevan's figure for the reservoir turns out to be wrong by half. Three delegations read about it at breakfast.",
      },
      objectives: aims(["must low=none,low300,low450 :: Don't get tied to 600 in a dry year", "must body=none,advise,office :: Nobody else gives orders at Kessin", "want loan=later :: Get the loan deadline moved", "want money=power,both :: Sell the power before there's too much of it", "want fill=three,five,rain :: Fill it in five years or sooner", "give data=daily,gauges :: You could open the books, if the books stop being a problem"]),
      worth: worth(`
        fill 3 5 1 -9 -1
        low 2 2 -2 -11
        data 1 1 -1 -3
        draw 0 -1 2 3
        body 1 1 0 -7
        money -1 4 1 4
        loan 0 0 4
        panel 0 0 1
        lift -2 1 4`),
      also: [{ if: "loan=later & fill=five,rain", n: 4 }, { if: "loan=later & fill=seven", n: 5 }], floor: 9,
      never: [never("low=low600"), never("body=binding"), never("fill=seven", "loan=later")],
      talk: {
        hello: "Good morning. I've got the turbines on one line and you on the other, so let's be quick.",
        want: "Lights. I want to fill the thing I built, and I want nobody standing over my operators while I do it. Everything else we can talk about.",
        like: ["{O}. Yes. I could get that past my cabinet before lunch.", "{O} works. Write it down before one of us gets sensible."],
        could: ["{O}. I don't love it. I've signed worse.", "I can live with {o}, if the rest of it's right."],
        dislike: ["{O}? You'd have to give me something for that.", "I'd be explaining {o} to a city that's had no lights since five o'clock. What do I tell them?"],
        never: ["No. Not {o}. You can keep the pen.", "{O} isn't something I can sign. Nor is the next minister, or the one after."],
        threat: "I've had a strike, a landslide and a parliamentary inquiry this year. You'll have to do better than that.",
        paper: "Let me read it. All right. My people will check the arithmetic, and if it holds I won't argue with it.",
        lost: "I build dams. Say it so that an engineer can follow. Is this about the filling, the flow, the figures or the money?",
        deny: "We've published our figure. It's on the ministry's website with my name on it.",
        signs: "I'll sign that. Get it typed before Korsa has a thought.", near: "We're close. I can see it from here.", no: "No. That's a plan for somebody else's dam.",
      },
      on: {
        fill: on("It's water going into a hole that we dug. Five years is the plan, and the plan is public.", "I'd go slower if I could. It isn't the engineers who are in a hurry. Ask who lent us the money."),
        low: on("In a dry year there's less water for everybody, and that includes me. I can promise something. I can't promise rain.", "I could do 450 if the turbines are running by then. Six hundred would empty me by August."),
        data: on("You get a monthly average. That's what the Accord says and that's what we send.", "I'd publish daily tomorrow if the first day's figure weren't going to cause a scene."),
        draw: on("Everybody looks up the hill at my dam. Has anyone counted the pumps on the way down?", "I don't need Korsa punished. I need somebody to say out loud that it isn't all me."),
        body: on("The Commission's good at measuring. Let it measure.", "A joint office is fine. I'd even give them desks. What I can't have is a fax telling me to open a gate."),
        money: on("I'll have more electricity than I can use by the third year. I'd sooner sell it to a neighbour than waste it.", "Honestly, the power sale is what makes the sums work. Ask me for it and watch how fast I say yes."),
        loan: on("The loan's between us and Valtessa.", "Get me three more years on that loan and you can have most of what you came for."),
        panel: on("Scientists are welcome. They should bring boots.", "They've been fair to us. I'd keep them."),
        lift: on("You can't close a road on me on Friday and ask for water on Saturday.", "Take the measures off and my prime minister stops ringing me every hour. It's worth more than it looks."),
      },
    }),
    seat({
      id: "kor", name: "Korsa", capital: "Meshed Tarn", line: "In the middle. Wheat, canals, and the road that everybody uses.",
      about: ["Twenty-four million people, most of them fed by what the canals water. The only good road from Valtessa to the mountains runs across it.", "It has the Accord, which it likes, and a government with a majority of three, which it likes less."],
      envoy: { name: "Davit Meral", post: "Ambassador at large", manner: "Courteous and patient. Has been doing this since the last accord, and was in the room." },
      brief: {
        open: ["Ambassador, the whole week will be about the dam, and we'd be very happy for it to stay that way.", "The canals were lengthened in 2018 and again in 2021. We're drawing 262 cubic metres a second. The Accord gives us 180. Nobody decided this. It happened one farm at a time, and there are four hundred thousand people living on the difference."],
        interests: ["A river that arrives when it's expected.", "Time and money to mend the canals, which lose a third of what we put in them.", "The road open. We live on it."],
        weak: ["The gauges above and below us don't agree, and sooner or later somebody will subtract one from the other.", "The farm vote holds the government up."],
        home: "If we cut the canals this season there'll be tractors outside the parliament by April. Three of our own members have already said which way they'd vote.",
        secret: "We take nearly half as much again as the Accord allows.",
        caught: "Somebody has subtracted one gauge from the other. Korsa has been taking 262 from a river that it's allowed to take 180 from.",
      },
      objectives: aims(["must draw=none,trust,back :: No cut to the canals this season", "must fill=five,seven,rain :: A slower filling than three years", "want money=power,both :: Cheap power from Kessin", "want draw=back :: Money to mend the canals", "want low=low450,low600 :: At least 450 in a dry year", "give data=daily,gauges :: You could open the gauges, if the past is left alone"]),
      worth: worth(`
        fill -4 -6 2 4 3
        low -3 -2 3 2
        data 0 1 0 -4
        draw 2 2 1 -12
        body 0 1 2 -2
        money -1 5 1 6
        loan 0 0 1
        panel 0 0 1
        lift -1 1 3`),
      also: [{ if: "draw=back & money=fund,both", n: 3 }, { if: "draw=back & data=gauges", n: 2 }], floor: 11,
      never: [never("draw=cut")],
      talk: {
        hello: "Come in, sit down. They've found some decent coffee at last. How are you bearing up?",
        want: "We'd like the river to turn up in April, as it has since my grandfather's day. And we'd like nobody to do anything sudden.",
        like: ["{O} would be received very warmly at home. I may even be allowed to take the credit.", "Ah. {O}. Now that is a civilised idea."],
        could: ["{O}. I think that we could find our way to that.", "I've no quarrel with {o}. I'd want to see what it's sitting next to."],
        dislike: ["{O} would be awkward for us. I say awkward. You should hear what they say at home.", "I was hoping you wouldn't say {o}."],
        never: ["I'm afraid that {o} would finish the government. And then you'd be talking to the other lot.", "No, my friend. Not {o}. I couldn't put my name to it and go home."],
        threat: "I was in this room in 1996 when a man said something like that. I can't now remember his name.",
        paper: "May I keep this? Thank you. It's always a pleasure to see something with a number in it.",
        lost: "Forgive me, I'm an old man and it's a noisy room. Do you mean the filling, the dry years, our canals, or the money?",
        deny: "We take what the Accord allows. I helped to write the Accord.",
        signs: "We can sign this. I'd like to do it today, before anyone improves it.", near: "We're most of the way there. One thing still sticks.", no: "I'm sorry. I can't take that home.",
      },
      on: {
        fill: on("We don't object to a dam. We object to having one all at once.", "Five years we can manage. Three, and I lose the spring wheat, and then I lose the government."),
        low: on("There has to be a number for a bad year. There wasn't one in 1974, and I've regretted it ever since.", "450 is the number. At 300 the lower canals go dry. At 600 you'd be taking it from us to give to Merenia, and we'd both know it."),
        data: on("We've always sent in our returns. Promptly, too.", "Daily figures, by all means, from now on. What I'd like to avoid is a conversation about last year."),
        draw: on("Our share was settled in 1974, and I see no reason to open it up.", "It would be possible to take less. It would take three seasons, and somebody would have to help with the canals. I haven't said this."),
        body: on("The Commission does what it can. One is fond of it.", "A technical office would suit us very well. It would give us all somebody to blame."),
        money: on("If there's to be a great deal of electricity next door, we'd be glad to buy some.", "Power for the pumps is the one thing that would make my farmers forgive the dam."),
        loan: on("I don't believe that we've been told anything about the loan. Have you?", "If a banker's timetable is emptying my river, I'd like to meet the banker."),
        panel: on("They were very polite about our canals, which was good of them.", "Let them stay. It's harder to quarrel in front of scientists."),
        lift: on("That road feeds us as well. I'd like to see it busy again.", "The sooner the better. Every day it's shut costs us more than it costs them."),
      },
    }),
    seat({
      id: "mer", name: "Merenia", capital: "Port Amrel", line: "The delta. Last in the queue, and the sea's behind it.",
      about: ["Nine million people on low ground between a shrinking river and a rising sea. Rice, prawns, and a port that silts up.", "When the river's weak the salt comes in. It's now forty-one kilometres inland."],
      envoy: { name: "Dr Anaya Pell", post: "Minister of Water", manner: "A hydrologist. Exact, tired and very angry, in that order." },
      brief: {
        open: ["Minister, you're the one whose people will run out of drinking water, and so you'll have the room's sympathy. Sympathy runs out on about Wednesday.", "Be careful with the crop figure. The department measured the loss against 2019 because 2019 was the last full survey. It was also the wettest year for thirty years. Measured against an ordinary year we've lost 19 per cent and not 34. It's still very bad. It just isn't what we said."],
        interests: ["A number for a dry year, in writing, that somebody has to keep to.", "Help with sea walls and drinking water, now.", "To see the gauges for ourselves."],
        weak: ["We've nothing that the others need, except the right to go on complaining.", "If the crop figure goes, people will wonder about the salt figures too, and those are true."],
        home: "Port Amrel had water on alternate days last month. The opposition has a slogan. It's \"Six hundred\".",
        secret: "Our crop-loss figure is measured from an unusually wet year, which makes it look nearly twice as bad.",
        caught: "Merenia's 34 per cent crop loss was measured against the wettest year for three decades. An agency has worked out the real one.",
      },
      objectives: aims(["must low=low450,low600 :: At least 450 in a dry year", "must money=fund,both :: A fund for the delta", "want fill=seven,rain :: A filling that slows down when it's dry", "want data=daily,gauges :: Daily figures for everyone", "want draw=back,cut :: Korsa back to its share", "give body=advise,office :: You'd like orders that bind, but you could do without them"]),
      worth: worth(`
        fill -6 -7 1 5 5
        low -7 -5 4 8
        data -3 -1 3 4
        draw -1 -2 3 5
        body -1 0 2 4
        money -3 -1 4 5
        loan 0 0 1
        panel 0 -1 2
        lift 0 1 1`),
      also: [], floor: 15, never: [never("low=low300", "money=fund,both"), never("fill=three")],
      talk: {
        hello: "Hello. I've got eleven minutes before I ring home to ask if the taps are on.",
        want: "A number. In a dry year, this much water reaches the delta, and it's nobody's favour. After that, help with the salt.",
        like: ["{O}. Good. That's the first useful thing that anyone's said to me since Sunday.", "Yes. {O}. I can show people that and they'll understand it."],
        could: ["{O} isn't what we asked for. It would do, if the dry-year number's right.", "I can carry {o}. Somebody at home will call me names for it."],
        dislike: ["{O} means more salt. I can tell you how many kilometres, if you like.", "That's a comfortable thing to propose from upstream. {O}. Have you seen the delta?"],
        never: ["No. {O} is a decision to let the delta go. I won't be the one who signs it.", "I've just run {o} in my head, and there are four towns that aren't there at the end of it."],
        threat: "You can't frighten us with less. We've already got less.",
        paper: "Thank you. I'll check it, because I check everything. If it's right, I'll say so.",
        lost: "I don't know what you're asking me. Is it the dry-year number, the filling, the gauges or the fund?",
        deny: "The crop figure comes from our own survey. I stand behind the survey.",
        signs: "Yes. We'd sign that. I'd like to read it twice, and then yes.", near: "It's nearly safe. Nearly isn't a word that I can use about drinking water.", no: "That leaves us where we were, with a certificate.",
      },
      on: {
        fill: on("Every month that the gates are shut, the salt moves up. I don't care how many years it takes as long as it stops when the rain does.", "If it slows in a dry year I can live with almost any number of years. It's the bad summer I'm afraid of. It isn't the date on the plaque."),
        low: on("Six hundred cubic metres a second. Below that the sea comes in.", "Six hundred keeps the salt out. At 450 we lose some fields and no towns. Below that I start losing towns."),
        data: on("I want the gauges. Daily, and I want to be able to go and look at them.", "I've had a monthly average of a day when there wasn't any water. You can imagine what it looked like. It looked fine."),
        draw: on("There's water going missing between Tarn Bridge and us, and it isn't evaporating.", "I've done the subtraction. I think you have too. I'd sooner that Korsa said it than that I did."),
        body: on("The Commission wrote to Ardevan in January. It had a very nice reply.", "I'd like orders. I'd settle for an office with our engineers in it, if the number's good."),
        money: on("The delta needs sea walls and a second water main. We didn't ask for the dam, and we shouldn't have to pay for what it does.", "The fund matters more to me than the cheap power. You can't drink electricity."),
        loan: on("Somebody lent them a great deal of money to do this. I'd like to know what was in the small print.", "If the loan's what's driving it, then move the loan. It's only paper. The river isn't."),
        panel: on("They're the first people to take a sample in the delta since 2014.", "Keep them. Please. I've been the only one counting for a long time."),
        lift: on("Measures at the border don't put any water in the river.", "Drop them. They let everyone talk about lorries."),
      },
    }),
    seat({
      id: "val", name: "Valtessa", capital: "Lenz", line: "Not on the river at all. It lent the money.",
      about: ["Rich, flat, and nowhere near the Sarrow. Its export bank put up seventy per cent of the cost of Kessin.", "It's hosting the talks. It would like to be thought of as a neighbour."],
      envoy: { name: "Lucan Ferro", post: "Deputy Minister of Finance", manner: "Smooth, well prepared, and always slightly ahead of the agenda." },
      brief: {
        open: ["Deputy Minister, everyone in the room thinks that we're the hotel. Let them, for as long as it lasts.", "Clause 14 is the thing. When the credit committee approved Kessin it wanted something in return for the risk, and what it got was a date. Eighty per cent full by the end of next November, or the rate triples. We told the press that there were no conditions on how the dam is run. That was true of every clause but one."],
        interests: ["The loan repaid. It's four per cent of the export bank's book.", "To go on being the country that gets asked.", "Calm. A war on the road to the mountains would be bad for everybody and very bad for our lorries."],
        weak: ["If Clause 14 gets out, the dry river has our name on it.", "An Ardevan that can't pay is worse for us than an Ardevan that pays late."],
        home: "The opposition has asked twice what was in the contract. The finance minister has said twice that there was nothing of interest.",
        secret: "A clause in our loan makes Ardevan fill the dam by next November or pay three times the interest.",
        caught: "Clause 14 of the Kessin loan is in three newspapers. Valtessa had said there were no conditions.",
      },
      objectives: aims(["must money=power,both :: Power sales, so that the loan gets repaid", "must body=none,advise,office :: No body that could order a dam to stop earning", "want panel=stay,none :: Stay in the middle of whatever happens next", "want loan=none,keep :: Leave the loan as it is", "want data=daily,gauges :: Figures that you can show an auditor", "give loan=later :: You could wait three years. You'd want to be asked nicely"]),
      worth: worth(`
        fill 1 4 2 -2 1
        low 0 1 0 -2
        data 0 0 2 2
        draw 0 0 1 0
        body 1 1 1 -4
        money -2 5 -2 3
        loan 2 3 -3
        panel 0 0 2
        lift -3 1 4`),
      also: [{ if: "loan=later & money=power,both", n: 2 }], floor: 8, never: [never("loan=later", "money=power,both")],
      talk: {
        hello: "Welcome, welcome. Is the hotel all right? I can have a word with them.",
        want: "Stability. I know that it sounds like nothing. Try running a bank without it.",
        like: ["{O}. I think that we could be very helpful about that.", "We'd been hoping that somebody would suggest {o}."],
        could: ["{O} seems perfectly reasonable.", "I don't see a difficulty with {o}. I'd want to check, but I don't see one."],
        dislike: ["{O}. That has a cost, and I notice that you've not said whose.", "I'd be careful with {o}. Lenders have long memories and short tempers."],
        never: ["I'm afraid {o} isn't something that our credit committee would look at.", "No. I'm sorry. {O} would be the end of our part in this."],
        threat: "I do wish that people wouldn't. It makes the markets open badly and nobody's got what they wanted by lunch.",
        paper: "How interesting. May I ask where you got it? No, don't tell me.",
        lost: "I want to be sure that I've understood. Are you asking about the financing, the power sales, or how the dam's run?",
        deny: "There are no conditions on how the dam's operated. We said so at the time, in writing.",
        signs: "We'd be content with that. I can have a pen brought.", near: "I think that there's a version of this that we could support.", no: "I don't see what's in it for the people who paid for it.",
      },
      on: {
        fill: on("It's for the countries on the river to say. We only ask that it gets finished.", "A dam that's half full earns half the money. We could bear five years. I'd have to have a difficult meeting first."),
        low: on("We've no view on flows. Within reason.", "Six hundred means idle turbines. Idle turbines mean late payments. You'll see why I'd mind."),
        data: on("Open figures help everyone. Lenders most of all.", "I'd quite like to know what's in that reservoir myself."),
        draw: on("That's between Korsa and the river.", "We buy their wheat. I'd rather not be quoted on how they water it."),
        body: on("A strong Commission sounds splendid. One would want to look at how strong.", "An office is fine. Binding orders over an asset that we've a charge on, no."),
        money: on("If Kessin's power is sold across the border, the whole thing pays for itself. It's the best idea on the table.", "I'd put something into a fund if the power sales were in the same document. In that order."),
        loan: on("The loan's an ordinary commercial loan.", "There's room to move on the date. There's always room. It has to be worth somebody's while."),
        panel: on("We'd be happy to pay for the rooms.", "Keep them here. It keeps the talks here as well."),
        lift: on("Every lorry on that road is insured in Lenz. Do please open it.", "I'll trade you almost anything for the road."),
      },
    }),
  ],
  secrets: [
    secret("pace", "ard", 4, "18|eighteen|31|thirty|faster|too fast|twice as fast|fill level|how full|real figure|wrong figure|satellite", "d3 d4 d17", "Ardevan's reservoir was at 31 per cent and not at 18, because of the deadline in the loan.", "Well. That's our reservoir, and that's about the right number. I've been waiting for somebody to turn up with that. We're not doing it for fun. Read the loan. Clause 14. Then come back and shout at the right person."),
    secret("draw", "kor", 4, "262|more than 180|more than your share|over your allocation|overdraw*|taking too much|taking more|missing water|extra water|hask", "d7 d19 d17", "Korsa was drawing 262 cubic metres a second. The Accord allows 180.", "I see. Yes. One always hopes to have retired by the time it comes out. It's true, and it's four hundred thousand people. If I'm given time, and some help with the canals, I'll bring it down. If I'm given a headline, I can't."),
    secret("crop", "mer", 3, "34|thirty four|wet year|wettest|2019|crop figure*|baseline|crop loss*", "d9 d10", "Merenia measured its crop loss from the wettest year for three decades. The loss against an ordinary year was 19 per cent.", "It was the last full survey. I said at the time that we should print the year next to the number, and somebody took the year out. It's nineteen. Nineteen is still a fifth of everything we grow. Thank you for showing me before you showed them."),
    secret("loan", "val", 6, "clause 14|condition*|deadline|rate triples|interest rate|9.4|small print|80 per cent|november", "d11", "Valtessa's loan made Ardevan reach 80 per cent by November or pay three times the interest.", "Ah. I did wonder which of them would leave that on a photocopier. Very well. Yes, there's a date, and yes, it was a mistake to say that there wasn't. I think you'll find us flexible. I'd be grateful if we could be flexible in private."),
  ],
  docs: [
    doc("d1", "The Sarrow Waters Accord", "The Accord, Articles 2, 4 and 9", "12 June 1974", "paper", "all", 0, "reliable", [
      "Article 2. The Republic of Korsa may abstract from the main stream not more than one hundred and eighty cubic metres a second, measured as a monthly mean.",
      "Article 4. The upstream State shall take no step which causes appreciable harm to the States below it, and shall consult them before undertaking works.",
      "Article 9. Any difference arising under this Accord shall be settled by friendly discussion."], "All of it's genuine. Article 9 is the whole trouble.", { bears: "draw body low", weighs: "kor ard" }),
    doc("d2", "Statement on the filling of Kessin", "Ministry of Energy, Torvald", "1 March", "press", "all", 0, "mixed", [
      "As of this morning the Kessin reservoir stands at 18 per cent of capacity. Filling is proceeding on the five-year schedule announced last autumn.",
      "Releases at the dam have been maintained throughout. Low flows recorded downstream reflect a dry winter."], "The true figure that morning was 31 per cent.", { bears: "fill data", settled: settledBy("d3 d4 d17", "contradicted") }),
    doc("d3", "Reservoir telemetry, daily", "Kessin control room. Not for circulation", "2 March", "table", "ard", 0, "reliable", ["Read from the two sensors on the upstream face. Both agree to within half a per cent."], "These are the real readings.", { bears: "fill data", weighs: "mer kor", table: { head: ["Date", "Level (m)", "Full", "Released (m\u00b3/s)"], rows: [["9 January", "611.2", "4%", "520"], ["31 January", "624.0", "15%", "340"], ["14 February", "631.8", "23%", "310"], ["2 March", "638.5", "31%", "295"]] } }),
    doc("d4", "Kessin from orbit", "Halcyon Earth, commercial imagery. Analyst's note", "27 February", "picture", "mer val", 2, "reliable", [
      "Surface area of the lake on 26 February: 212 square kilometres. Using the published survey of the valley, that's between 27 and 33 per cent of capacity.",
      "If filling goes on at the February rate, the reservoir passes 80 per cent in the autumn of next year.",
      "We can't see why an operator on a five-year schedule would be doing this. Somebody may have a reason."], "Right, and the last line was the useful one.", { bears: "fill data", weighs: "ard val kor", settled: settledBy("d3 d17", "confirmed") }),
    doc("d5", "Flow at the Commission's gauges", "Sarrow Basin Commission, monthly bulletin", "28 February", "table", "all", 1, "reliable", ["Monthly means in cubic metres a second. Rain and side streams between Tarn Bridge and Dellmouth come to about 20 at this season.", "The Commission draws no conclusions."], "Accurate. Take one column from the other and you have what Korsa takes out.", { bears: "draw low", weighs: "kor", table: { head: ["Month", "Tarn Bridge (into Korsa)", "Dellmouth (into Merenia)"], rows: [["December", "742", "497"], ["January", "571", "330"], ["February", "438", "196"]] } }),
    doc("d6", "Return of water taken, Korsa", "Ministry of Agriculture, Meshed Tarn", "28 February", "letter", "all", 1, "mixed", [
      "In accordance with Article 2 of the Accord, the Ministry has the honour to report a mean abstraction of 179 cubic metres a second for the month of February.",
      "The Ministry renews to the Commission the assurances of its highest consideration."], "The true figure was 262.", { bears: "draw", settled: settledBy("d7 d19 d17", "contradicted") }),
    doc("d7", "Main canal, pump log", "Canal Authority, Korsa. Internal", "1 March", "table", "kor", 0, "reliable", ["The figure that goes to the Commission is the top line only. This was the previous minister's decision, and nobody has asked us to change it."], "The real log.", { bears: "draw", weighs: "mer ard", table: { head: ["Intake", "Opened", "February mean (m\u00b3/s)"], rows: [["Tarn head", "1961", "179"], ["Hask extension", "2018", "51"], ["Hask north", "2021", "32"], ["Total", "", "262"]] } }),
    doc("d8", "Losses in the delta", "Ministry of Water, Port Amrel", "24 February", "paper", "all", 1, "mixed", [
      "The winter rice crop is down by 34 per cent. Losses are heaviest in the four districts nearest the sea.",
      "The comparison is with the last full survey, carried out in 2019.",
      "The reading of salt at the Amrel intake passed the safe limit for drinking water on eleven days in February."], "The salt is true. The 34 per cent is measured against the wettest year for three decades. Against an ordinary year it's 19.", { bears: "low money", weighs: "", settled: settledBy("d10", "contradicted") }),
    doc("d9", "Rain in the basin, by year", "Commission archive", "4 March", "table", "all", 2, "reliable", ["Basin mean. The long-run average is 610 millimetres."], "Accurate. 2019 stands out if you look for it.", { bears: "low fill", weighs: "ard mer", table: { head: ["Year", "Rain (mm)", "Against average"], rows: [["2011", "402", "\u221234%"], ["2016", "598", "\u22122%"], ["2018", "633", "+4%"], ["2019", "871", "+43%"], ["2022", "587", "\u22124%"], ["2024", "571", "\u22126%"]] } }),
    doc("d10", "Note on the crop figure", "Statistics branch to the Minister. Personal", "25 February", "letter", "mer", 0, "reliable", [
      "Minister, I have to put this in writing. If we compare with the average of 2016, 2018 and 2022 the loss is 19 per cent. We used 2019 because it was the last full survey. It was also the wettest year since 1988.",
      "The press office has taken out the sentence that said so."], "True, and brave of whoever wrote it.", { bears: "money", weighs: "ard val" }),
    doc("d11", "The Kessin loan, Clause 14", "Valtessan Export Bank and the Treasury of Ardevan", "3 October 2022", "paper", "ard val", 0, "reliable", [
      "14.1 The Borrower shall procure that the Reservoir attains not less than eighty per cent of Full Supply Level on or before 30 November of next year (the \"Filling Date\").",
      "14.2 If it does not, the Rate shall be 9.4 per cent in place of 3.1 per cent, and all Receipts shall be paid to the Lender until the Shortfall is made good.",
      "14.3 The Parties shall keep the terms of this Clause confidential."], "Genuine. It's the reason for everything else.", { bears: "loan fill", weighs: "mer kor" }),
    doc("d12", "Valtessa and the Kessin Dam: questions and answers", "Export Bank press office, Lenz", "19 February", "press", "all", 0, "mixed", [
      "Is the loan tied to how the dam's run? No. Operation of the dam is entirely a matter for Ardevan. The loan carries no conditions as to operation.",
      "What's the rate? The rate is commercial."], "Untrue. Clause 14 sets a date for filling.", { bears: "loan", settled: settledBy("d11", "contradicted") }),
    doc("d13", "Movements near the Ost Pass", "Korsan military intelligence, shared with Merenia", "4 March", "intel", "kor mer", 3, "mixed", [
      "Two battalions of the Ardevan 4th Mountain Brigade moved to within thirty kilometres of the Ost Pass between Sunday and Tuesday. Engineers and bridging equipment were seen.",
      "Assessment: consistent with preparation to secure the approaches to Kessin, or with something more than that. Moderate confidence."], "It was a river-crossing exercise. It happens every March, and notice had been given in January.", { bears: "", settled: settledBy("d14", "contradicted") }),
    doc("d14", "Notice of exercise CLEAR WATER", "Ardevan Ministry of Defence, under the Lenz Border Understanding", "29 January", "letter", "ard", 0, "reliable", [
      "Notice is given that elements of the 4th Mountain Brigade will carry out their annual river-crossing exercise in the area of the Ost Pass from 2 to 9 March. About 900 personnel. No live firing.",
      "Copied to the border liaison offices of Korsa and Merenia."], "Genuine. It had been sitting in two in-trays since January.", { bears: "", weighs: "kor mer" }),
    doc("d15", "What it would take to fill Kessin in five years", "Regional Development Bank, staff note", "5 March", "paper", "all", 3, "reliable", [
      "A five-year filling costs Ardevan about 410 million in lost sales over the period. Selling power across the border from year two brings in about 530 million. On those figures a slower filling pays for itself.",
      "This assumes that the existing lender has no objection. We haven't been shown the existing loan. We've asked."], "Sound, and the second paragraph is a hint.", { bears: "fill money", weighs: "ard val kor" }),
    doc("d16", "Salt at the Amrel intake", "Port Amrel Waterworks, daily log", "3 March", "table", "all", 2, "reliable", ["Water above 1.0 isn't safe to drink for long. The town has been on alternate days since 16 February."], "Accurate.", { bears: "low money", weighs: "ard kor val", table: { head: ["Flow at Dellmouth (m\u00b3/s)", "Salt at intake (g/l)", "Distance inland (km)"], rows: [["610", "0.3", "12"], ["450", "0.7", "24"], ["330", "1.0", "33"], ["196", "1.9", "41"]] } }),
    doc("d17", "First report of the joint mission", "Eleven scientists, four countries", "7 March", "paper", "all", "mission", "reliable", [
      "We were shown the control room at Kessin this morning. The reservoir is at 33 per cent.",
      "We then drove down the Hask canal. By our measurement Korsa is taking between 250 and 270 cubic metres a second.",
      "Neither host was surprised. Both gave us lunch."], "Right on both counts.", { bears: "fill draw data", weighs: "ard kor mer" }),
    doc("d18", "Cable: the corridor", "Your embassy in Meshed Tarn", "7 March", "cable", "all", "clash", "reliable", [
      "Customs at Dessa started \"enhanced checks\" at 0600. Queue of lorries was 14 km by noon.",
      "Flour's up 9 per cent in the market since yesterday. Nobody here can tell me who gave the order, and three ministries have told me that it wasn't them."], "True. It was the fourth ministry.", { bears: "lift", weighs: "kor val" }),
    doc("d19", "The Hask pumping station", "Photographs from a retired surveyor, with a covering letter", "5 March", "picture", "", "ask", "unknown", [
      "You asked what's at Hask. I've attached nine photographs. There are eleven pumps there and only three of them are on the map that the Ministry sends to the Commission.",
      "I surveyed the first one. I make the rest about 80 cubic metres a second, when they're all running, and they're always all running."], "He was right to within three.", { bears: "draw", weighs: "kor mer", settled: settledBy("d7 d17", "confirmed") }),
  ],
  pairs: [
    pair("full", "d2", "d4", "Ardevan's statement says 18 per cent. The satellite says about 30."),
    pair("taken", "d5", "d6", "Korsa reports 179. The gauges on either side of it say that about 262 goes missing."),
    pair("wet", "d8", "d9", "Merenia measured its losses against 2019, which was 43 per cent wetter than normal."),
    pair("terms", "d11", "d12", "Valtessa told the press there were no conditions. Clause 14 is a condition."),
    pair("drill", "d13", "d14", "The troops at the Ost Pass were on an exercise that had been notified in January."),
  ],
  inquiries: [
    inquiry("q-sat", "A satellite company", "How full is the reservoir, seen from above?", "d4", { not: "ard" }),
    inquiry("q-loan", "A friend in the Ardevan Treasury", "Why would anybody fill a dam this fast?", "d11", { after: "full" }),
    inquiry("q-hask", "A surveyor who used to work for Korsa", "Where's the rest of the water going?", "d19", { after: "taken", not: "kor" }),
    inquiry("q-drill", "Your own border liaison office", "Did anyone tell us about an exercise?", "d14", { not: "ard" }),
  ],
  first: [
    approach("tone", "home", 1, "There are forty journalists in the lobby and they've all got the same question. What tone do you want to take, walking in?", ["Calm. We're here to fix it :: It makes four paragraphs on an inside page. Two of the other delegations noticed. :: all+2 tension-5", "Firm. We know what we need :: It leads the evening news at home. In Lenz they've stopped smiling at you in the lift. :: tension+3", "Blame somebody :: It's the headline everywhere. Your press office is delighted. Nobody else is. :: all-5 tension+9"]),
    approach("books", "home", 1, "The Commission has asked every government to put its own figures on the table before the talks start. You know what's in yours.", ["Publish what we've got, including the bad part :: It's a very bad hour, and then it's over. Somebody from another delegation crosses the lobby to shake your hand. :: all+6 tension-4", "Send the usual return and say that we're checking it :: The Commission thanks you. It thanks everybody. :: all-1", "Say that our published figures are right :: You've said it now, in writing, with a date on it. :: lied all+1"]),
  ],
  news: [
    news(1, "Lenz Radio", "Four delegations have arrived. The Commission's chair says that she's \"hopeful, in the way that one is on a Monday\"."),
    news(2, "Port Amrel", "Water's on until noon today and off tomorrow. Schools in two districts have closed.", "tension+2"),
    news(2, "Torvald", "The capital had seven hours without power last night. It was the longest cut this winter.", "", { if: "!public.calm" }),
    news(3, "Meshed Tarn", "Farmers' unions have called a meeting for Saturday. They haven't said what about.", "tension+2"),
    news(3, "A Korsan newspaper", "\"Troops at the pass\". It doesn't say whose, until paragraph six.", "tension+5", { not: "ard" }),
    news(4, "Lenz", "Merenia's minister and Ardevan's were seen arguing by the lifts. Then they were seen having a drink.", "tension-3", { if: "trust>52" }),
    news(4, "Lenz", "Two delegations have asked the hotel if their rooms can be moved further apart.", "tension+3", { if: "trust<50" }),
    news("mission", "Kessin", "The minibus got to the dam at nine. Somebody had to go back for the boots."),
    news("clash", "Dessa crossing", "A driver from Valtessa is frying eggs on his engine. It's the most popular photograph of the crisis.", "tension+2"),
    news("late", "The Bank", "The Regional Development Bank says that it has a team ready and would like something to read.", "", { if: "mission" }),
    news("summit", "The Chair", "Madam Chair would like everyone to know that the interpreters' contract ends at midnight."),
  ],
  approaches: [
    approach("a-pell", "mer", 2, "I'm told you've influence here. I've got a town on alternate days. Would you say in public that there should be a dry-year number? I'm not asking you which one.", ["Yes, and I'll say it today :: Thank you. I didn't expect that. I'll remember it on Sunday. :: mer+8 ard-2", "I'll say it in the room, not outside it :: All right. That's something. I'll watch for it. :: mer+2", "Not yet :: I see. No, I do see. :: mer-5"]),
    approach("a-ferro", "val", 2, "A quiet word. If certain papers about financing should come your way, we'd much rather hear it from you than from the radio. I'm sure that we could be useful to you in return.", ["If I find something I'll bring it to you first :: I'm very glad that we understand each other. :: val+6", "I don't make that kind of arrangement :: Of course not. Forget that I said it. :: val-3", "What papers? :: None. None at all. Good heavens. :: val-1"]),
    approach("a-meral", "kor", 3, "I'm asked to find out, very gently, if anybody means to bring up our canals. I'd like to be able to tell them that you don't.", ["I'll raise it with you and with nobody else :: Then you're a friend, and I'll treat you as one. :: kor+8", "It's going to come up. Better from me than from Merenia :: You're probably right. I wish you weren't. :: kor+2 mer+1", "I can't promise you that :: No. Well. I had to ask. :: kor-4"]),
    approach("a-torvane", "ard", 3, "My chief engineer says that some of you have been buying satellite pictures. If you've a question about my dam, ask me. Don't ask the sky.", ["All right. How full is it? :: Fuller than we've said. That's all you're getting today. :: ard+3 lever.ard+1", "We check everybody. It isn't personal :: It feels a bit personal from up there. Fine. :: ard-1", "If you published the truth I wouldn't need to :: And if you'd had six winters in the dark, you'd have some manners about it. :: ard-6 tension+2"]),
    approach("a-drill", "kor", 4, "My generals want to move a brigade up to face the Ost Pass. I've held them until tonight. What do you think?", ["It's an exercise. Look for a notice from January :: I've just sent somebody down to the registry. She says that there's a great deal of dust on it. Thank you. :: kor+7 ard+3 tension-9 :: doc.d14", "Wait a day. It costs nothing :: A day, then. I've told them that it's the phone line. :: kor+2 tension-2", "You have to be ready for the worst :: I was afraid you'd say that. :: kor+1 ard-6 tension+9"], { to: "mer val" }),
    approach("a-mission", "mer", "mission", "The scientists would like to go to the delta tomorrow. It means that they'd miss your dinner.", ["Cancel the dinner. Send them :: Good. I'll make sure that they get some lunch. :: mer+5", "Can they do both? :: They're scientists. They'll be asleep by nine. But thank you for asking them. :: mer+1"], { to: "ard kor val" }),
    approach("a-road", "val", "clash", "My lorries have been standing at Dessa since six this morning. Whoever can open that road will find Valtessa very grateful.", ["I'll press Korsa to open it tonight :: That's all I ask. :: val+6 kor-2 tension-4", "It opens when the water does :: Then I hope that somebody has fed the drivers. :: val-5 tension+3"], { to: "ard mer" }),
  ],
  publics: [
    open("calm", "Call for everyone to slow down", "Called for a week without statements, in a statement.", "all+2 tension-6"),
    open("rule", "Say that the Accord still holds", "Said that the 1974 Accord is the law on this river until somebody writes a better one.", "kor+3 mer+3 ard-3 tension-1"),
    open("thanks", "Praise the Commission", "Thanked the Commission's staff by name. There are fourteen of them, and it took a while.", "all+1 tension-2"),
    open("corridor", "Hint that the road could close", "Said that \"transit can't be taken for granted\". Everybody knew which road.", "ard-7 val-7 mer-1 tension+10 lever.ard+2 lever.val+2", "kor"),
    open("shut", "Warn that the gates could stay shut", "Said that Kessin \"will be run in the national interest, in all weathers\".", "kor-7 mer-9 tension+11 lever.kor+2 lever.mer+1", "ard"),
    open("court", "Say that you'll go to the courts", "Said that lawyers have been asked to look at \"appreciable harm\".", "ard-6 val-2 tension+6 lever.ard+2", "mer"),
    open("credit", "Talk about the cost of borrowing", "Said that lenders \"notice instability\". The phones started ringing in Torvald at once.", "ard-7 kor-3 tension+7 lever.ard+2", "val"),
  ],
  branch: {
    mission: { title: "They let the scientists in", body: ["On Thursday night, somebody at the bar said that it was odd to be arguing about a river that nobody had been to look at. By midnight all four delegations had agreed to a joint mission. By morning it was in a minibus.", "You have two more days before the summit, and there's something new on the table: whether the mission stays on."] },
    clash: { title: "The road is shut", body: ["At six on Friday morning customs officers at Dessa began to open every lorry. By noon the queue was fourteen kilometres long and three governments had put out statements about it. Someone burned a flag in Torvald. It was the wrong flag.", "The summit's been brought forward to tomorrow. You have today, and whatever gets signed will now have to deal with the border as well."] },
  },
  meters: [
    meter("salt", "Salt at Port Amrel", "km inland", 0, -1, 16, "41 42 44 52 47 46", "low:low300 -3 -5, low:low450 -14 -17, low:low600 -20 -26, fill:three 3 4, fill:five -3 0, fill:seven -5 -2, fill:rain -4 -9, draw:back -4 -2, draw:cut -5 -4, money:fund -2 0, money:both -2 0"),
    meter("power", "Hours without power in Torvald", "a day", 1, -1, 2.6, "5 4.6 4 3.8 3.4 3", "fill:three -2.4 0, fill:five -1.6 0, fill:seven -0.6 0, fill:rain -1.3 0.5, low:low600 1.2 1, low:low450 0.3 0.4, loan:later -0.9 -0.2, money:power -0.6 0, money:both -0.6 0, lift:now -0.2 0"),
    meter("wheat", "Korsa's wheat harvest", "m tonnes", 1, 1, 1.4, "7.1 6.4 6.3 4.6 5.9 6", "fill:three -0.5 -0.3, fill:five 0.5 0.2, fill:seven 0.9 0.4, fill:rain 0.8 0.9, low:low450 0.3 0.5, low:low600 -0.1 0.1, draw:back 0.5 0.4, draw:cut -1.4 -0.8, money:power 0.4 0.2, money:both 0.5 0.3, lift:now 0.2 0"),
  ],
  badYear: "In the third year it doesn't rain.",
  after: [
    { year: 1, if: "!signed", good: false, text: "Everybody goes home on Monday. The Commission publishes the gauges on the last day of the month, as usual." },
    { year: 2, if: "!signed", good: false, text: "The reservoir reaches 80 per cent in November, two days before the date in the loan. There's a ceremony. Port Amrel moves to water every third day." },
    { year: 3, if: "!signed", good: false, text: "It doesn't rain. Ardevan keeps the gates shut, Korsa runs every pump it owns, and the sea reaches the town of Ellin. Forty thousand people leave, and most of them don't go back." },
    { year: 1, if: "loan=later", good: true, text: "Valtessa moves the date. The gates at Kessin open by a third on the same afternoon, and nobody at the Ministry of Energy can remember why it ever seemed so urgent." },
    { year: 1, if: "signed & fill=five,seven,rain & !loan=later", good: false, text: "The rate on the loan triples in November, as it was always going to. Ardevan pays for the slower filling out of its road budget, and then its schools budget." },
    { year: 1, if: "data=daily,gauges", good: true, text: "The first daily bulletin has a mistake in it. An engineer in Merenia rings an engineer in Ardevan, and they sort it out in ten minutes. Neither of them tells a minister." },
    { year: 2, if: "signed & fill=three,none", good: false, text: "The reservoir fills as fast as it ever did. At Tarn Bridge people can walk across in August, and they do, and they take photographs." },
    { year: 2, if: "draw=back & money=fund,both", good: true, text: "Korsa lines the first ninety kilometres of canal. It turns out that it was losing more water than it was hiding." },
    { year: 2, if: "draw=trust,none & signed", good: false, text: "Korsa goes on reporting 179. The gauges go on reporting something else. Everyone's too polite to mention it until the summer." },
    { year: 2, if: "draw=cut", good: false, text: "The tractors come to Meshed Tarn in April. The government falls in May. The new one keeps the meters and sacks the man who put them in." },
    { year: 3, if: "low=low450,low600 & body=office,binding", good: true, text: "It doesn't rain. The joint office rings Kessin on the fourth of June and the gates open on the fifth. It's an awful summer, and every town in the delta gets through it." },
    { year: 3, if: "low=low450,low600 & !body=office,binding", good: null, text: "It doesn't rain. Ardevan lets the water through, nineteen days late, after three letters and a phone call between two prime ministers. Some of the coast's lost. The towns aren't." },
    { year: 3, if: "signed & low=none,low300", good: false, text: "It doesn't rain. The agreement says almost nothing about a year like this one. People look it up, and then they look at each other." },
    { year: 4, if: "money=power,both", good: true, text: "The line to Korsa goes live. Ardevan's power cuts are over, and its electricity board starts sending its neighbours bills, which they pay." },
    { year: 4, if: "panel=stay", good: true, text: "The mission's spring report runs to nine pages. It's the only document about the Sarrow that all four governments have ever quoted in the same week." },
    { year: 5, if: "signed & data=none,monthly", good: false, text: "Nobody quite trusts anybody's numbers. When the agreement comes up for renewal, the first two days go on arguing about what happened in the last five years." },
    { year: 5, if: "signed & data=daily,gauges", good: true, text: "The agreement comes up for renewal. It takes an afternoon." },
  ],
  epilogue: "Everybody here was hiding something, and nobody was the villain. Ardevan's hurry came from a loan. Korsa's extra pumps came from eight years of saying yes to farmers. The river's short because of all of it together, and that's why no two of them could have fixed it on their own.",
});
