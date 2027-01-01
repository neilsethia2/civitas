import { aims, approach, clause, crisis, doc, inquiry, meter, never, news, on, open, pair, seat, secret, settledBy, worth } from "../write";

export const winter = crisis({
  id: "winter", title: "The Winter Line", kind: "Energy", place: "From Dravia to Senn", minutes: 50, difficulty: "Hard",
  line: "In the coldest week of the year, the gas stops. Four countries share one pipe, and each has an explanation.",
  situation: [
    "One pipe carries gas from the Dravian fields, across Corvane, to the cities of Maravel and then on to the small, cold country of Senn. On 6 January the pressure fell by more than half. It hasn't come back.",
    "Dravia says that a compressor has failed. Maravel says that Corvane's stealing. Corvane says that it hasn't been paid. Senn says that it has nine days left, and that was on Saturday.",
    "It's minus nineteen outside. You're meeting in the boardroom of a power station in Maravel, because it's warm.",
  ],
  map: {
    shapes: [
      { seat: "dra", d: "M360 24 L580 30 L590 200 L500 224 L430 180 L372 120 Z", at: [500, 176] },
      { seat: "cor", d: "M222 70 L360 24 L372 120 L430 180 L390 262 L290 260 L232 190 Z", at: [300, 214] },
      { seat: "mar", d: "M40 120 L222 70 L232 190 L290 260 L250 340 L120 350 L46 270 Z", at: [140, 292] },
      { seat: "sen", d: "M290 260 L390 262 L440 320 L408 384 L310 392 L250 340 Z", at: [350, 364] },
    ],
    lines: [
      { kind: "pipe", d: "M520 78 C460 96 420 110 372 120 C320 132 280 150 232 168 C190 184 160 200 150 226 C146 260 230 300 268 312 C300 322 320 322 340 322" },
    ],
    marks: [
      { kind: "site", text: "Tovar field", at: [520, 78] }, { kind: "site", text: "Pump station nine", at: [330, 129] },
      { kind: "city", text: "Maravel city", at: [110, 200] }, { kind: "city", text: "Sennheim", at: [340, 322] },
      { kind: "site", text: "Aldersea stores", at: [90, 246] }, { kind: "site", text: "Repair crew", at: [400, 100], if: "mission" },
    ],
  },
  history: [
    { when: "1978", text: "The pipe's built by a country that no longer exists. It leaves four new ones sharing a tap." },
    { when: "1994", text: "The first winter with no gas. It lasts four days, and everyone promises to build another pipe." },
    { when: "2009", text: "Maravel builds the stores at Aldersea. It doesn't tell anyone how big they are." },
    { when: "2016", text: "A twenty-year contract. Dravia promises 84 million cubic metres a day, at a price that looked high at the time." },
    { when: "2023", text: "The market price goes to twice the contract price. Dravia begins to talk about \"fairness\"." },
    { when: "6 January", text: "The pressure drops." },
  ],
  inForce: [
    { name: "The Winter Line Contract, 2016", says: "84 million cubic metres a day, at a fixed price, until 2036. Dravia may send less only \"for reasons beyond its control\"." },
    { name: "The Corvane Transit Agreement, 2016", says: "Corvane lets the gas through and is paid in cash. It isn't allowed to take any." },
  ],
  bodies: [
    { name: "The Pipeline Office", about: "Nine engineers from four countries who've kept the thing going since 1978. They ring each other up. It isn't official." },
    { name: "The Northern Bank", about: "Will lend against anything that it can measure." },
  ],
  known: ["Pressure in the pipe fell by more than half on 6 January.", "It's minus nineteen in Sennheim and it's going to stay there.", "The contract price is about half of what gas now sells for."],
  unverified: ["Dravia says that a compressor failed at the Tovar field.", "Maravel says that its stores are 38 per cent full.", "Senn says that it'll run out on 19 January."],
  unknown: ["How much gas Dravia has really got.", "How much goes missing in Corvane.", "Who's been talking to whom."],
  days: ["Monday 12 January", "Tuesday 13 January", "Wednesday 14 January", "Thursday 15 January", "Friday 16 January", "Saturday 17 January", "Sunday 18 January. The summit"],
  needs: ["dra", "cor", "mar"],
  clauses: [
    clause("flow", "How much gas, and when", "the gas", "What does Dravia undertake to send?", "gas|flow|supply|pressure|how much|deliver*|84|send*|tap", ["full :: All 84 million, within a week :: all 84 million in a week :: 84|full*|all of it|contract amount", "part :: Sixty now, rising to 84 by spring :: sixty now and the rest by spring :: sixty|60|spring|rising|part*", "real :: What the field can really give, shared out by need :: whatever the field can really give, shared by need :: really|real|share*|by need|honest|field can :: w4"]),
    clause("price", "The price", "the price", "What does it cost?", "price*|cost|cheap*|market|contract price|ceiling|per unit|pay more", ["old :: The contract price :: the contract price :: contract|old|as agreed|same", "mid :: Halfway to the market price, with a ceiling :: halfway, with a ceiling :: halfway|half way|ceiling|cap|middle|split", "open :: The market price :: the market price :: market|open|full price"]),
    clause("meters", "The meters", "the meters", "Who reads the meters?", "meter*|reading*|measur*|who reads|monitor*|inspect*", ["own :: Each country reads its own :: each country reading its own :: own|each|as now", "all :: Everyone sees every meter, live :: everyone seeing every meter :: everyone|everybody|live|shared|all see", "office :: The Pipeline Office reads them all :: the Pipeline Office reading them :: office|engineers|pipeline office|independent"]),
    clause("toll", "What Corvane gets for letting it through", "the transit fee", "How's Corvane paid?", "toll|transit|fee|corvane's share|paid for|letting it through|percentage|cut", ["cash :: In cash, as now :: cash, as now :: cash|as now|money", "gas :: In gas, five per cent, written down :: five per cent of the gas, written down :: five|5|in gas|percentage|per cent|written down", "rise :: In cash, and a third more of it :: a third more, in cash :: third|more|raise|increase|higher"]),
    clause("store", "The stores at Aldersea", "the stores", "What happens to the gas that Maravel has put by?", "store*|storage|aldersea|reserve*|lend*|tank*|put by", ["lend :: Maravel lends Senn three weeks' worth :: three weeks' worth, lent to Senn :: lend*|loan|three weeks|borrow*", "pool :: One reserve for everyone, kept at Aldersea :: one reserve for everybody :: pool|one reserve|shared|everyone|everybody|common :: w7"]),
    clause("debt", "What Corvane owes", "the debt", "What's done about Corvane's unpaid bills?", "debt*|owe*|arrears|bill*|unpaid", ["pay :: Paid before the gas comes back :: paying it first :: first|before|now|in full", "slow :: Paid off over five years :: five years to pay :: five|years|slowly|instal*|over time", "drop :: Written off :: writing it off :: write|writing it off|written off|forgive*|cancel*|drop*|wipe*"]),
    clause("fix", "The repair crew", "the repair crew", "Do the engineers go on working together?", "repair*|crew|engineer*|maintenance|compressor*", ["home :: They finish the job and go home :: sending them home when it's done :: home|finish|done", "stay :: They stay, and they look after the whole line :: keeping them on for the whole line :: stay*|keep*|whole line|permanent"], "mission"),
    clause("guards", "The soldiers at pump station nine", "the soldiers", "When do the soldiers leave?", "soldier*|guard*|troops|station nine|pump station|army", ["flow :: When the gas is flowing :: when the gas is flowing :: flow*|when|gas is", "now :: As soon as this is signed :: leaving on signature :: now|signature|signed|at once|immediate*"], "clash"),
  ],
  seats: [
    seat({
      id: "dra", name: "Dravia", capital: "Tovarsk", line: "Owns the gas. Says that something broke.",
      about: ["A third of the government's money comes down that pipe in the other direction.", "It sells at a price that it agreed ten years ago, and it's minded every day for three years."],
      envoy: { name: "Anton Reshko", post: "Chairman of Dravian Gas", manner: "Genial, enormous and never in a hurry. Tells stories. Listen to the end of them." },
      brief: {
        open: ["Chairman, the compressor did fail. It was mended on the eighth.", "The field's dying. Tovar gave 91 million a day in 2016 and it gives 58 now, and there'll be less next winter. We can't keep the contract this year or any other year. If the customers find out, they'll build a pipe to somewhere else. If the Bank finds out, it'll want its money. So it's a compressor."],
        interests: ["A better price for less gas.", "Time to open the new field at Karsk, which needs a loan, which needs a contract.", "Nobody saying \"running out\" in front of a banker."],
        weak: ["The engineers at the field all know, and they all have cousins.", "A compressor takes two days to mend. It's been a week."],
        home: "The pensions are paid out of the gas. The president knows about the field. He's asked not to be told again.",
        secret: "The field's running out, and we couldn't send the full amount if we wanted to.",
        caught: "The Tovar field survey's been published. Dravia can't send what it's promised, and has known it for two years.",
      },
      objectives: aims(["must price=mid,open :: A better price", "must flow=none,part,real :: No promise of the full 84", "want debt=pay,slow :: Corvane pays what it owes", "want meters=all,office :: To know where your gas goes", "want toll=none,cash,gas :: No extra for Corvane out of your pocket", "give flow=real :: You could tell them the truth, if it came with a price"]),
      worth: worth(`
        flow 2 -12 -2 -2
        price -4 -6 5 7
        meters -1 -2 3 2
        toll 0 1 -1 -1
        store 0 0 -1
        debt -1 5 3 -5
        fix 0 0 2
        guards -4 -2 4`),
      also: [{ if: "out.well & flow=real", n: 7 }, { if: "flow=real & price=mid,open", n: 2 }], floor: 9, never: [never("flow=full"), never("price=old", "flow=real & debt=pay")],
      talk: {
        hello: "My friend! Sit by the radiator. It's my gas, you may as well enjoy it.",
        want: "What does any shopkeeper want? A fair price, and to be paid. My grandmother had a shop. I'll tell you about her some time.",
        like: ["{O}. Ha! You should have come last year.", "Now that's {o}, and that's a thing I can drink to."],
        could: ["{O}. Why not. I've eaten worse.", "We can talk about {o}. I don't say yes. I say that my ears are open."],
        dislike: ["{O}. My grandmother would've chased you out with a broom.", "You want {o}, and what do I get? The pleasure of your company?"],
        never: ["No. I can't give you {o}. I don't mean I won't.", "{O}? You may as well ask me for the moon. I'd sell you the moon, if I had it."],
        threat: "You're sitting in a warm room, threatening the man who keeps it warm. Have some tea.",
        paper: "What's this? Let me get my good glasses. Hm. Somebody's been busy.",
        lost: "You talk like a contract. Is it the gas, the price, the meters or what Corvane owes?",
        deny: "It's a compressor. They're very big and they break. I'll send you a photograph.",
        signs: "I'll sign. Give me your hand first. Paper's only paper.", near: "We're haggling now. Good. I was getting bored.", no: "This isn't an offer. It's a sad letter.",
      },
      on: {
        flow: on("The compressor's broken. When it's mended, you'll have your gas.", "I'll tell you what my grandmother said. Never sell a goose twice. I can't send you 84. Ask me why, and bring a friend who can count."),
        price: on("You've been paying yesterday's price for today's gas. For three years I've said nothing. Well, not nothing.", "Halfway would do it. Halfway and a ceiling, and I can go to the Bank with a straight face."),
        meters: on("What I put in at one end and what comes out at the other aren't the same number. I'm only a simple man, but I've noticed.", "Let everyone look at everything. Just start at the Corvane end, would you?"),
        toll: on("We pay Corvane to let it through. We've never paid them to help themselves.", "Give them their five per cent and write it down. They're taking more than that now."),
        store: on("What Maravel has in its cellar's between Maravel and its conscience.", "I'd say there's more down there than they've told you. I sold it to them. I keep receipts."),
        debt: on("Two winters they haven't paid. Two!", "Five years. Fine. I'd sooner be paid slowly than not."),
        fix: on("Those nine engineers are the only government that's ever worked on this line.", "Keep them. If there's any bad news to come, I'd like it to come from them."),
        guards: on("There are rifles at my pump station. Mine, I say, I mean ours. You don't put a rifle next to a gas pump.", "Get the soldiers away from there. I've seen what happens. I was young, and I ran very fast."),
      },
    }),
    seat({
      id: "cor", name: "Corvane", capital: "Bistra", line: "The pipe goes through it. It hasn't paid its own bill for two winters.",
      about: ["Poor, flat and in the way. The transit fee pays for its schools.", "Every time that the line stops, everybody looks at Corvane first."],
      envoy: { name: "Mirela Costan", post: "Energy Minister", manner: "Sharp, funny and sick of being called a thief." },
      brief: {
        open: ["Minister, they're going to call us thieves. The awkward thing is that we've been taking about six per cent.", "There's an old valve at station nine that goes to the city's heating. It was put in for one cold week in 1994, and nobody's ever turned it off. Two hundred thousand flats in Bistra are on it. If you close it, they freeze, and if you admit it, we lose the transit agreement."],
        interests: ["Keeping Bistra warm.", "Being paid in something that doesn't lose its value by Thursday.", "The debt gone, or at least gone quiet."],
        weak: ["If anyone ever puts the two meters side by side, it's over.", "We owe 340 million."],
        home: "My own mother's flat is on that valve. So's the president's. So's the leader of the opposition's.",
        secret: "We've been taking about six per cent out of the pipe since 1994 to heat the capital.",
        caught: "Corvane has been taking gas through an old valve at station nine for thirty years. About six per cent of everything.",
      },
      objectives: aims(["must toll=gas,rise :: A better deal for letting the gas through", "must debt=none,slow,drop :: No demand to pay it all now", "want toll=gas :: A share of the gas that you don't have to be ashamed of", "want store=pool :: A reserve that you can draw on too", "want guards=now,none :: Those soldiers off your land", "give meters=all,office :: You could open the meters, once there's nothing to find"]),
      worth: worth(`
        flow -3 4 3 2
        price 0 1 -1 -3
        meters 1 2 -2 -3
        toll -2 -2 6 5
        store -1 -1 4
        debt 0 -10 3 6
        fix 0 0 2
        guards -3 -1 4`),
      also: [{ if: "toll=gas & meters=all,office", n: 4 }, { if: "out.valve & meters=all,office", n: 2 }], floor: 8, never: [never("debt=pay"), never("meters=office,all", "toll=gas,rise")],
      talk: {
        hello: "Come to count the spoons? Sit down. I'm joking. Mostly.",
        want: "To get paid properly for the worst job in the region, and to have one January when nobody calls me a crook.",
        like: ["{O}. Well, well. Somebody's done their homework.", "{O}! Say it again, and say it to the man from Maravel."],
        could: ["{O}. I've had worse offers. This morning, for a start.", "We'd live with {o}."],
        dislike: ["{O}. And what are the children of Bistra meant to burn? The contract?", "Of course. {O}. It's always the one in the middle who pays."],
        never: ["No. {O}, no. You might as well switch us off at the wall.", "I'd have to resign, and then you'd get my deputy. You don't want {o} that badly."],
        threat: "Ooh. And I had you down as the nice one.",
        paper: "Let me see. Is it about me? It's usually about me.",
        lost: "Is that a question or a weather report? Try the fee, the meters, the debt or the gas.",
        deny: "Every cubic metre that comes in goes out. It says so on the form.",
        signs: "Fine. Yes. I'll sign it before my mother's radiator goes off.", near: "Warmer. That's a joke as well.", no: "So everybody gets something and I get a receipt. No.",
      },
      on: {
        flow: on("Ask Dravia. I can only pass on what I'm given.", "There's less coming in at the top than they say. I've got a gauge. I haven't mentioned it, because then somebody'd ask what else I've got."),
        price: on("I don't set it. I can't even pay it.", "If it goes up too far I can't buy any, and then I really will be a thief."),
        meters: on("By all means read the meters. You'll want to bring a coat.", "If we were allowed a share of the gas, openly, you could hang the meters in the town square."),
        toll: on("We get the same fee that we got in 2016. Have you bought an egg lately?", "Pay us in gas. Five per cent, signed for. Do that, and you'll find that a lot of other problems go away by themselves."),
        store: on("Maravel sits on a hill of gas and tells Senn to put on a jumper.", "One reserve for everybody. I'd vote for that with both hands."),
        debt: on("Everyone knows that we owe money. We know. We've got a clock.", "Give me five years and I'll pay. Ask for it now and you'll get a very nice letter."),
        fix: on("My man on that crew has been fixing other people's compressors since 1981.", "Let them have the whole line. They won't tell tales. They'll just mend it."),
        guards: on("There are forty foreign soldiers on my land, next to a pipe, smoking.", "I want them gone. I'd give you something real for that."),
      },
    }),
    seat({
      id: "mar", name: "Maravel", capital: "Maravel city", line: "The big customer. Has somewhere to put gas by.",
      about: ["Thirty-one million people, steelworks, and the second-largest gas stores on the continent.", "It's used to being the one who pays and therefore the one who talks."],
      envoy: { name: "Julian Thorne", post: "Trade Secretary", manner: "Confident and quick, and likes to win. Plays squash with people he's negotiating with." },
      brief: {
        open: ["Secretary, we've told everyone that Aldersea is 38 per cent full. It's 71.", "The ministry's afraid that if we say so, Senn will ask for some and the steelworks will be told to wait. It may be right. But people in Sennheim are burning furniture, and it's going to be very hard to explain the other 33 per cent if it comes out while they're doing it."],
        interests: ["The steelworks running.", "A price that we can plan on.", "Not being the villain on the evening news."],
        weak: ["Dravia knows what it's sold us, and can add.", "You can see how full a store is from the road if you know what to look at."],
        home: "The steel unions are at the door, and so are the churches. They want different things, and they've started to share a tent.",
        secret: "Our stores are 71 per cent full, and we've told everyone that it's 38.",
        caught: "Maravel's stores are almost three-quarters full. It had said 38 per cent, while Senn was burning its furniture.",
      },
      objectives: aims(["must flow=full,part,real :: The gas back on, with a number", "must price=old,mid :: Not the market price", "want meters=all,office :: Somebody to watch Corvane", "want store=none,lend :: Aldersea stays yours", "want toll=cash,gas :: No big rise for Corvane", "give store=lend :: You could lend Senn some. You've got it"]),
      worth: worth(`
        flow -8 6 3 0
        price 0 6 1 -7
        meters -1 -3 5 4
        toll 0 2 1 -3
        store 2 1 -5
        debt 0 1 1 -2
        fix 0 -1 2
        guards 0 2 0`),
      also: [{ if: "out.cellar & store=lend", n: 4 }, { if: "out.cellar & store=pool", n: 6 }, { if: "out.well & flow=real", n: 5 }], floor: 9, never: [never("price=open"), never("store=pool", "out.cellar")],
      talk: {
        hello: "Right, hello. Do you play squash? No? Pity. Let's crack on.",
        want: "Gas in the pipe at a price we agreed. It's not complicated. People keep making it complicated.",
        like: ["{O}. Good. Bank it.", "That's the stuff. {O}. Who do I ring?"],
        could: ["{O}. Yeah, all right.", "I can wear {o}."],
        dislike: ["{O}. So we pay more and get less. Is that the pitch?", "You're asking me to sell {o} to a steelworker. In January."],
        never: ["No. Dead on arrival. {O} isn't happening.", "{O}? I'd be out by the weekend, and rightly."],
        threat: "We're thirty per cent of their sales and half of everybody else's. I don't think that you want to play that game.",
        paper: "Send it to my office. Actually, no, give it to me. Who else has this?",
        lost: "I'm not with you. Gas, price, meters, or the stores?",
        deny: "Thirty-eight per cent. It's on the website. We're sharing the pain.",
        signs: "Done. That's a good deal. Shake.", near: "One more point and I'm there.", no: "I'd be laughed out of the building.",
      },
      on: {
        flow: on("There's a contract. It has a number in it. The number is 84.", "If the field can't do 84 then somebody needs to tell me that to my face. I can plan for bad news. I can't plan for a compressor."),
        price: on("We signed a price. That's what signing means.", "I could go to halfway if there's a lid on it. I'd need to be able to say that I got something."),
        meters: on("About six per cent goes in at one end of Corvane and doesn't come out at the other. I'd like somebody to look into that.", "Live meters, everyone sees them. And before you say it, yes, ours as well."),
        toll: on("They get a fee, and they help themselves. Why would I pay them more?", "If they took five per cent openly I'd save one. I can do that sum."),
        store: on("Aldersea's for emergencies. Ours.", "We could lend Senn some. We could do it tomorrow. It's just that then somebody asks how much is left."),
        debt: on("Dravia's problem.", "Push Corvane too hard and the pipe closes. I'd spread it out."),
        fix: on("If they can fix it, let them fix it.", "Honestly, they're better at this than we are. Keep them on."),
        guards: on("They're there to protect the line.", "Sending them was a mistake. Mine. I'd like to get them out without it looking like one."),
      },
    }),
    seat({
      id: "sen", name: "Senn", capital: "Sennheim", line: "At the far end. Cold, small, and nearly out.",
      about: ["Two million people in the hills. Every flat in Sennheim's heated by that pipe.", "It's always the last to get the gas and the first to lose it."],
      envoy: { name: "Liv Anders", post: "Prime Minister", manner: "Thirty-eight, calm, and has come in person. Keeps her coat on." },
      brief: {
        open: ["Prime Minister, people are burning furniture. That's real and you should say so.", "What you shouldn't say is that Dravia rang us on the third. It offered to keep us warm, at half price, for twenty years. It wants the harbour at Olden for its navy. The draft's in your bag. It's dated three days before the pressure dropped, and they'll all ask the same question about that."],
        interests: ["Gas by Monday.", "Never being at the end of one pipe again.", "The harbour. You'd like to keep it, if anybody'll give you the choice."],
        weak: ["We've told everyone nine days. With the schools shut, it's sixteen.", "If Maravel hears about the harbour it'll never lend us a candle."],
        home: "An old man was found on Friday in the flat where he'd taught two of your ministers the piano. You went to see his daughter before you got on the plane.",
        secret: "Dravia has offered us cheap gas for twenty years in return for a naval harbour, and we haven't said no.",
        caught: "Senn has a draft treaty with Dravia in its bag. Cheap gas, in return for a naval harbour, and it's dated three days before the gas stopped.",
      },
      objectives: aims(["must flow=part,full,real :: Gas in the pipe", "must store=lend,pool :: Something to get you through to spring", "want store=pool :: A reserve, so that it can't happen again", "want price=old,mid :: A price that people can pay", "want meters=all,office :: Everybody able to see what's coming", "give price=mid :: You could pay a bit more, if it's there when you turn the tap"]),
      worth: worth(`
        flow -8 5 3 5
        price 0 3 1 -4
        meters -1 -1 3 3
        toll 0 0 1 -1
        store -6 4 8
        debt 0 -1 1 1
        fix -1 -1 3
        guards -1 0 1`),
      also: [], floor: 12, never: [never("price=open", "store=pool")],
      talk: {
        hello: "Thank you for seeing me. I'll keep my coat on, if you don't mind. I've got used to it.",
        want: "Gas by Monday. I'd like to be cleverer about it than that, but it's gas by Monday.",
        like: ["{O}. Thank you. I'm going to go outside for a minute and ring somebody.", "Yes. {O}. That keeps people alive, so yes."],
        could: ["{O} is all right. It's January. All right's good.", "We can manage {o}."],
        dislike: ["{O}. I'd ask you to come to Sennheim and say that.", "I understand why you'd want {o}. It isn't your grandmother."],
        never: ["I can't. {O} would leave us where we are, and we can't stay where we are.", "No. I'm sorry. Not {o}."],
        threat: "It's fourteen degrees in the children's hospital. I don't think that you've got anything worse than that.",
        paper: "Thank you. I'll read it on the plane. I read everything on planes now.",
        lost: "I'm sorry, say that again? I've been up with the energy people. Is it the gas, the stores or the price?",
        deny: "We're talking to everybody. We'd be foolish not to.",
        signs: "Yes. Where do I sign? I've got my own pen. It's the only warm thing I own.", near: "It's nearly enough to go home with.", no: "They'd still be cold.",
      },
      on: {
        flow: on("We'll take what there is. We need to know what it is.", "I've stopped believing in the compressor. I'd rather have a small true number than a big one."),
        price: on("We've always paid. On the first of the month.", "I'd pay a bit more for gas that comes. Cheap gas that doesn't come is very expensive."),
        meters: on("I want to look at a screen and see what's on its way.", "If we'd been able to see the meters, we'd have shut the schools two days sooner."),
        toll: on("Pay Corvane properly. They're as cold as we are.", "If you take away what they've got, they'll take ours. I would."),
        store: on("Maravel has stores. I've asked. They say that there isn't much.", "Lend us three weeks and we're through. Give us all one reserve and I'll never have to sit in this coat again."),
        debt: on("I don't mind who owes what. I mind who's cold.", "Let them pay it slowly."),
        fix: on("Our engineer has been up there since Friday. He's 61. He rang to say that he's having a lovely time.", "They should run the whole thing. I mean that."),
        guards: on("Nobody's ever been kept warm by a soldier.", "Get them out of there before somebody drops a cigarette."),
      },
    }),
  ],
  secrets: [
    secret("well", "dra", 6, "running out|run out|58|field is dying|field's dying|can't send|cannot send|less gas|dry|empty|declin*|survey|mended|isn't broken", "w3 w4 w16", "The Tovar field was giving 58 million a day and falling. Dravia couldn't have kept the contract.", "So. Now we stop telling stories. Yes, it's going. Ninety-one when we signed, fifty-eight today, fifty next winter. Do you know what it's like to sit on a thing like that, with a president who puts his fingers in his ears? There's a new field at Karsk. I need four years and a loan. Help me to get that, and I'll tell everyone the truth and I'll tell it well."),
    secret("valve", "cor", 5, "six per cent|6 per cent|valve|stealing|steal|taking gas|helping yourself|siphon*|missing gas|goes missing|1994", "w5 w6 w16", "Corvane had been taking about six per cent of the gas, through a valve fitted in 1994, to heat Bistra.", "Took you long enough. There's a valve. It was for one week, thirty years ago, and there are two hundred thousand flats on the end of it now. I've known for four years. I lie awake, in a nice warm room, thinking about it. Make it legal. Five per cent and a signature, and I'll take you up there and let you turn the old one off."),
    secret("cellar", "mar", 5, "71|seventy|fuller|more than 38|stores are full|aldersea is|sitting on|how full|hoard*", "w7 w8", "Maravel's stores were 71 per cent full. It had told everyone 38.", "Right. OK. Who else knows? It's 71. I asked them to publish it on Thursday and I was told it would \"create expectations\". They're burning furniture over there. I've got two kids. Look, we can move on this, and I can move fast, but I want to be the one who offers. Let me be the one who offers."),
    secret("harbour", "sen", 3, "harbour|harbor|olden|navy|half price|twenty years|side deal|private deal|third of january|draft treaty", "w9 w10", "Dravia had offered Senn cheap gas for twenty years in return for a naval harbour, three days before the pressure dropped.", "Yes. It's in my bag. I haven't signed it. I've taken it out to look at it every night this week, if you want to know. They offered it on the third, and the gas went off on the sixth, and I can count as well as you can. Give me a reason to throw it away. I'd like one."),
  ],
  docs: [
    doc("w1", "Notice of reduced supply", "Dravian Gas, Tovarsk", "6 January", "letter", "all", 0, "mixed", [
      "Owing to the failure of a compressor at the Tovar field, deliveries are reduced for reasons beyond our control. Full supply will resume when the repair's complete.",
      "We regret any inconvenience."], "It was mended on 8 January. The field couldn't give any more.", { bears: "flow", settled: settledBy("w3 w4 w16", "contradicted") }),
    doc("w2", "The Winter Line Contract", "Articles 3, 7 and 11", "2016", "paper", "all", 0, "reliable", [
      "Article 3. The Seller shall deliver 84 million cubic metres each day.",
      "Article 7. The price is fixed for the life of the contract.",
      "Article 11. The Seller may deliver less only for reasons beyond its control, which shall not include a want of reserves."], "Genuine. Article 11 is why nobody in Dravia would say it out loud.", { bears: "flow price", weighs: "dra" }),
    doc("w3", "Job sheet, compressor 4", "Tovar field workshop", "8 January", "table", "", "ask", "reliable", ["Signed off by the night shift."], "Genuine. It was mended in two days.", { bears: "flow", weighs: "mar sen dra", table: { head: ["Date", "Work", "State"], rows: [["6 January", "Bearing failed", "Stopped"], ["7 January", "New bearing fitted", "On test"], ["8 January", "Running at full load", "Signed off"]] } }),
    doc("w4", "Tovar field: what's left", "Survey for the board of Dravian Gas. Numbered copies", "November", "table", "dra", 0, "reliable", ["With the Karsk field open, output could be back at 80 within four years. Karsk would cost about 2.1 billion."], "Genuine. It's the real reason for the crisis.", { bears: "flow price", weighs: "mar sen cor", table: { head: ["Winter", "Most it can give (m m\u00b3/day)"], rows: [["2016", "91"], ["2022", "70"], ["This winter", "58"], ["Next winter", "50"]] } }),
    doc("w5", "The two meters", "Pipeline Office. An engineer's own notebook", "10 January", "table", "", "ask", "reliable", ["I've been writing these down since 2003. Nobody's ever asked me for them. Losing one per cent is normal."], "Accurate. He'd have told anybody who asked.", { bears: "meters toll", weighs: "cor mar dra", table: { head: ["Year", "Into Corvane", "Out of Corvane", "Gone"], rows: [["2010", "100", "93.1", "6.9%"], ["2017", "100", "92.8", "7.2%"], ["2024", "100", "93.0", "7.0%"]] } }),
    doc("w6", "Station nine, valve 9C", "City Heating Company, Bistra", "1994, and every year since", "letter", "cor", 0, "reliable", [
      "Valve 9C opened on 11 January 1994 as an emergency measure for the duration of the cold spell.",
      "Renewed 1995. Renewed 1996. Renewed 1997. Supplies heat to 204,000 flats. See file."], "Genuine. The cold spell ended on 19 January 1994.", { bears: "toll meters", weighs: "sen dra mar" }),
    doc("w7", "Aldersea, daily state", "National Stores, Maravel. Restricted", "12 January", "table", "mar", 0, "reliable", ["Published figure to remain at 38 until further notice."], "Genuine.", { bears: "store", weighs: "sen dra cor", table: { head: ["Cavern", "Full"], rows: [["1", "88%"], ["2", "74%"], ["3", "51%"], ["All", "71%"]] } }),
    doc("w8", "The pumps at Aldersea", "A birdwatcher's letter to a newspaper", "13 January", "letter", "", "ask", "unknown", [
      "I've watched the marsh at Aldersea for twenty years. The stores have a flare stack, and it only burns when they're above two-thirds full. It frightens the geese.",
      "It's burned every night since Christmas."], "She was right.", { bears: "store", weighs: "mar sen", settled: settledBy("w7", "confirmed") }),
    doc("w9", "Draft: cooperation on energy and the harbour at Olden", "Dravia and Senn. Not signed", "3 January", "paper", "dra sen", 0, "reliable", [
      "1. Dravia shall supply Senn by a separate arrangement, at half of the contract price, for twenty years.",
      "2. Senn shall make available the harbour at Olden for the use of the Dravian navy.",
      "3. This draft shall not be disclosed to third parties."], "Genuine, and dated three days before the pressure dropped.", { bears: "price store", weighs: "mar cor" }),
    doc("w10", "A flight into Olden", "Airfield log, Olden", "3 January", "table", "", "ask", "reliable", ["The airfield at Olden has about four visitors a month in winter. They're mostly geologists."], "Genuine. The passenger was Reshko.", { bears: "", weighs: "sen", table: { head: ["Date", "From", "Passengers", "Stayed"], rows: [["19 December", "Sennheim", "1", "2 days"], ["3 January", "Tovarsk", "4, one very large", "5 hours"]] } }),
    doc("w11", "How full are the stores?", "Ministry of Trade, Maravel city", "9 January", "press", "all", 0, "mixed", [
      "The stores at Aldersea stand at 38 per cent. Like everyone, we are having to be careful.",
      "We have great sympathy with the people of Senn."], "They were at 71.", { bears: "store", settled: settledBy("w7 w8", "contradicted") }),
    doc("w12", "Return of gas in transit", "Ministry of Energy, Bistra", "10 January", "letter", "all", 1, "mixed", ["Gas received at the eastern frontier: 100 per cent. Gas passed on at the western frontier: 99 per cent, allowing for ordinary losses."], "It was about 93.", { bears: "meters toll", settled: settledBy("w5 w6 w16", "contradicted") }),
    doc("w13", "What Sennheim's burning", "Our correspondent, Sennheim", "13 January", "press", "all", 2, "reliable", [
      "In the Lower Town they've started on the piano school. A man was carrying a stool. He said that he'd been sitting on it since he was six.",
      "The children's hospital's at fourteen degrees. The swimming baths are open all night, because they've their own boiler. About nine hundred people sleep there now."], "True.", { bears: "store flow", weighs: "mar dra" }),
    doc("w14", "Lending against a pipe", "The Northern Bank, staff note", "14 January", "paper", "all", 3, "reliable", [
      "We'd lend up to two billion for a new Dravian field, if three things were true. The customers would need a contract with a price that covers the cost. The meters would have to be open. And someone would have to tell us how much gas is left in the old one.",
      "We've asked for the last of these on four occasions."], "Sound. It's the way out, if anybody reads it.", { bears: "price meters flow", weighs: "dra mar" }),
    doc("w15", "Forty men at a railway halt", "Intelligence summary, shared by Corvane", "14 January", "intel", "cor dra sen", 3, "mixed", [
      "About forty soldiers from Maravel got off a train two kilometres from the frontier on Tuesday night with a lorry and what may be demolition equipment.",
      "Assessment: possible preparation to seize pump station nine. Low to moderate confidence."], "They were army engineers with a generator for the hospital in Sennheim. The train had broken down.", { bears: "", settled: settledBy("w18", "contradicted") }),
    doc("w16", "What we found", "The Pipeline Office, all nine of us", "17 January", "paper", "all", "mission", "reliable", [
      "We've walked the line from Tovar to station nine. The compressor's fine. It's been fine since the eighth. There just isn't the gas. We make it 58 million a day.",
      "There's a valve at station nine that isn't on the drawings. We followed the pipe and it goes to people's radiators. We've left it open. It's minus nineteen.",
      "We'd like to be allowed to go on looking after this pipe. We've been doing it anyway."], "Right, and kind about it.", { bears: "flow toll meters fix", weighs: "dra cor mar sen" }),
    doc("w17", "Cable: station nine", "Your embassy in Bistra", "16 January", "cable", "all", "clash", "reliable", [
      "Maravel has put forty soldiers inside the fence at pump station nine \"to secure the line\". Corvane has put sixty outside it.",
      "They're standing about thirty metres apart. It's minus twenty-one. Somebody's been seen passing cigarettes through the fence, which is either good news or very bad news, given what's in the pipe."], "True.", { bears: "guards", weighs: "mar cor" }),
    doc("w18", "Movement order, 3rd Engineer Company", "Maravel army, railway office", "13 January", "letter", "mar", 0, "reliable", ["One generator, 400 kW, for the Children's Hospital, Sennheim. Forty men to install. By rail to the frontier and then by road.", "Delayed: points frozen."], "Genuine.", { bears: "", weighs: "cor sen dra" }),
  ],
  pairs: [
    pair("mended", "w1", "w3", "Dravia says that it's waiting for a repair. The workshop signed the repair off on 8 January."),
    pair("gone", "w5", "w12", "Corvane says that one per cent is lost on the way. An engineer's notebook has it at seven."),
    pair("geese", "w8", "w11", "Maravel says 38 per cent. The flare that frightens the geese only burns above two-thirds."),
    pair("train", "w15", "w18", "The soldiers at the halt had a generator for a hospital, and a broken-down train."),
    pair("visit", "w1", "w9", "Dravia offered Senn a private deal on the third. The gas went off on the sixth."),
  ],
  inquiries: [
    inquiry("s-shop", "A fitter at the Tovar workshop", "How long does a compressor take to mend?", "w3", { not: "dra" }),
    inquiry("s-note", "An engineer at the Pipeline Office", "How much goes in, and how much comes out?", "w5", { not: "cor" }),
    inquiry("s-geese", "The letters page of a paper in Maravel", "Has anyone noticed anything odd at Aldersea?", "w8", { not: "mar" }),
    inquiry("s-field", "A geologist who's left Dravian Gas", "Then why isn't there any gas?", "w4", { after: "mended", not: "dra" }),
    inquiry("s-olden", "The airfield at Olden", "Who's been flying in this month?", "w10", { not: "sen dra" }),
    inquiry("s-train", "The railway office in Maravel", "What was on that train?", "w18", { not: "mar" }),
  ],
  first: [
    approach("tone", "home", 1, "There's a crowd outside with candles and a brass band whose valves have frozen. They'd like a word from you before you go in.", ["Tell them that nobody'll be left cold, and that you'll be quick :: Somebody gives you a pair of gloves. They're hand knitted and slightly too small. :: all+2 tension-5", "Tell them that a contract's a contract :: It's applauded, by people in coats. :: tension+3", "Tell them whose fault it is :: They cheer. Inside, the person whose fault it is has been watching from the window. :: all-5 tension+9"]),
    approach("books", "home", 1, "The Pipeline Office has asked each of you, very politely, for your true figures. They say that they can't mend what they can't see. You know what ours are.", ["Give them the true ones :: The engineer writes them down without looking up. Then he looks up. \"Thank you,\" he says. :: all+6 tension-4", "Say that they're being checked :: He nods. He's been told that since 1994. :: all-1", "Give them the published ones :: He writes them down. You have the feeling that he already knew what you'd say. :: lied all+1"]),
  ],
  news: [
    news(1, "The weather office", "Minus nineteen tonight, and the same until the weekend. They're sorry."),
    news(2, "Sennheim", "The swimming baths have asked for blankets. By the evening they had to ask people to stop.", "tension+1"),
    news(2, "Maravel city", "The steelworks went to three days a week this morning.", "tension+1"),
    news(3, "A paper in Maravel", "\"Thieves\". There's a map, with an arrow pointing at Corvane.", "tension+4", { not: "mar" }),
    news(3, "Tovarsk", "The president has opened a new ice rink. It's heated."),
    news(4, "The power station", "Costan and Thorne were seen sharing a radiator. Neither of them was shouting.", "tension-3", { if: "trust>52" }),
    news(4, "The power station", "Somebody's turned the heating down in one delegation's office. Everyone says that it wasn't them.", "tension+4", { if: "trust<50" }),
    news("mission", "Tovar", "Nine engineers have set off along the line in two snow tractors. They've taken a guitar."),
    news("clash", "Station nine", "A hundred armed men and one pipe. The stationmaster has asked them all not to smoke.", "tension+3"),
    news("late", "The line", "The engineers have reached station nine. They say that they've found something, and that they'd like to sit down before they tell anybody.", "", { if: "mission" }),
    news("summit", "The power station", "The boardroom's needed on Monday. There's a retirement party."),
  ],
  approaches: [
    approach("d-anders", "sen", 2, "I don't want to make a speech. We're short of generators. The hospital's on its second, and it's making a noise. Have you got one?", ["It'll be there tomorrow :: I'll tell the ward tonight. Thank you. :: sen+8", "I'll ask round for you :: Please. I've asked everyone once already. It might sound different from you. :: sen+3", "We're stretched ourselves :: I know. Everybody is. Thank you for not making me wait for it. :: sen-4"]),
    approach("d-costan", "cor", 2, "They're printing maps with arrows on them. Would you mind telling a journalist that the gas stopped in Dravia, and not in my back garden?", ["It did, and I'll say so :: I'll have it framed. :: cor+7 dra-2", "I'll say that we don't know yet :: It's a start. It's better than an arrow. :: cor+3", "You might want to check your back garden :: Charming. :: cor-5"]),
    approach("d-thorne", "mar", 3, "Between us. Suppose that a country had a bit more of something than it'd said. And suppose it wanted to be generous. What's the cleanest way to do that?", ["Offer it tonight, before anybody asks :: Before anybody asks. Yeah. That's what I think as well. Leave it with me. :: mar+5 lever.mar+3", "Publish the figure and then offer :: The figure's the hard bit. :: mar+1 lever.mar+1", "How much more? :: It was a hypothetical. Forget it. :: mar-3"]),
    approach("d-reshko", "dra", 3, "My friend, a story. A man sells his neighbour milk. The cow gets old. Does he tell the neighbour, or does he say that the bucket's broken?", ["He tells him, and the neighbour helps him buy a cow :: Ha! You've a kind heart. Or you've a survey. I wonder which. :: dra+6 lever.dra+2", "He should have said so two years ago :: Yes. The man knows that. :: dra+1", "I don't like stories :: No. You have that look. :: dra-4"]),
    approach("d-station", "cor", 4, "I've a report of forty soldiers at a railway halt, and a president who wants to send four hundred. I've till eight o'clock. What do you think it is?", ["It's a generator for a hospital. The train broke down :: A generator. I'm going to find whoever wrote \"demolition equipment\" and make him carry it. Thank you. :: cor+7 mar+4 sen+2 tension-9 :: doc.w18", "Ring Maravel and ask them :: Just ring? Huh. All right. I've got his number. :: cor+3 tension-5", "Better safe than sorry :: That's what he says. I was hoping you'd be cleverer than him. :: mar-6 tension+10"], { to: "dra sen" }),
    approach("d-walk", "sen", "mission", "The engineers have asked if they can write down what they find, and publish it, whatever it is. All four of us have to say yes.", ["Yes :: Good. So have I. I'm not sure that I should have. :: sen+4 dra+1 cor+1 mar+1", "Yes, if I can read it first :: I'll ask. They'll say no. They're lovely, but they'll say no. :: sen-1"], { to: "dra cor mar" }),
    approach("d-fence", "cor", "clash", "I've got sixty frightened boys on one side of a fence and there are forty more on the other. Would you come and stand there with me? They won't do anything stupid if somebody's mother's watching.", ["I'll get my coat :: Bring two. :: cor+7 mar+3 tension-6", "I'll talk to Maravel :: Talk fast. :: cor+3 tension-2", "It isn't safe :: No. That was my point. :: cor-4"], { to: "dra sen" }),
  ],
  publics: [
    open("calm", "Ask people to turn it down by one degree", "Asked everyone to turn the heating down by one degree and wear a jumper. You wore one. It had a reindeer on it.", "all+2 sen+2 tension-6"),
    open("visit", "Talk about Sennheim", "Read out a letter from a woman who's sleeping at the swimming baths. She says that the acoustics are wonderful.", "sen+5 mar-1 tension-1"),
    open("engineers", "Say that the engineers should decide", "Said that nine people know how this pipe works and that none of them's a minister.", "all+1 tension-3"),
    open("dear", "Say that cheap gas is over", "Said that \"the age of cheap gas is over\". The markets heard it before the reporters did.", "mar-6 sen-5 cor-3 tension+7 lever.mar+2 lever.sen+1", "dra"),
    open("valves", "Point out that valves can be closed", "Said that the line runs through Corvane \"as a courtesy\".", "mar-6 dra-5 sen-5 tension+9 lever.mar+2 lever.dra+2", "cor"),
    open("elsewhere", "Say that you're looking for another supplier", "Said that there are other pipes, or that there could be. In Tovarsk somebody sat down.", "dra-6 tension+5 lever.dra+3", "mar"),
    open("doors", "Invite the cameras in", "Opened the swimming baths to the world's television. Nobody who saw it talked about contracts for a day.", "mar-2 dra-3 tension+3 lever.mar+2 lever.dra+1", "sen"),
  ],
  branch: {
    mission: { title: "Nine people in two tractors", body: ["On Thursday night the Pipeline Office stopped waiting to be asked. All nine of them met at the Tovar fence, with flasks, and set off to walk the line. They rang each of you from the first hut to say that they'd gone and that they hoped it was all right.", "You have two more days. Whether they're allowed to go on doing it is now on the table."] },
    clash: { title: "Station nine", body: ["At four on Friday morning forty soldiers from Maravel went through the fence at pump station nine. They said that it was to secure the line. By six Corvane had sixty of its own outside. There's enough gas in that building to take the roof off the valley.", "The summit has been brought forward to tomorrow, and there's now an army in it."] },
  },
  meters: [
    meter("cold", "Days without heating in Sennheim", "a winter", 0, -1, 15, "11 9 12 24 15 17", "flow:full -1 1, flow:part -4 -4, flow:real -7 -7, store:lend -4 -4, store:pool -7 -11, meters:all -1 -1, meters:office -1 -1, debt:slow -1 0, fix:stay -1 -2, price:mid -1 -1"),
    meter("lost", "Gas that goes missing on the way", "% of it", 1, -1, 5, "7 7.1 7.3 7.9 7.6 7.8", "toll:gas -4.6 -1, toll:rise -1 0, toll:cash 0.3 0.2, meters:all -1.2 -0.6, meters:office -1.6 -0.8, debt:pay 1.5 0.5, fix:stay -0.5 -0.2"),
    meter("field", "What Dravia can send", "m m\u00b3 a day", 0, 1, 24, "58 50 46 41 37 34", "price:mid 15 3, price:open 18 4, price:old -2 0, meters:all 4 1, meters:office 4 1, flow:real 8 3, flow:full -3 -3, debt:slow 1 0, debt:pay 1 0"),
  ],
  badYear: "The third winter is the worst for forty years.",
  after: [
    { year: 1, if: "!signed", good: false, text: "Senn signs something with Dravia on a Tuesday. By the summer there are grey ships at Olden and the piano school is warm." },
    { year: 3, if: "!signed", good: false, text: "It's the worst winter for forty years. There isn't enough for anyone. Corvane shuts its valves, and for eleven days the line's just a very long cold tube." },
    { year: 5, if: "!signed", good: false, text: "The Tovar field is down to a third of what it was. Dravia announces that a compressor has failed." },
    { year: 1, if: "flow=real", good: true, text: "For the first time in two years, the number that Dravia promises is the number that comes. It's a smaller number. Nobody in Sennheim complains." },
    { year: 1, if: "flow=full", good: false, text: "Dravia doesn't send 84 million. It sends 58 and a letter. Then it sends 55 and another letter." },
    { year: 1, if: "flow=part", good: null, text: "Sixty comes, nearly. Spring comes as well, and the 84 doesn't, and there's a second meeting that's a good deal worse than the first." },
    { year: 1, if: "toll=gas & meters=all,office", good: true, text: "Mirela Costan takes three journalists and her mother to station nine, and turns off a valve that was fitted for one week in 1994. Then she turns on a new one, with a meter on it." },
    { year: 1, if: "signed & flow=none", good: false, text: "Somebody notices, on the plane home, that the agreement doesn't say how much gas. Dravia sends what it has. It rings each morning to say what that is." },
    { year: 2, if: "meters=all,office & price=mid,open", good: true, text: "The Northern Bank lends Dravia the money for Karsk. Anton Reshko tells the story about his grandmother at the ceremony. It turns out to have an ending." },
    { year: 2, if: "signed & price=old", good: false, text: "At the old price the Bank won't lend, so nobody drills at Karsk. The gas is very cheap, and there's less of it every month." },
    { year: 2, if: "debt=pay", good: false, text: "Corvane pays the first month in full. It does it by not paying its teachers." },
    { year: 3, if: "store=pool", good: true, text: "It's the worst winter for forty years. On the tenth night the reserve at Aldersea opens for everybody, and the lights stay on in four countries. The geese are furious." },
    { year: 3, if: "store=lend", good: null, text: "It's the worst winter for forty years. Maravel lends Senn another three weeks. It has to be asked twice, and it takes four days. It's enough, just." },
    { year: 3, if: "signed & store=none", good: false, text: "It's the worst winter for forty years. Maravel's stores are full, and Senn's baths are too. Somebody puts the two photographs side by side." },
    { year: 4, if: "fix=stay", good: true, text: "The Pipeline Office gets an office. It had been nine people with each other's phone numbers since 1978. They vote to keep the name." },
    { year: 5, if: "flow=real & price=mid,open & meters=all,office", good: true, text: "The first gas comes from Karsk. Dravia sends 71 million a day, and says 71." },
    { year: 5, if: "signed & toll=cash,rise,none", good: false, text: "About seven per cent still goes missing in Corvane every year. Everybody knows where. Everybody's agreed not to say." },
  ],
  epilogue: "There was less gas than anyone would admit, more in store than anyone would admit, and a valve that had been open for thirty years because nobody could bear to close it. Nothing in the agreement made any more gas. What it did was let four governments stop lying about how much there was, and after that it was mostly arithmetic.",
});
