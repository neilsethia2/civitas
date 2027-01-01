import { aims, approach, clause, crisis, doc, inquiry, meter, never, news, on, open, pair, seat, secret, settledBy, worth } from "../write";

export const fever = crisis({
  id: "fever", title: "The Lind Valley", kind: "Health", place: "Ombrel and its neighbours", minutes: 50, difficulty: "Demanding",
  line: "A new fever has turned up in a mountain valley. One border's shut, one country has a vaccine, and nobody agrees about when it began.",
  situation: [
    "It starts with a cough. Most people get better in a week. About one in fifty doesn't. It was first reported from the Lind valley in Ombrel on 2 August, and it's now in three countries that admit to it.",
    "Castrava has shut the bridge at Orsa, and sixty thousand of its workers are stuck on the wrong side. Vellmar has a vaccine that seems to work and one factory to make it in. The Tamsin Islands have the ferries, the tourists, and one hospital.",
    "The Health Assembly has lent you its building for a week. They've taken out every second chair.",
  ],
  map: {
    shapes: [
      { seat: "omb", d: "M60 60 L220 30 L296 84 L290 170 L214 212 L110 200 L50 140 Z", at: [140, 160] },
      { seat: "cas", d: "M296 84 L420 46 L520 90 L510 190 L420 236 L330 232 L290 170 Z", at: [420, 120] },
      { seat: "vel", d: "M110 200 L214 212 L290 170 L330 232 L316 320 L220 360 L120 330 L76 262 Z", at: [196, 306] },
      { seat: "tam", d: "M440 300 L484 286 L510 314 L492 348 L452 344 Z M522 276 L556 270 L572 300 L546 316 Z M530 344 L562 338 L570 366 L540 378 Z", at: [508, 398] },
    ],
    lines: [
      { kind: "river", d: "M196 62 C204 110 236 130 262 142 C300 158 312 196 330 232 C342 262 380 280 410 296" },
      { kind: "lane", d: "M330 250 C380 300 410 320 452 322" },
      { kind: "border", d: "M296 84 L290 170 L330 232" },
    ],
    marks: [
      { kind: "site", text: "Lind valley", at: [204, 100] }, { kind: "site", text: "Orsa bridge", at: [292, 160] },
      { kind: "city", text: "Vell", at: [232, 262] }, { kind: "city", text: "Port Tamsin", at: [474, 318] },
      { kind: "sea", text: "The Narrow Sea", at: [400, 372] }, { kind: "site", text: "The joint ward", at: [318, 190], if: "mission" },
    ],
  },
  history: [
    { when: "2006", text: "A bad flu year. Every country counts its dead in a different way, and they're still arguing about it." },
    { when: "2008", text: "The Health Compact. Everyone promises to report a new disease \"without delay\"." },
    { when: "2014", text: "Ombrel reports one at once. It loses a year's tourists to what turns out to be food poisoning." },
    { when: "2021", text: "Castrava's farms come to depend on Ombrel's fruit, and Ombrel's on Castrava's pickers." },
    { when: "2 August", text: "Ombrel reports eleven cases of an unknown fever." },
    { when: "11 August", text: "Castrava shuts the bridge at Orsa with four hours' warning." },
  ],
  inForce: [
    { name: "The Health Compact, 2008", says: "A new disease is to be reported without delay. It doesn't say what happens to somebody who does, or to somebody who doesn't." },
    { name: "The Orsa Protocol, 2012", says: "Seasonal workers may cross the bridge with a card. It can be suspended \"in an emergency\"." },
  ],
  bodies: [
    { name: "The Health Assembly", about: "Can send a team anywhere that it's invited. Hasn't been." },
    { name: "Arden Biologics", about: "The company in Vell that makes the vaccine. It'll make more for whoever signs first." },
  ],
  known: ["The fever spreads by coughing and kills about one in fifty.", "The bridge at Orsa has been shut since 11 August.", "Arden's vaccine worked in nine people out of ten in its first trial."],
  unverified: ["Ombrel says that its first case was on 29 July.", "Castrava says that it has four cases and that they all came over the bridge.", "The Tamsin Islands say that no ferry has carried anyone who was ill."],
  unknown: ["How long it's really been about.", "Who gets the first vaccine, and who decided that.", "What happens when the schools go back."],
  days: ["Monday 18 August", "Tuesday 19 August", "Wednesday 20 August", "Thursday 21 August", "Friday 22 August", "Saturday 23 August", "Sunday 24 August. The summit"],
  needs: ["omb", "cas", "vel"],
  clauses: [
    clause("truth", "Telling people when it began", "the dates", "How does the true start of it come out?", "date*|began|begin|start*|first case*|register*|when it|case list*|five weeks|truth", ["own :: Each country says what it likes :: each country saying what it likes :: what it likes|each country|own words|as now", "same :: Everyone publishes a full case list on the same morning :: everyone publishing on the same morning :: same morning|same day|together|everyone publish*|all publish*", "team :: The Assembly's doctors go through the registers :: letting the Assembly's doctors through the registers :: assembly*|team|doctors|outside|inspect*"]),
    clause("border", "The bridge at Orsa", "the bridge", "What happens at the bridge?", "bridge|border|orsa|cross*|workers home|stranded|quarantine", ["checks :: Opens now, with a test on each side :: opening it with a test on each side :: test*|open now|now|check*", "weeks :: Opens in three weeks, and workers go home first :: three weeks, with the workers home first :: three weeks|3 weeks|workers first|phase*|gradual*", "shut :: Stays shut until it's over :: keeping it shut until it's over :: shut|closed|until it's over|stay closed"]),
    clause("samples", "The virus itself", "the samples", "Who gets samples, and on what terms?", "sample*|virus|genetic|strain|swab*|laborator*", ["code :: The genetic code, and nothing else :: the genetic code and nothing else :: code|genetic|sequence", "swap :: Samples, for a share of whatever's made from them :: samples in return for a share :: return|share|exchange|for a share|terms", "free :: Samples to anyone who asks :: samples for anyone who asks :: free*|anyone|no strings|without condition*"]),
    clause("doses", "Who gets the vaccine first", "the vaccine", "How are the first doses shared?", "vaccine*|dose*|queue|arden|jab*|who gets|first in line", ["paid :: In the order that people paid :: first come, first served :: paid|pay*|order|contract*|first come", "fifth :: One in five goes wherever it's worst :: one dose in five for wherever it's worst :: one in five|dose in five|fifth|20|twenty", "need :: Worst hit first, and Vellmar gives up its place :: the worst hit first, with Vellmar giving up its place :: worst hit|need*|give up|gives up|priority to :: f7"]),
    clause("wages", "The people who can't work", "the wages", "Who pays the people who've been told to stay at home?", "wage*|pay the|stranded|money|lost income|farm*|tourist*|compensat*|fund", ["each :: Each country looks after the people who are in it :: each country paying whoever's in it :: each country|whoever is|in it|host*", "fund :: One fund, and Vellmar puts in half :: one fund, half of it from Vellmar :: fund|half|shared|vellmar pays|together"]),
    clause("boats", "The ferries", "the ferries", "What do the ferries do?", "ferr*|boat*|ship*|sail*|passenger*|tourists", ["stop :: Stop for three weeks :: stopping them for three weeks :: stop*|cancel*|three weeks|halt", "test :: Sail, and everyone's tested before they board :: testing everyone who boards :: test*|before they board|swab", "list :: Tested, with passenger lists shared the same day :: testing, and sharing the passenger lists :: list*|passenger list*|passenger names|share* the|trac*"]),
    clause("name", "What it's called", "the name", "What do you call it?", "name*|call it|called|ombrel fever|lind fever|number", ["lind :: Leave it to the newspapers :: leaving it to the newspapers :: newspaper*|leave it|as it is|lind", "code :: A number, and no place names :: a number and no place names :: number|no place|neutral|code"]),
    clause("ward", "The ward on the bridge", "the joint ward", "Does the joint ward stay?", "ward|joint hospital|nurses|beds", ["close :: Close it when the week's over :: closing it at the end of the week :: close|end|week's over", "keep :: Keep it until nobody needs it :: keeping it open :: keep*|stay*|until|open"], "mission"),
    clause("masks", "The ban on masks", "the mask ban", "When can masks and gloves be sold abroad again?", "mask*|glove*|export*|ban", ["later :: When each country has enough for itself :: lifting it when there's enough at home :: enough|later|when", "now :: As soon as this is signed :: lifting it on signature :: now|signature|signed|at once|immediate*"], "clash"),
  ],
  seats: [
    seat({
      id: "omb", name: "Ombrel", capital: "Lindmark", line: "Where it turned up. Poor, high up, and very tired of being looked at.",
      about: ["Orchards, one railway and not many doctors. Two thirds of its fruit's picked by people from over the bridge.", "The last time that it owned up to something, it cost a year's tourists. Everybody there remembers that."],
      envoy: { name: "Dr Sefa Marlow", post: "Chief Medical Officer", manner: "A village doctor who was promoted too fast. Hasn't had a day off since June." },
      brief: {
        open: ["Doctor, we said that it began on 29 July. You know that it didn't. Your own clinic at Upper Lind had the first one on 24 June.", "You wrote to the ministry that week, and again the week after. They asked you to wait until the cherry harvest was in, and then until the fair. You waited. Nobody in the room will believe that it wasn't your idea."],
        interests: ["Vaccine for the valley, soon.", "The bridge open, or the fruit rots and so does the year.", "Never being the country that it's named after."],
        weak: ["Five weeks is a long time, and there's a register with a date on it.", "The only thing we've got that they want is the virus."],
        home: "The prime minister would like it to be Castrava's fault. He's said so to two newspapers.",
        secret: "The first cases were five weeks earlier than we told anyone.",
        caught: "A clinic register from Upper Lind is in the papers. Ombrel knew about the fever five weeks before it said anything.",
      },
      objectives: aims(["must doses=fifth,need :: Vaccine for the valley, whoever can pay", "must border=checks,weeks :: The bridge open again", "want samples=code,swap :: Something back for the samples", "want name=code :: Not to have it named after you", "want wages=fund :: Help for the growers", "give truth=same,team :: You could open the registers. You'd sleep better"]),
      worth: worth(`
        truth 1 2 0 -4
        border -4 5 3 -8
        samples 1 2 5 -3
        doses -5 -5 4 7
        wages -2 -1 4
        boats 0 0 0 0
        name -2 -3 3
        ward -1 -2 2
        masks -1 0 3`),
      also: [{ if: "out.weeks & truth=same,team", n: 3 }], floor: 13, never: [never("border=shut"), never("doses=paid", "wages=fund & samples=swap")],
      talk: {
        hello: "Hello. Forgive me if I don't shake hands. I'd be a poor advertisement.",
        want: "Something in a needle, for people who live up a track. And the bridge. After that I'd like to go to bed.",
        like: ["{O}. Yes. Please. Yes.", "If I could ring the valley tonight and tell them {o}, I'd cry. I'm quite close to it anyway."],
        could: ["{O} would do.", "I can explain {o} to people. I've had to explain worse this month."],
        dislike: ["{O}. So it's us who wait again.", "I don't think that you've seen the clinic. If you had, you wouldn't say {o}."],
        never: ["No. I've got forty people on a floor. {O} isn't an answer.", "I won't go back up that road with {o}."],
        threat: "I've signed fifty-three certificates since July. You'll have to forgive me for not being frightened of you.",
        paper: "Oh, good, something to read that isn't a chart. Thank you. This matters.",
        lost: "Sorry, I've been awake since yesterday. Is it the dates, the bridge, the samples or the vaccine?",
        deny: "The first case was on 29 July. That's what the ministry reported.",
        signs: "I'd sign that. I'd sign it on my knee.", near: "It nearly looks after everyone.", no: "It doesn't help a single person who I'm looking after.",
      },
      on: {
        truth: on("We reported it when we were sure what it was.", "If we all opened our books on the same morning, mine wouldn't be the only bad one. I'd do that tomorrow."),
        border: on("There are pickers asleep in the school at Orsa. They had four hours to get out and the last bus had gone.", "Test them and let them go home. Three weeks I could bear, if the ones who are stuck went first."),
        samples: on("Everybody's asked for samples. Nobody's asked how we are.", "The last time we gave samples away, somebody made a medicine from them and we couldn't afford it. I want that written down this time."),
        doses: on("They've got a vaccine and we've got the fever. I keep hoping that somebody will notice.", "One in five would cover the valley and the nurses. I've done the sum on the back of a prescription."),
        wages: on("If people can't work and nobody feeds them, they'll work, and they'll cough on each other.", "The growers want to open the sheds. I can't stop them unless there's some money."),
        boats: on("We haven't got any sea.", "I do wonder about the boats, though. It got to the islands very fast."),
        name: on("They're calling it Lind fever. There are children in Lind.", "Give it a number. Please. It costs nothing and I'll owe you."),
        ward: on("Their nurses and our nurses are eating lunch together. Nobody told them that they weren't to.", "Don't close it. It's the only thing that's gone right."),
        masks: on("We've got masks until Thursday.", "Who stops selling masks in the middle of this? I'd like to meet them. I'd cough."),
      },
    }),
    seat({
      id: "cas", name: "Castrava", capital: "Meren", line: "Next door. Shut the bridge, and left its own people on the far side.",
      about: ["Bigger than Ombrel and not much richer. Sixty thousand of its people were picking fruit when the bridge closed.", "There's an election in October. The closed bridge is the most popular thing that the government's ever done."],
      envoy: { name: "Viktor Aldane", post: "Interior Minister", manner: "Brisk. Likes a map, a pointer and a short meeting." },
      brief: {
        open: ["Minister, we've told everyone that we have four cases and that they all came over the bridge. The laboratory says 212. Most of them have never been near the bridge. Some of them are in Meren.", "We called it a bad season for coughs. The bridge is shut to keep out something that's already in the kitchen, and the day somebody counts cough medicine we'll look like fools, and worse than fools."],
        interests: ["Our sixty thousand home without it looking like a retreat.", "Vaccine before October.", "The bridge to have been right."],
        weak: ["A pharmacist can count. So can a journalist.", "The people stuck in Orsa have phones, and mothers with votes."],
        home: "Six in ten like the bridge shut. Nine in ten want the workers home. Nobody's asked them both questions on the same day.",
        secret: "We've 212 cases of our own, and we've been calling it a bad season for coughs.",
        caught: "A laboratory in Meren has counted 212 cases. Castrava had said four, and that they all came over the bridge.",
      },
      objectives: aims(["must border=checks,weeks :: Your workers home", "must truth=none,own,same :: No inspectors in the laboratory at Meren", "want border=weeks,shut :: No sudden opening", "want doses=fifth,need,paid :: Vaccine with a date on it", "want boats=stop,list :: The ferries dealt with as well", "give truth=same :: You could publish, if everyone publishes together"]),
      worth: worth(`
        truth 2 3 0 -7
        border -2 0 6 -1
        samples 0 1 1 1
        doses -2 1 4 4
        wages -2 -4 5
        boats -1 3 1 3
        name 0 0 1
        ward -1 1 2
        masks 0 -1 3`),
      also: [{ if: "out.cough & truth=same", n: 5 }, { if: "out.cough & truth=team", n: 4 }, { if: "out.cough & border=checks", n: 3 }], floor: 12, never: [never("truth=team", "out.cough")],
      talk: {
        hello: "Good. You're on time. I've a map. Shall we?",
        want: "Order. Our people back, in good order, and no more surprises coming over that bridge.",
        like: ["{O}. Sensible. Put it in.", "That's what I'd have drawn up myself. {O}."],
        could: ["{O}. Workable.", "We can operate with {o}."],
        dislike: ["{O} looks weak. I don't do weak. Not before October.", "I'd have to sell {o} in a market square. You try it."],
        never: ["Out of the question. {O}, no.", "No minister in my position agrees to {o}. None."],
        threat: "I run the police. People say that sort of thing to me every day, usually from the back of a van.",
        paper: "Leave it with me. I'll have it verified. If it's real, I'll act on it.",
        lost: "Short sentences, please. Bridge, vaccine, ferries or dates?",
        deny: "Four cases. All of them from across the bridge. The ministry's been perfectly clear.",
        signs: "Approved. Have it typed.", near: "It's ninety per cent there. Fix the rest.", no: "No. That wouldn't survive a day at home.",
      },
      on: {
        truth: on("Ombrel sat on this for weeks. Start there.", "If everybody published on one morning, one more number wouldn't stand out. That's all I'll say."),
        border: on("The bridge is shut because it works.", "I need them home. I need it to look like a plan. Three weeks, workers first. I could sell that."),
        samples: on("That's for the scientists.", "Let Ombrel have its share. It's cheap and it'd keep them quiet."),
        doses: on("We'll take as many as we can get, and we'll take them before October.", "If Vellmar's holding the first batch for itself, I'd like to see that in writing. I'd like a lot of people to see it."),
        wages: on("Our people are Ombrel's problem while they're in Ombrel.", "They're sleeping in a school. I've got a cousin there. If there's a fund, we'll use it."),
        boats: on("Everyone's looking at my bridge. Who's looking at the boats?", "A ferry docked at Port Tamsin with half of it coughing. I can't prove it."),
        name: on("Call it what you like.", "My press people like \"Lind fever\". I don't, much."),
        ward: on("It's irregular. It's on my bridge, and nobody filled in a form.", "My own sister's nursing there. Leave it open."),
        masks: on("Our masks are for our people.", "We've got more than we need. I'd trade them for a date."),
      },
    }),
    seat({
      id: "vel", name: "Vellmar", capital: "Vell", line: "Rich and careful. Has the factory.",
      about: ["The best hospitals in the region, and the company that made the vaccine.", "It gives a lot of money away each year and likes it to be mentioned."],
      envoy: { name: "Professor Isolde Crane", post: "Science Adviser", manner: "Brilliant and honest. Was briefed for this by people who aren't." },
      brief: {
        open: ["Professor, you're going to be asked who gets the first vaccine, and you'll be given a line to say, which is that it's \"a matter for the company\".", "You should know that we signed a contract with Arden on 7 August. The first forty million doses are ours. At the rate that they can make it, that's every dose until April. We've eight million people."],
        interests: ["Our own old people vaccinated before the winter.", "Samples, or the vaccine will be out of date by spring.", "To be seen as the ones who helped."],
        weak: ["Forty million doses for eight million people.", "The vaccine was made from Ombrel's samples. They posted them to us in July, and we said thank you."],
        home: "The health minister's told parliament that there's \"no question of a queue\". The question's going to be asked again on Monday.",
        secret: "We've bought every dose that'll be made until April.",
        caught: "Vellmar's contract with Arden is out. Forty million doses, for a country of eight million.",
      },
      objectives: aims(["must doses=none,paid,fifth,need :: Keep enough for your own old people", "must samples=code,swap,free :: Samples of the virus as it changes", "want truth=same,team :: Real dates, from everyone", "want doses=fifth,paid :: Don't give up your whole place in the queue", "want border=checks,weeks :: The bridge open, with tests", "give wages=fund :: Money's the one thing you've plenty of"]),
      worth: worth(`
        truth -2 -2 4 5
        border -1 3 3 -4
        samples -7 1 4 6
        doses 1 4 2 -7
        wages 0 1 -2
        boats -1 0 2 3
        name 0 0 2
        ward 0 -1 2
        masks -2 0 3`),
      also: [{ if: "out.contract & doses=need", n: 9 }, { if: "samples=free & doses=fifth,need", n: 1 }], floor: 12, never: [never("doses=need", "out.contract")],
      talk: {
        hello: "Hello. Do sit. Would you mind having the window open? I know that it's cold. I've read the papers on windows.",
        want: "Samples and true dates. I can't make a vaccine for a virus that I haven't met, and I can't plan for one that people are lying to me about.",
        like: ["{O}. That's right. I don't mean politically. I mean that it's correct.", "I'd hoped that somebody would say {o}."],
        could: ["{O} is defensible.", "I've no scientific objection to {o}. I'll be told if I've got a political one."],
        dislike: ["{O}. I've been asked to be discouraging about that.", "I can see why you'd want {o}. I don't think that they'll let me."],
        never: ["I'm not able to agree to {o}. I'd tell you why, but I've been asked not to.", "No. I'm sorry. {O} is one of three things on a card in my pocket."],
        threat: "I don't find that helpful. I don't think that the virus will either.",
        paper: "Thank you. Data. You've no idea what a relief that is.",
        lost: "Could you define your terms? Do you mean the samples, the dates, the doses or the bridge?",
        deny: "Supply is a matter for the company. That's what I've been asked to say, so I've said it.",
        signs: "Yes. I think that it's good, and I'm allowed to say so.", near: "It's close. There's an error in it somewhere.", no: "No. It wouldn't work, and I'd be lying if I said that it would.",
      },
      on: {
        truth: on("Without real dates my model's a drawing.", "If it began in June and not in July, then it's half as quick as we thought, and half as deadly. That'd be good news. I can't get anyone to see that."),
        border: on("Closing a border buys you about a week. They've had their week.", "Test and open. It's in every textbook, and they've all read the textbook."),
        samples: on("We need samples as it changes. Otherwise the spring vaccine will be for last summer's virus.", "Ombrel sent us the first ones in July. We made the vaccine out of them. I don't think that anyone's told Dr Marlow. I think that somebody should."),
        doses: on("Distribution's a matter for the company.", "One in five would end this sooner than anything that we could do at home. I've written it down for the minister twice."),
        wages: on("People stay at home if they can afford to. It's the cheapest medicine there is.", "We've got money. It's courage that's short. Ask for the money."),
        boats: on("Passenger lists would help a great deal.", "I've a cluster of cases that only makes sense if somebody was ill on a boat on the eighth."),
        name: on("Name it after a place and the next place won't report.", "It's good practice. It's also just good manners."),
        ward: on("It's the best source of data I've got. It's also rather moving.", "Keep it. I've asked if I can go."),
        masks: on("Banning exports makes everyone hoard. Then nobody has any.", "It was a silly idea, and it was ours as well."),
      },
    }),
    seat({
      id: "tam", name: "The Tamsin Islands", capital: "Port Tamsin", line: "Ferries, beaches and one hospital.",
      about: ["Ninety thousand people in winter and four hundred thousand in August.", "Every ferry in the region's theirs. It's how they eat."],
      envoy: { name: "Rosalind Quay", post: "First Minister", manner: "Cheerful, practical and worried sick. Used to run a hotel." },
      brief: {
        open: ["First Minister, on 8 August the Island Queen was tied up at Port Tamsin when the ship's nurse got a positive test. There were 1,140 people aboard. The harbour office rang yours. Yours said that it was one test, and it was the first Saturday of the season.", "She sailed. There've been ninety-one cases since from that boat. We've told everyone that no ferry has carried anybody who was ill."],
        interests: ["Ferries running, somehow.", "Fourteen intensive care beds not turning into forty patients.", "Tourists next year."],
        weak: ["There's an email, and it has the word \"sail\" in it.", "If the ferries stop for the season, a third of the island's out of work."],
        home: "The hotels are paying for half the council's election leaflets. The nurses have started wearing badges that say \"Ask me about the Queen\".",
        secret: "We let a ferry sail with 1,140 people on it after a test had come back positive.",
        caught: "The email about the Island Queen is out. Somebody in the First Minister's office had told her to sail.",
      },
      objectives: aims(["must boats=test,list :: The ferries still running", "must doses=fifth,need :: Vaccine before the winter gales", "want boats=list :: Nobody gets on a boat ill again", "want wages=fund :: Help for the hotels", "want name=code :: A name that doesn't frighten tourists", "give truth=same,team :: You could own up, in good company"]),
      worth: worth(`
        truth 1 1 1 -2
        border 0 1 1 0
        samples 0 1 1 1
        doses -4 -3 5 6
        wages -3 -3 5
        boats 1 -9 5 2
        name 0 -1 2
        ward 0 0 2
        masks -2 -1 4`),
      also: [{ if: "out.queen & boats=list", n: 5 }, { if: "out.queen & truth=same,team", n: 3 }], floor: 11, never: [never("boats=stop")],
      talk: {
        hello: "Hello, love. Have they fed you? There's a machine that does a sort of soup.",
        want: "Boats that run, a bit of help for people who've lost their summer, and some vaccine before the gales. I'm not greedy.",
        like: ["{O}? Oh, you star.", "{O}. That'd let me sleep. I mean it, I'd actually sleep."],
        could: ["{O}. I can make that work. I've had coach parties.", "We'd manage with {o}."],
        dislike: ["{O}. Ooh. I'd have hoteliers on the roof.", "You'd be asking a whole island to go without its dinner. {O}. Think about it."],
        never: ["No, love. {O}, no. There wouldn't be an island left to save.", "I can't. {O} would shut every door on the front."],
        threat: "I've been threatened by brides' mothers. Try again.",
        paper: "Let's have a look. Oh. Oh dear. Right, well, thank you for not reading it out.",
        lost: "You've lost me, love. Boats, vaccine, or money?",
        deny: "No ferry's carried anybody who was ill. That's what I've been told to tell you.",
        signs: "Yes, please. Where do I put my name?", near: "Ooh, nearly. One more go.", no: "I can't take that home. They'd have me doing the washing up.",
      },
      on: {
        truth: on("We've been as open as anyone.", "I'd feel better if it all came out at once. You know when you've broken a vase?"),
        border: on("It isn't our bridge, but it's a shame about those lads in the school.", "If the bridge opened there'd be less fuss about the boats. I shouldn't say that, should I?"),
        samples: on("I ran a hotel. Ask the professor.", "Give the doctor from Ombrel what she wants. She looks as if she's going to fall over."),
        doses: on("We've fourteen beds. When they're full it's a helicopter, and when it's blowing there isn't a helicopter.", "One in five, please. And soon. I lie there listening to the wind."),
        wages: on("There are girls who came over to do a summer season and haven't been paid since the sixth.", "If there was a fund, I'd shut the bars myself and hand over the keys."),
        boats: on("The boats have to run. It isn't just tourists. It's the milk.", "Test everyone. Keep a list. I wish to God that we'd had a list."),
        name: on("\"Lind fever\" on the front page, next to a picture of a beach. Lovely.", "A number. Nobody cancels a holiday because of a number."),
        ward: on("My cousin's girl has gone over to help.", "Keep it open. People need to see something nice."),
        masks: on("We ran out on Tuesday. We're using tea towels.", "If you can get me masks I'll vote for anything that you like."),
      },
    }),
  ],
  secrets: [
    secret("weeks", "omb", 4, "five weeks|24 june|june|earlier than|began earlier|before july|first case|upper lind|register|sat on it", "f3 f4 f16", "The first cases in Ombrel were on 24 June, five weeks before it told anyone.", "That's my handwriting. Yes. The twenty-fourth of June. She was a cherry picker and she was called Ana. I wrote to them that week. I've got the letter. I should have rung somebody like you, and I've thought so every day since. What do you need? You can have all of it."),
    secret("cough", "cas", 5, "212|cases in meren|your own cases|more than four|cough medicine|bad season|laborator*|already have it|already in castrava|hiding cases", "f5 f6 f16", "Castrava had 212 cases of its own and had been calling it a bad season for coughs.", "Where did you get that? No. Never mind. It's accurate. It was accurate a week ago, so it's higher now. If this comes out by itself I'm finished. If it comes out on a morning when everyone's numbers come out, I'm a minister with a plan. Get me that morning."),
    secret("contract", "vel", 5, "forty million|40 million|contract|until april|every dose|bought up|all the doses|who bought", "f7", "Vellmar had bought every dose that Arden would make until April.", "Yes. I found out on Sunday, in the car. Forty million. I asked if somebody had put a nought on by accident. Nobody had. I was told not to mention it, and now I haven't, have I? You have. So let's talk about what one would do if one had any sense."),
    secret("queen", "tam", 4, "island queen|positive test|let it sail|let her sail|told her to sail|8 august|eighth of august|ill on a boat|ill on the ferry|1140", "f9 f10 f16", "The islands let a ferry sail with 1,140 people aboard after one of them had tested positive.", "Oh, love. Yes. It was the first Saturday. I was told that it was one test and it might be wrong, and there were eleven hundred people with buckets and spades. I said, let her go. That was me. I've been round to some of them since. I didn't tell them why I'd come."),
  ],
  docs: [
    doc("f1", "First report of an unknown fever", "Ministry of Health, Lindmark, to the Health Assembly", "2 August", "letter", "all", 0, "mixed", [
      "In accordance with the Health Compact, Ombrel reports eleven cases of fever with cough in the Lind valley. The first patient fell ill on 29 July.",
      "We've reported without delay."], "The first patient fell ill on 24 June.", { bears: "truth", settled: settledBy("f3 f4 f16", "contradicted") }),
    doc("f2", "The closing of the Orsa bridge", "Interior Ministry, Meren", "11 August", "press", "all", 0, "mixed", [
      "Castrava has four cases of Lind fever. All four crossed from Ombrel. The bridge is closed with effect from 1800.",
      "There is no spread within Castrava. A higher than usual number of coughs is seasonal."], "There were 212, and most of them had never been near the bridge.", { bears: "border truth", settled: settledBy("f5 f6 f16", "contradicted") }),
    doc("f3", "Register, Upper Lind clinic", "In Dr Marlow's own hand", "24 June to 2 August", "table", "omb", 0, "reliable", ["Eighty-six names before the day that we reported it."], "Genuine.", { bears: "truth samples", weighs: "vel", table: { head: ["Week of", "Fever with cough", "Died"], rows: [["23 June", "3", "0"], ["7 July", "14", "0"], ["21 July", "41", "1"], ["28 July", "86", "2"]] } }),
    doc("f4", "Sick notes at the fruit sheds", "Payroll office, Lind Growers", "5 August", "table", "", "ask", "reliable", ["We only keep these for the insurance. Nobody's ever asked for them before."], "Genuine. It was there for anybody who asked.", { bears: "truth wages", weighs: "omb vel cas", table: { head: ["Week of", "Pickers off sick", "Same week last year"], rows: [["16 June", "9", "11"], ["30 June", "38", "8"], ["14 July", "97", "12"], ["28 July", "204", "10"]] } }),
    doc("f5", "Weekly count, Central Laboratory", "Meren. For the minister only", "15 August", "table", "cas", 0, "reliable", ["Only nine of these people had been to Ombrel."], "Genuine, and higher by the day that you arrived.", { bears: "truth border", weighs: "vel", table: { head: ["District", "Positive"], rows: [["Orsa", "31"], ["Meren city", "118"], ["Other", "63"], ["Total", "212"]] } }),
    doc("f6", "Cough medicine, sales by week", "Pharmacists' Union of Castrava", "17 August", "table", "", "ask", "unknown", ["Our members would like to know if somebody's going to tell us what's going on."], "Right. They knew before the ministry did.", { bears: "truth border", weighs: "cas vel", settled: settledBy("f5 f16", "confirmed"), table: { head: ["Week of", "Bottles sold", "Same week last year"], rows: [["21 July", "4,100", "3,900"], ["4 August", "11,700", "3,800"], ["11 August", "19,400", "4,000"]] } }),
    doc("f7", "Supply agreement, Vellmar and Arden Biologics", "Clauses 2 and 6", "7 August", "paper", "vel", 0, "reliable", [
      "2. The Company shall supply to the State the first forty million doses manufactured, in priority to any other purchaser.",
      "6. At the Company's present rate of manufacture the Parties expect that the supply under Clause 2 will be complete in April."], "Genuine. Vellmar has eight million people.", { bears: "doses", weighs: "omb tam cas" }),
    doc("f8", "How the vaccine will be shared", "Ministry of Health, Vell", "13 August", "press", "all", 0, "mixed", [
      "Vellmar has always believed that health knows no borders. Arden Biologics is free to supply any country that wishes to buy.",
      "There is no question of a queue."], "There was a queue, and Vellmar was the whole of it until April.", { bears: "doses", settled: settledBy("f7", "contradicted") }),
    doc("f9", "Email: Island Queen, 1540 sailing", "Harbour office, Port Tamsin", "8 August", "letter", "tam", 0, "reliable", [
      "Nurse aboard has one positive, male, 34, cabin deck. 1,140 boarded. Do we hold her? We need to know by 1530.",
      "Reply, 1528: \"FM says it's one test. Sail.\""], "Genuine.", { bears: "boats truth", weighs: "vel" }),
    doc("f10", "Where ninety-one people had been", "Health Assembly, tracing unit", "18 August", "paper", "", "ask", "reliable", [
      "We asked ninety-one patients in three countries where they'd been in the first ten days of August. They don't know each other. All but four had been on the 1540 from Port Tamsin on the 8th.",
      "We've asked the islands for the passenger list. We were told that there isn't one."], "Right. It was that boat.", { bears: "boats truth", weighs: "tam vel cas", settled: settledBy("f9 f16", "confirmed") }),
    doc("f11", "Statement on ferry safety", "Office of the First Minister, Port Tamsin", "14 August", "press", "all", 1, "mixed", ["No ferry has sailed with anybody known to be ill. Our crews are trained, our decks are washed and our beaches are open."], "One had, and the office had been told.", { bears: "boats", settled: settledBy("f9 f10 f16", "contradicted") }),
    doc("f12", "The school at Orsa", "A teacher's letter to the Assembly", "19 August", "letter", "all", 2, "reliable", [
      "There are 340 people in a school for 120. They're from Castrava. They were picking our plums when the bridge was shut.",
      "They've made a rota for the taps. One of them's teaching the little ones chess. They would like to go home and I'd like my classroom back before September."], "True.", { bears: "border wages", weighs: "cas omb" }),
    doc("f13", "What closing a border does", "Professor Crane's office. A review of eleven outbreaks", "19 August", "paper", "all", 2, "reliable", [
      "In the eleven cases that we looked at, closing a border delayed the first wave by between four and nine days. After that it made no difference that we could measure.",
      "Testing at the border and paying people to stay at home did more, and it cost less."], "Sound. It's also invented, like everything here, so don't quote it in an essay.", { bears: "border wages", weighs: "cas" }),
    doc("f14", "How far one dose in five would go", "Health Assembly, staff paper", "20 August", "paper", "all", 3, "reliable", [
      "Arden expects to make 1.2 million doses a week. If one in five went wherever the fever was worst, the Lind valley and every nurse in four countries could be done in five weeks.",
      "No rich country would finish its own programme more than sixteen days later. This assumes that nobody's already bought the lot. We asked the company, and it asked us who wanted to know."], "Sound, and somebody had.", { bears: "doses", weighs: "vel omb tam" }),
    doc("f15", "Post received, Arden Biologics", "Mail room book, Vell", "11 July", "table", "", "ask", "reliable", ["Signed for and taken upstairs."], "Genuine. The vaccine was made from a parcel that Dr Marlow had posted herself.", { bears: "samples doses truth", weighs: "vel omb", table: { head: ["Date", "From", "What"], rows: [["9 July", "Vell University", "Journals"], ["11 July", "Upper Lind clinic, Ombrel", "12 swabs, cold box. \"Please can you tell me what this is\""], ["14 July", "Stationers", "Paper"]] } }),
    doc("f16", "First week on the bridge", "The joint ward, Orsa", "23 August", "paper", "all", "mission", "reliable", [
      "We've 64 patients from four countries and nobody's asked anyone for a passport. While they get better, they talk.",
      "A woman from Upper Lind was ill on 26 June. Eleven people from Meren have never crossed a bridge in their lives. Nine people were on the same ferry, and the nurse on it had already tested one of them.",
      "We aren't writing this to get anybody into trouble. We'd just like the dates to be right."], "Right in every line.", { bears: "truth ward boats", weighs: "omb cas tam vel" }),
    doc("f17", "Cable: masks", "Your embassy in Vell", "22 August", "cable", "all", "clash", "reliable", [
      "Vellmar stopped exports of masks and gloves at midnight. Castrava followed at 0900. Two lorries for Ombrel turned round at the frontier.",
      "Price of a box has gone up by six times since breakfast. My own doctor's asked me if I've got any."], "True.", { bears: "masks", weighs: "vel cas" }),
  ],
  pairs: [
    pair("early", "f1", "f4", "Ombrel says that it began on 29 July. The sheds were short of pickers from the last week of June."),
    pair("coughs", "f2", "f6", "Castrava says that it's four cases and a cough going round. It's selling five times as much cough medicine as last year."),
    pair("line", "f7", "f8", "Vellmar says that there's no queue. It's bought every dose until April."),
    pair("ferry", "f10", "f11", "The islands say that nobody ill has sailed. Eighty-seven people who don't know each other were all on one boat."),
    pair("posted", "f1", "f15", "Ombrel's first patient fell ill on 29 July. Its doctor posted swabs on 11 July."),
  ],
  inquiries: [
    inquiry("r-sheds", "The payroll clerk at Lind Growers", "When did your pickers start being off sick?", "f4", { not: "omb" }),
    inquiry("r-chem", "The Pharmacists' Union in Castrava", "Is anyone selling more cough medicine than usual?", "f6", { not: "cas" }),
    inquiry("r-trace", "The Assembly's tracing unit", "What do the new patients have in common?", "f10", { not: "tam" }),
    inquiry("r-post", "The mail room at Arden", "Where did the first samples come from?", "f15", { after: "early", not: "omb" }),
    inquiry("r-deal", "A lawyer who used to work for Arden", "Has somebody already bought the vaccine?", "f7", { not: "vel" }),
  ],
  first: [
    approach("tone", "home", 1, "There's a camera in the lobby and everybody at home's watching it, because there's nothing else to do. What do you want them to hear?", ["What we know, what we don't, and wash your hands :: Your mother rings to say that it was very clear. :: all+2 tension-5", "That you'll get what your country needs :: It goes down well at home. In here somebody turns their chair round. :: tension+3", "Who started it :: By the time you've sat down, two other delegations have called it a disgrace. :: all-5 tension+9"]),
    approach("books", "home", 1, "The Assembly has asked each of you for your real numbers, before the first session. You know what ours are.", ["Send the real ones :: The Assembly's director rings you herself. She doesn't say anything for a moment. :: all+6 tension-4", "Say that we're still counting :: So's everybody else, it seems. :: all-1", "Send the ones that we've published :: They're in the file now, with your signature under them. :: lied all+1"]),
  ],
  news: [
    news(1, "The Assembly", "There's tape on the floor. Nobody's sure which side of it to stand on."),
    news(2, "Lindmark", "Nine people died yesterday in the valley. One of them was a nurse.", "tension+2"),
    news(2, "Meren", "Two thousand people stood by the bridge with photographs of whoever's stuck on the other side.", "", { not: "cas" }),
    news(3, "A paper in Vell", "\"Who is at the front of the queue?\" The ministry's asked it to take the headline down.", "tension+3", { not: "vel" }),
    news(3, "Port Tamsin", "The hospital has eleven of its fourteen beds full.", "tension+2"),
    news(4, "The Assembly", "Crane was seen drawing something on a napkin for Marlow. Then Marlow drew something back.", "tension-3", { if: "trust>52" }),
    news(4, "The Assembly", "Two delegations have asked for their own lift.", "tension+3", { if: "trust<50" }),
    news("mission", "Orsa", "Somebody's painted a red cross on a bed sheet and hung it from the middle of the bridge. You can see it from both sides."),
    news("clash", "Everywhere", "Every chemist in four countries has a queue outside it.", "tension+2"),
    news("late", "Orsa", "The ward's first patient went home this morning. They clapped her out. She's from Castrava and she went home over the bridge.", "tension-2", { if: "mission" }),
    news("summit", "The Assembly", "The director says that she can have the chairs back whenever you've finished."),
  ],
  approaches: [
    approach("c-marlow", "omb", 2, "I don't know who else to ask. We've run out of oxygen regulators. It's a brass thing about this big. Would you have any?", ["I'll have fifty on a plane tonight :: I don't, sorry. I'm not crying. It's the disinfectant. :: omb+8", "I'll find out who has :: Thank you. Anybody. I don't mind what colour. :: omb+3", "We may need them ourselves :: Of course. No. I'd say the same. :: omb-5"]),
    approach("c-aldane", "cas", 2, "I've 340 people in a school in Orsa and they've got the internet. If you were to call the closing of the bridge \"prudent\", it would help me.", ["It was prudent. Now bring them home :: Both halves noted. I'll use the first. :: cas+5 omb-3", "I'll say that you're looking for a way to bring them home :: That's true, as it happens. :: cas+4", "It was a mistake :: Then we've nothing to discuss before lunch. :: cas-6 omb+2"]),
    approach("c-quay", "tam", 3, "Can I ask you something, love? If somebody had made a mistake. A big one, but they'd meant well. Would you rather know now, or after?", ["Now. I'll help you to say it :: Let me get my thoughts straight. But thank you. I'll take you up on that. :: tam+7 lever.tam+2", "It depends how many people it hurt :: Yes. That's the thing, isn't it. :: tam-1", "I'd rather not be told :: No. Well. Nor would I. :: tam-3"]),
    approach("c-crane", "vel", 3, "I need real dates to work with. I don't need anyone's head on a plate. Can you get people to see the difference?", ["I'll say it in the next session :: Say it slowly. They don't listen when I do it. :: vel+6 omb+2", "You could begin by telling us about the doses :: That's fair. That's horribly fair. :: vel-1 lever.vel+1", "People should answer for it :: Then they'll hide it better the next time. :: vel-4"]),
    approach("c-police", "cas", 4, "My prime minister wants soldiers on the bridge tonight, in case anybody swims for it. You've read more than he has. What do I tell him?", ["Closing it bought a week, and the week's gone. There's a paper that says so :: Four to nine days. I'll read him the number. He likes a number. :: cas+6 omb+3 tension-8 :: doc.f13", "People will film it :: They would, wouldn't they. That may do it. :: cas+2 tension-3", "He may have a point :: I was hoping that somebody'd talk me out of it. :: omb-6 tension+9"], { to: "omb vel tam" }),
    approach("c-ward", "omb", "mission", "The nurses on the bridge would like a photograph with all four of us. It'd mean standing quite close together.", ["I'm on my way :: Bring a coat. It's windy up there. :: omb+3 cas+1 tam+1 vel+1", "I'll send a message :: They'll pin it up. They've got a board. :: omb+1"], { to: "cas vel tam" }),
    approach("c-tea", "tam", "clash", "I've got nurses in tea towels. Somebody's sitting on a warehouse full of masks. If you've any spare I'll never forget it.", ["I'll send what we've got :: Bless you. I mean it. Bless you. :: tam+8 tension-3", "Get the ban lifted and we'll all have some :: I'll shout. I'm good at shouting. :: tam+1", "We can't spare them :: No. Nobody can. That's the trouble. :: tam-5"], { to: "omb cas vel" }),
  ],
  publics: [
    open("calm", "Tell people what helps", "Said to stay at home if you're coughing, and to ring somebody who lives alone.", "all+2 tension-6"),
    open("thanks", "Thank the nurses on both sides of the bridge", "Thanked the nurses. Somebody put it up in the ward at Orsa.", "omb+3 cas+2 tam+1 tension-3"),
    open("number", "Stop calling it Lind fever", "Asked the papers not to name it after a valley full of children.", "omb+6 tam+1 tension-2", "cas vel tam"),
    open("keep", "Say that you might keep the samples back", "Said that samples \"aren't a gift\".", "vel-7 tension+6 lever.vel+3", "omb"),
    open("wall", "Say that the bridge could stay shut all winter", "Said that the bridge would be shut \"for as long as it takes\".", "omb-8 tension+8 lever.omb+2", "cas"),
    open("first", "Say that your own people come first", "Said that \"any government's first duty is to its own\". Three others heard it.", "all-5 tension+7 lever.omb+1 lever.tam+1 lever.cas+1", "vel"),
    open("moor", "Say that you might tie up the boats", "Said that the ferries could stop, and the milk with them. Two mainland ports rang within the hour.", "cas-4 vel-4 tension+4 lever.cas+2 lever.vel+2", "tam"),
  ],
  branch: {
    mission: { title: "The ward on the bridge", body: ["On Thursday night a nurse from Castrava walked out to the middle of the Orsa bridge with a box of masks, and put it down. A nurse from Ombrel came and fetched it. By midnight there were six of them and a tent. By morning there was a ward, in the one place where neither side could say that it was the other's.", "You've two more days. Whether the ward stays is now on the table."] },
    clash: { title: "No masks", body: ["At midnight Vellmar stopped the export of masks and gloves. Castrava did the same at nine, and by noon so had everybody. There were fights in two pharmacies, and a lorry was stopped and emptied on the Lindmark road.", "The summit has been brought forward to tomorrow. The ban's on the table with everything else."] },
  },
  meters: [
    meter("deaths", "People who've died of it", "thousand in all", 0, -1, 32, "1 22 41 63 70 74", "truth:same -6 -3, truth:team -8 -4, border:checks -1 0, doses:fifth -14 -5, doses:need -22 -8, wages:each -3 -1, wages:fund -9 -4, boats:test -3 -1, boats:list -6 -3, boats:stop -4 0, samples:swap -5 -6, samples:free -6 -7, samples:code -1 -1, ward:keep -3 -1, masks:now -3 0"),
    meter("work", "People out of work because of it", "thousand", 0, -1, 150, "310 420 360 390 290 240", "border:checks -60 -20, border:weeks -55 -20, border:shut 40 20, wages:fund -40 -25, boats:test -20 0, boats:list -25 -10, boats:stop 30 0, doses:fifth -25 -20, doses:need -40 -30"),
    meter("warn", "Days before a new disease gets reported", "on average", 0, -1, 22, "34 36 38 39 40 41", "truth:same -14 -8, truth:team -20 -12, samples:swap -6 -4, name:code -5 -3, name:lind 3 2, wages:fund -3 -2"),
  ],
  badYear: "In the third year it changes, and comes back.",
  after: [
    { year: 1, if: "!signed", good: false, text: "The bridge stays shut until March. The fever goes round it, by way of an airport, in nine days." },
    { year: 2, if: "!signed", good: false, text: "Vellmar throws away eleven million doses that have gone out of date. The valley gets its first in the same week." },
    { year: 3, if: "!signed", good: false, text: "It changes and comes back. The country where it happens waits for seven weeks before it says so, and when it's asked why, it points at Ombrel." },
    { year: 1, if: "truth=same", good: true, text: "Everyone publishes at eight o'clock on a Monday. Four countries have something to be ashamed of, so nobody has the time to point. By Wednesday the professor's model works." },
    { year: 1, if: "truth=team", good: true, text: "The Assembly's doctors spend nine days in the registers. They find 311 cases that nobody had counted, and a letter from Dr Marlow that nobody had answered." },
    { year: 1, if: "signed & truth=none,own", good: false, text: "Nobody ever does agree when it began. There are four official dates. Schoolchildren in each country learn a different one." },
    { year: 1, if: "border=weeks", good: true, text: "The school at Orsa is empty by the tenth of September. The chess set's been left behind, with a note." },
    { year: 1, if: "border=checks", good: true, text: "The bridge opens with a tent at each end. One in two hundred tests positive, and gets a bed and some soup in place of a fence." },
    { year: 1, if: "boats=stop", good: false, text: "The ferries stop. The islands run out of milk on the sixth day, and people start crossing in fishing boats, with no tests at all." },
    { year: 2, if: "doses=need", good: true, text: "Vellmar tears up its place in the queue. The valley's vaccinated by November. An old lady in Vell waits for five extra weeks and tells a reporter that she thinks that's about right." },
    { year: 2, if: "doses=fifth", good: true, text: "One dose in five goes up the track to Lind. Dr Marlow gives the first one herself, and then she goes to bed for two days." },
    { year: 2, if: "signed & doses=paid,none", good: false, text: "Vellmar has enough by Christmas to do everyone twice. Ombrel's turn comes in April." },
    { year: 3, if: "samples=swap,free & doses=fifth,need", good: true, text: "It changes and comes back. Ombrel posts the new samples the same day. There's a new vaccine in eleven weeks, and this time the valley's on the first list." },
    { year: 3, if: "signed & samples=none,code", good: false, text: "It changes and comes back. The factory has the code and nothing to test it on. It takes most of a year." },
    { year: 4, if: "wages=fund", good: true, text: "The fund's wound up with a little left over. It had paid 190,000 people to stay at home, and somebody works out that it was cheaper than the funerals would have been." },
    { year: 5, if: "signed & name=code & truth=same,team", good: true, text: "A doctor in a small town sees something odd on a Tuesday. She reports it on the Wednesday. Nobody closes anything, two people fly in with a box, and it turns out to be nothing much." },
    { year: 5, if: "signed & name=none,lind", good: false, text: "People still call it Lind fever. Children from the valley say that they're from Lindmark." },
  ],
  epilogue: "Ombrel said nothing because the last time it owned up, it was punished for it. Everybody else had a reason as well, and some of the reasons were votes and some were buckets and spades. A disease does very well when each country thinks that it's the only one with something to hide.",
});
