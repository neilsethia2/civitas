import { aims, approach, clause, crisis, doc, inquiry, meter, never, news, on, open, pair, seat, secret, settledBy, worth } from "../write";

export const karrow = crisis({
  id: "karrow", title: "The Karrow Strait", kind: "Security", place: "Between Tervane and Quillon", minutes: 50, difficulty: "Demanding",
  line: "A cargo ship has cut a patrol boat in half, at night, on a line that two countries don't agree about. Three sailors are dead and nineteen are locked up.",
  situation: [
    "At ten to three on Saturday morning the cargo ship Castella Rose hit the Tervane patrol boat P-41 in the Karrow Strait. P-41 broke in two. Five of her crew were pulled out. Three weren't.",
    "Tervane has taken the ship into harbour at Skarn and put her crew of nineteen in a barracks. Solmark, whose flag she flies, wants them home. Solmark's friend Belcourt has sent a frigate to have a look. Each side says that the other one was where it shouldn't have been.",
    "Quillon is small, neutral, and has the only hotel with enough rooms. You've got until Sunday. The funerals are on television every evening.",
  ],
  map: {
    shapes: [
      { seat: "tev", d: "M40 30 L300 24 L340 60 L322 104 L262 128 L214 168 L140 176 L70 150 Z", at: [168, 84] },
      { seat: "sol", d: "M400 300 L470 262 L560 270 L588 330 L560 392 L440 396 L392 356 Z", at: [492, 336] },
      { seat: "qui", d: "M206 288 L250 262 L306 270 L330 304 L300 340 L236 342 Z", at: [268, 312] },
      { seat: "bel", d: "M490 40 L580 32 L592 150 L540 190 L496 150 Z", at: [543, 102] },
    ],
    lines: [
      { kind: "border", d: "M34 236 C140 236 230 222 300 196 C370 170 420 150 470 148" },
      { kind: "lane", d: "M34 262 C150 262 230 236 318 206 C400 178 440 220 452 270" },
    ],
    marks: [
      { kind: "sea", text: "Karrow Strait", at: [110, 216] }, { kind: "site", text: "P-41 went down here", at: [318, 206] },
      { kind: "city", text: "Skarn", at: [262, 128] }, { kind: "city", text: "St Aumer", at: [250, 262] },
      { kind: "ship", text: "The frigate Antler", at: [396, 120], if: "clash" }, { kind: "ship", text: "Survey ship", at: [330, 238], if: "mission" },
    ],
  },
  history: [
    { when: "1951", text: "Tervane and Quillon draw a line down the strait. They draw it on two different maps." },
    { when: "1988", text: "Quillon's pilots start guiding big ships through, for a fee. It's now a fifth of the island's income." },
    { when: "2009", text: "A tanker goes aground. Everybody agrees that there ought to be proper lanes. A committee's formed." },
    { when: "2017", text: "Belcourt promises to keep its warships twenty miles from the line unless it's told Tervane first." },
    { when: "2024", text: "The committee on lanes meets for the eleventh time." },
    { when: "Saturday", text: "The collision." },
  ],
  inForce: [
    { name: "The Karrow Understanding, 1988", says: "Ships over 120 metres carry a Quillon pilot from one end of the strait to the other." },
    { name: "The Belcourt Assurance, 2017", says: "Belcourt's warships stay twenty miles off the line, or give Tervane a day's notice." },
  ],
  bodies: [
    { name: "The Pilots' House at St Aumer", about: "Forty-one pilots and a radar mast. Knows every ship that's ever come through." },
    { name: "The Seamen's Mission", about: "Visits crews who are held abroad. Has been allowed in once." },
  ],
  known: ["Three of P-41's crew of eight died.", "The Castella Rose was carrying farm machinery and was four hours late.", "Her crew are being held at Skarn and haven't been charged."],
  unverified: ["Tervane says that P-41 was on a routine patrol inside its own waters, with her lights on.", "Solmark says that the bridge was properly manned.", "Quillon says that its radar has \"nothing useful\" for that night."],
  unknown: ["Why nobody on either bridge saw the other until it was too late.", "Where the pilot was.", "Who else was out there."],
  days: ["Tuesday 14 October", "Wednesday 15 October", "Thursday 16 October", "Friday 17 October", "Saturday 18 October", "Sunday 19 October", "Monday 20 October. The summit"],
  needs: ["tev", "sol"],
  clauses: [
    clause("crew", "The nineteen", "the crew", "When do the crew of the Castella Rose go home?", "crew|nineteen|19|prisoners|held|detain*|sailors home|men|barracks|go home", ["now :: At once :: letting them go at once :: at once|now|immediate*|today|straight away", "said :: When they've each given a statement :: letting them go once they've given statements :: statement*|interview*|questioned|testimony", "trial :: After a trial :: a trial first :: trial|court|charge*|prosecut*"]),
    clause("ship", "The Castella Rose", "the ship", "What happens to the ship?", "the ship|castella|vessel|cargo ship|impound*|forfeit*|bond", ["bond :: Released against a bond :: releasing her on a bond :: bond|deposit|guarantee", "look :: Released after all four have been over her :: letting her go after a joint inspection :: inspect*|look over|examin*|joint", "keep :: Kept :: keeping her :: keep*|forfeit*|confiscat*|sold"]),
    clause("inquiry", "Who finds out what happened", "the inquiry", "Who investigates, and what do they get to see?", "inquiry|enquiry|investigat*|find out|who was to blame|panel|captains|evidence handed", ["navy :: Tervane's navy :: an inquiry by Tervane's navy :: navy|tervane's own|military", "joint :: Two people from each of the four :: a joint inquiry :: joint|all four|two from each|together", "sea :: Foreign sea captains, with every recording handed over :: a panel of foreign captains who get every recording :: captains|outside|independent|recording*|foreign"]),
    clause("families", "The three families", "the families", "What's done for the families of the dead?", "famil*|widow*|compensat*|dead|pension*|payment*|apolog*|fault", ["fund :: Solmark pays, and nobody admits anything :: a payment with no admission :: no admission|without admit*|solmark pays|ex gratia|no fault", "blame :: Solmark pays, and says that it was at fault :: a payment and an admission of fault :: admi* fault|admission|accept* blame|apolog*|at fault", "both :: Everyone pays into one fund, and says that they're sorry :: one fund that everyone pays into :: everyone pays|all pay|one fund|shared fund|both sides"]),
    clause("navies", "The warships", "the warships", "What do the navies do from now on?", "warship*|nav*|frigate|antler|patrol*|hotline|twelve miles|12 miles", ["free :: Each navy pleases itself :: leaving the navies alone :: pleases|alone|as now|free", "call :: A hotline, and a day's notice of anything in the strait :: a hotline and a day's notice :: hotline|notice|phone|tell each other", "back :: Nobody's warships within twelve miles of the line :: keeping every warship twelve miles off :: twelve|12|pull back|withdraw*|keep off|away"]),
    clause("night", "The rules for going through", "the rules for the strait", "What does every ship have to do from now on?", "rules|lights|pilot*|transponder|rest hours|tired|fatigue|going through|regulation*", ["pilot :: The pilot stays aboard the whole way :: pilots who stay aboard the whole way :: pilot*", "rest :: Pilots all the way, and officers' hours checked in port :: pilots, and a check on officers' hours :: hours|rest|tired|fatigue|check* :: k7", "lights :: Pilots all the way, and everyone shows lights, navies too :: lights on everything that floats, navies too :: light*|transponder|signal|navies too :: k4"]),
    clause("line", "The line itself", "the line", "Does any of this settle where the line is?", "the line|border|boundary|map*|1951|waters", ["quiet :: Nothing here touches the line :: leaving the line out of it :: nothing|leave|untouched|without prejudice|out of it", "court :: The line goes to a court :: sending the line to a court :: court|judge*|arbitrat*|settle*"]),
    clause("lanes", "The lanes", "the lanes", "Do you finally draw two lanes on the chart?", "lane*|chart|traffic|one way|survey", ["study :: Send it back to the committee :: sending it back to the committee :: committee|study|later", "draw :: Draw them this year, from the new survey :: drawing the lanes this year :: draw|this year|now|survey"], "mission"),
    clause("ports", "The port ban", "the port ban", "When can Tervane's ships use Solmark's ports again?", "port ban|ports|ban|boycott|embargo", ["after :: When the last of the crew is home :: lifting it when the crew's home :: home|crew|when", "now :: As soon as this is signed :: lifting it on signature :: signature|now|at once|signed"], "clash"),
  ],
  seats: [
    seat({
      id: "tev", name: "Tervane", capital: "Skarn", line: "Lost three sailors. Has the ship and the nineteen.",
      about: ["A cold, proud coast with a small navy that everybody has a cousin in.", "It says that the strait north of the line is its own. It's the only country whose map says so."],
      envoy: { name: "Magda Rohn", post: "Foreign Secretary", manner: "Formal and very quiet. Went to the first of the funerals and came straight here." },
      brief: {
        open: ["Secretary, the country wants somebody punished. What you need to know before you sit down is that it may not be them.", "P-41 had no lights on and her transponder was switched off. She was two miles south of our own line, waiting for a cigarette boat. The commander hadn't told the base. He was one of the three. His widow hasn't been told, and nor has the prime minister's office, in so many words."],
        interests: ["Something for the families that isn't an insult.", "An inquiry that doesn't begin and end with us.", "The line left where our map says that it is."],
        weak: ["There's a log. Two people have seen it, and one of them has a brother who's a journalist.", "We can't hold nineteen people for ever without charging them with something."],
        home: "There are candles along the sea wall at Skarn. Any minister who lets the crew go for nothing will be walking past them.",
        secret: "Our boat was dark, silent and on the wrong side of our own line.",
        caught: "P-41's log has reached a newspaper. No lights, no signal, and two miles south of where Tervane said that she was.",
      },
      objectives: aims(["must families=fund,blame,both :: Something for the three families", "must crew=none,said,trial :: The crew don't just walk out", "want navies=call,back :: Belcourt's frigate kept at a distance", "want line=none,quiet :: The line left alone", "want families=blame,both :: Somebody says sorry", "give ship=bond,look :: You could let the ship go. She's taking up the good berth"]),
      worth: worth(`
        crew -1 -7 3 3
        ship 0 1 2 2
        inquiry 1 4 0 -4
        families -6 2 6 5
        navies -2 -3 2 5
        night 0 1 2 -3
        line 1 3 -6
        lanes 0 0 1
        ports -3 0 4`),
      also: [{ if: "out.dark & night=lights", n: 4 }, { if: "out.dark & inquiry=sea", n: 4 }], floor: 12, never: [never("crew=now", "families=blame,both"), never("line=court")],
      talk: {
        hello: "Thank you for coming to see me. I may be poor company.",
        want: "Three families have been told that someone will answer for this. I'd like that to be true, and I'd like it to be the right someone.",
        like: ["{O}. Yes. I could stand on the sea wall and say that.", "That's decent. {O}. I'll tell them that you said it."],
        could: ["{O} could be borne.", "I won't thank you for {o}. I won't refuse it either."],
        dislike: ["{O}. Do you have any idea what they'd say to me in Skarn?", "I've been to one funeral this week and there are two to go. Ask me about {o} after that."],
        never: ["No. I won't discuss {o}.", "{O} would mean that they died for nothing, and that I'd agreed to it."],
        threat: "We've just lost three people. What exactly did you think you'd frighten us with?",
        paper: "I'll read it tonight. I don't sleep much at the moment.",
        lost: "I'm sorry, I didn't follow. Is it about the crew, the ship, the families or the inquiry?",
        deny: "P-41 was on a routine patrol in our own waters. That's our statement.",
        signs: "I'll sign that. I'd like a minute by myself first.", near: "It's close to something that I could defend.", no: "I can't take that to the families.",
      },
      on: {
        crew: on("They'll go home when they've told us what happened.", "I don't want nineteen men in a barracks. Let each of them give a statement and I'll drive them to the airport myself."),
        ship: on("She's evidence.", "She can go. The harbourmaster asks me every morning."),
        inquiry: on("Our navy's holding an inquiry. It's what navies do.", "If outsiders see our recordings they'll have questions for us. I know what the questions are. I'm not ready to be asked them on television."),
        families: on("Two of them have children under five. Begin there.", "It isn't the money. It's that somebody should say it out loud. I'd even say it with them, if they said it first."),
        navies: on("There's a foreign frigate closer to our coast than it's promised to be. I'd like somebody to notice.", "Get that frigate back behind twelve miles and I can talk about nearly anything."),
        night: on("We've always followed the rules.", "I'd vote for lights on everything. I'd do it tonight. But they'd ask me why."),
        line: on("The line isn't on the agenda.", "If the line goes to a court we might lose it. Nobody at home knows that but the lawyers."),
        lanes: on("There's been a committee since 2009.", "My commander would be alive if there'd been lanes. Draw them."),
        ports: on("Solmark's shut its ports to our fishing boats. They had nothing to do with it.", "The fish is rotting in Skarn. I'd give a good deal to have those ports open."),
      },
    }),
    seat({
      id: "sol", name: "Solmark", capital: "Marrick", line: "Owns the flag on the ship. Wants its nineteen people back.",
      about: ["A trading country that has more ships than it has people to sail them.", "Eleven of the nineteen are its own. The rest come from everywhere, and their families ring the ministry too."],
      envoy: { name: "Bram Oster", post: "Minister of Transport", manner: "Large, loud and kind. Knows all nineteen names and uses them." },
      brief: {
        open: ["Minister, the officer on the bridge was called Ruben Dahl. He's 26. When P-41 went under his bow he'd been on duty for nineteen hours.", "The company sent us a tidy log that says he'd been on for six. Then the ship's cook, who doesn't like the company, sent us a photograph of the real one. If that comes out it isn't only the company that's finished. We inspected her in June and passed her."],
        interests: ["All nineteen home.", "The ship back before the insurers lose interest.", "No admission of fault that a court could read."],
        weak: ["The rest log has been rewritten, and there's a photograph of the original.", "We inspected her in June."],
        home: "There are nineteen yellow chairs in the square at Marrick. School parties come to look at them.",
        secret: "The officer on the bridge had been working for nineteen hours, and the log was changed to hide it.",
        caught: "There's a photograph of the Castella Rose's real log. The man on her bridge had been on duty for nineteen hours.",
      },
      objectives: aims(["must crew=now,said :: The crew home, with no trial", "must families=none,fund,both :: No admission that it was all your fault", "want ship=bond,look :: The ship back", "want inquiry=joint,sea :: An inquiry that isn't run by Tervane's navy", "want night=lights :: Navies follow the same rules as everyone else", "give night=rest,pilot :: You could tighten up on tired officers. You should have already"]),
      worth: worth(`
        crew -8 7 4 -12
        ship -2 4 2 -5
        inquiry 0 -5 2 2
        families 0 2 -6 1
        navies 0 0 2 1
        night 0 1 -2 3
        line 0 1 0
        lanes 0 0 2
        ports 1 2 0`),
      also: [{ if: "out.tired & night=rest", n: 3 }, { if: "out.tired & families=both", n: 2 }], floor: 11, never: [never("crew=trial"), never("ship=keep", "crew=now")],
      talk: {
        hello: "Come in, come in! Have you eaten? I've got soup. I can't think without soup.",
        want: "Nineteen people on a plane. I've got a list. Do you want me to read it to you? I can do it from memory.",
        like: ["{O}! Now you're talking. I could kiss you, but I won't.", "Yes! {O}. I'll ring Marrick before you change your mind."],
        could: ["{O}. All right. I've swallowed worse today and it's only Tuesday somewhere.", "Fine, {o}, if it gets them home."],
        dislike: ["{O}? Oh, come on. You wouldn't take that and nor will I.", "You want me to go on television and say {o}? Have you seen me on television?"],
        never: ["No. No, no. Not {o}. I've met their mothers.", "{O}? Then we've nothing to say to each other, and I'm a man who always has something to say."],
        threat: "Oh, don't do that. You're better than that. Sit down and have some soup.",
        paper: "Give it here. Where are my glasses? Right. Hm. Well, that changes the soup.",
        lost: "You've lost me. Crew? Ship? Families? Pick one and hit me with it.",
        deny: "The bridge was properly manned. I've got the log. It's a very neat log.",
        signs: "Done. Give me the pen. Give me two pens.", near: "We're nearly there! I can smell it. One more thing.", no: "No. I'd have to go home and face nineteen chairs.",
      },
      on: {
        crew: on("They were doing their jobs. They rang the coastguard, they threw the rafts over, they pulled five of those lads out. And you lock them up?", "If Magda needs them to give statements first, they'll give statements. They want to. They keep asking to."),
        ship: on("It's a big old boat full of tractors. Let her go.", "The ship matters to the owners. I'll be honest with you, I'm not in love with the owners."),
        inquiry: on("Anyone but the navy that lost the boat. You can't mark your own homework.", "Outside captains would be fair. They'd find some things on our side too. I'd sooner that they did it than that a newspaper did."),
        families: on("We'll pay. Of course we'll pay. But nobody's going to make me sign a confession.", "If everyone put something in and everyone said sorry, I'd be the first in the queue."),
        navies: on("Belcourt's a good friend. A bit keen.", "I'd be happier if all the grey ships went home. Ours too. They make my insurers cry."),
        night: on("A 200-metre ship lit up like a birthday cake, and they say that we didn't look where we were going.", "Put lights on everything, and I'll put a limit on hours. There, I've said it. Young Ruben shouldn't have been up there."),
        line: on("I don't care where the line is. I care where my people are.", "Leave the line alone and Magda will breathe easier. Then everyone will."),
        lanes: on("We've been asking for lanes since I had hair.", "Draw the blessed things."),
        ports: on("They've got our people, so they can't have our ports. It isn't subtle.", "I never liked the ban. It's the fishermen who pay for it. Give me the crew and it's gone."),
      },
    }),
    seat({
      id: "bel", name: "Belcourt", capital: "Ashmere", line: "Solmark's large friend. Has a frigate in the area, and hasn't said how near.",
      about: ["The biggest navy in the region, and the habit of being asked for help.", "It's promised to defend Solmark's ships. Nobody's ever asked what that would mean in practice."],
      envoy: { name: "Helen Strand", post: "Under-Secretary of Defence", manner: "Clipped. Has never used an adverb that she didn't need." },
      brief: {
        open: ["Under-Secretary, the frigate Antler was six miles from the collision. She had it on her thermal camera from start to finish.", "She was supposed to be twenty miles off and to have told Tervane that she was coming. She'd done neither. So we have the only film of what happened, and we can't say so without admitting where it was taken from."],
        interests: ["Solmark's people home, so that nobody asks us to fetch them.", "Freedom to sail where we need to.", "The 2017 promise forgotten about, gently."],
        weak: ["A sailor on Antler has put a photograph of the sunrise on the internet. It has the coast in it.", "If it's shown that we watched three men drown and said nothing, no one will care about the reason."],
        home: "The opposition thinks that we've gone soft and the newspapers think that we've gone mad. The budget vote's on Wednesday week.",
        secret: "Our frigate was six miles away, where it had promised not to be, and it filmed the whole thing.",
        caught: "Somebody has worked out where Belcourt's frigate was on Saturday. It was six miles away, and it hasn't said a word.",
      },
      objectives: aims(["must crew=now,said :: Solmark's people home", "must navies=none,free,call :: No rule that pushes your navy out", "want night=pilot,lights :: Clear rules for the strait", "want inquiry=joint,sea :: A real inquiry", "want lanes=draw,none :: Get out with something to show for it", "give navies=call :: You could promise to ring first. You did promise, once"]),
      worth: worth(`
        crew -4 4 3 -6
        ship 0 1 1 -2
        inquiry 0 -2 2 -3
        families 0 1 0 1
        navies 2 3 2 -8
        night 0 1 1 2
        line 0 0 3
        lanes 0 0 2
        ports 0 1 1`),
      also: [{ if: "out.film & inquiry=sea", n: 5 }], floor: 9, never: [never("navies=back"), never("crew=trial")],
      talk: {
        hello: "Good morning. You have ten minutes. So do I.",
        want: "The crew released. The strait open. Our ships left alone. In that order.",
        like: ["{O}. Agreed.", "Good. {O}. Next."],
        could: ["{O} is acceptable.", "No objection to {o}."],
        dislike: ["{O}. We'd want something for that.", "I don't like {o}. I'll say so once."],
        never: ["No. {O} isn't open.", "We won't accept {o}. Move on."],
        threat: "I'm going to assume that came out wrong.",
        paper: "Noted. I'll have it checked. You'll hear by morning.",
        lost: "Be specific. Crew, ships, inquiry or rules?",
        deny: "Our vessels were in compliance with their orders. I've nothing to add.",
        signs: "We'll support it. Good work.", near: "One point outstanding.", no: "Not in that form.",
      },
      on: {
        crew: on("Nineteen civilians held without charge. It ends this week.", "Statements first is fine. We'd send the plane."),
        ship: on("She's Solmark's concern.", "Nobody at the ministry has asked me about the ship. Not once."),
        inquiry: on("It has to be credible.", "There may be a recording that would help. I'd need to know what it'd be used for. And against whom."),
        families: on("They should be looked after.", "Three sailors. I've written those letters. We'd put money in."),
        navies: on("We sail where the law lets us.", "A day's notice we can do. Twelve miles we can't. It'd be used against us in six other seas."),
        night: on("Same rules for everyone. It's how you don't hit things.", "Yes, including us. Don't quote me."),
        line: on("We take no position on the line.", "A court would find against Tervane. We'd enjoy that. Solmark would pay for it."),
        lanes: on("Overdue.", "I'd like to go home with a chart in my bag and not a casualty list."),
        ports: on("That's a matter for Solmark.", "The ban was a mistake. I told them so."),
      },
    }),
    seat({
      id: "qui", name: "Quillon", capital: "St Aumer", line: "The island in the middle. Has the pilots, the radar and the hotel.",
      about: ["Sixty thousand people, a lighthouse and a school for pilots. Everybody who goes through the strait pays it something.", "Neutral since 1951. It's hosted eleven rounds of talks and lost a lot of teaspoons."],
      envoy: { name: "Tomas Ebrey", post: "Harbour Minister", manner: "Talks a great deal when he's nervous. He's nervous." },
      brief: {
        open: ["Minister, there's a rule that the pilot stays on till the far end. On Saturday ours got off forty minutes early, because there was weather coming and he wanted his bed. Ten minutes after the time he should still have been there, she hit the boat.", "We've got it all on the radar, too. We told everyone that there was \"nothing useful\". That was the harbourmaster, in a panic, and now it's the position of the government."],
        interests: ["Ships going on paying for pilots.", "Nobody fighting in the front garden.", "Not being blamed."],
        weak: ["The pilot boat's log has the time on it.", "If ships stop trusting the pilots, the island has sheep and the lighthouse."],
        home: "Everybody here is somebody's uncle. The pilot's the mayor's.",
        secret: "Our pilot had left the ship forty minutes early, and we've got the radar recording that we said we hadn't.",
        caught: "Quillon does have a radar recording. It also has a pilot who was at home in bed.",
      },
      objectives: aims(["must night=pilot,rest,lights :: Ships still have to take a pilot", "must navies=call,back :: No more grey ships creeping about", "want inquiry=joint,sea :: You help to run whatever comes next", "want lanes=draw,none :: Lanes, if there's a chance of them", "want line=none,quiet :: Nobody mentions the line", "give night=rest,lights :: Your pilots could do with some rules as well"]),
      worth: worth(`
        crew -2 2 3 -1
        ship -1 2 2 -1
        inquiry 0 1 2 -3
        families 0 1 0 2
        navies -3 -3 3 4
        night -5 5 4 3
        line 0 2 -3
        lanes 0 -1 4
        ports 0 1 2`),
      also: [{ if: "out.pilot & inquiry=sea", n: 4 }], floor: 11, never: [],
      talk: {
        hello: "Oh! Hello. Good. Is it cold out? It's always cold. Did they give you the room over the kitchen? I told them not to.",
        want: "Well, calm. Calm, and the pilots, obviously the pilots, and I suppose for everyone to go home friends. Is that a lot?",
        like: ["{O}? Oh, that's wonderful. That's exactly the sort of thing. I'll write it down.", "Yes, yes, {o}, yes. My wife said that somebody would say that."],
        could: ["{O}. I should think so. I can't see why not. Can you see why not?", "We could do {o}, I think. I'd have to ask the mayor. But I think so."],
        dislike: ["{O}. Hm. Hm! It's only that the pilots wouldn't, well, they wouldn't.", "I don't want to be difficult about {o}. I'm going to be, a bit."],
        never: ["I can't. I really can't. {O} would finish us.", "No. Sorry. {O}, no. Sorry."],
        threat: "Oh dear. Please don't. There are children on the quay.",
        paper: "Is that for me? To keep? Oh. Oh, I see. Right.",
        lost: "Sorry, I was thinking about the boiler. Do you mean the pilots, the inquiry, the navies or the crew?",
        deny: "The radar? No, nothing useful. It was, um. It was raining.",
        signs: "Yes! Yes, we'd sign that. Shall I ring the bell? We've got a bell.", near: "It's ever so nearly right.", no: "I don't think I could. I'm sorry. I did try to like it.",
      },
      on: {
        crew: on("They've been no trouble. My sister takes them cake. Took them cake. Before the barracks.", "If they give statements they'll say when the pilot left. So I was hoping, well. I was hoping for not too many questions."),
        ship: on("She's blocking the view from the hotel, if I'm honest. When she's here. She isn't here. I mean that in general I'm for moving her on.", "Let her go and the next one will take a pilot. That's how I look at it."),
        inquiry: on("We'd be happy to host it. We've got a hall.", "If it's outside captains they'd want the recording. And there is, I mean, there might be. You didn't hear that."),
        families: on("My mother lost a brother on that water. Of course they should have something.", "We'd put in. We ought to. I can't tell you why we ought to."),
        navies: on("I counted four grey ships on Sunday. Four! In the strait! With the regatta coming!", "A hotline would do it. I'd have it in my kitchen."),
        night: on("The pilots keep everyone safe. It's what they're for.", "The whole way means the whole way. Yes. It should have been the whole way."),
        line: on("We don't talk about the line. We've got two maps and we hang them in different rooms.", "Please don't send it to a court. We might win. Then what would we do?"),
        lanes: on("I've been on the committee for nine years. I do the biscuits.", "If you got us lanes they'd put up a statue of you. A small one."),
        ports: on("It's bad for everyone. The ferry has stopped.", "Could they just stop it? Could you ask them to just stop it?"),
      },
    }),
  ],
  secrets: [
    secret("dark", "tev", 5, "no lights|lights off|without lights|unlit|dark|transponder|switched off|south of|wrong side|smuggl*|cigarette", "k3 k4 k15", "P-41 had no lights and no signal, and was two miles south of Tervane's own line.", "Who else has seen this? All right. He was a good officer and he was chasing a smuggler. He turned everything off so that they wouldn't see him, and they didn't. Nor did anybody else. His wife doesn't know. I'd ask you to remember that there's a person at the end of every sentence you say about it."),
    secret("tired", "sol", 4, "nineteen hours|19 hours|tired|asleep|on duty|rest log|hours|fatigue|falsif*|rewrote|rewritten|changed the log|two logs", "k6 k7 k15", "The officer on the bridge had been on duty for nineteen hours and the company rewrote the log.", "Oh, Lord. Sit down. I've been carrying that about since Sunday like a stone. He's twenty-six. He'd done the loading, the paperwork and two watches. We passed that ship in June. I passed that ship in June. What do you want me to do? I'll do it. Just don't let them hang it all on the boy."),
    secret("film", "bel", 4, "antler|six miles|film*|camera|thermal|recording|saw it|watched|where was your|2017|twenty miles|closer than", "k9 k10", "Belcourt's frigate was six miles away, against its promise, and filmed the collision.", "I see. That's Antler, yes. Six miles. There's a film. Eleven minutes of it. She put boats in the water, for the record, and was told to call them back. Not by me. If there's an inquiry I'd trust, it can have the film. I'd like it to be asked for politely."),
    secret("pilot", "qui", 4, "got off|early|forty minutes|40 minutes|where was the pilot|pilot left|pilot was|radar recording|have a recording|nothing useful|in bed", "k12 k4 k15", "Quillon's pilot had left the ship forty minutes early, and Quillon had the radar recording all along.", "Oh. Oh, no. Is that the boat log? It is, isn't it. He's the mayor's brother-in-law. He said that there was weather coming. There's always weather coming! And we do have the recording. It's in my desk. I've been sitting on top of it, actually. I'm so glad. Is that strange? I'm so glad."),
  ],
  docs: [
    doc("k1", "Statement on the loss of P-41", "Ministry of Defence, Skarn", "Sunday", "press", "all", 0, "mixed", [
      "P-41 was on a routine patrol in Tervane waters, showing the lights required by law, when she was run down by the cargo vessel Castella Rose.",
      "Lieutenant Commander Aksel Brandt, Petty Officer Nils Voss and Seaman Jon Arden are dead. Their families have been told."], "P-41 was two miles south of Tervane's line with no lights.", { bears: "inquiry families", settled: settledBy("k3 k4 k15", "contradicted") }),
    doc("k2", "Statement of Halloran Lines", "The owners of the Castella Rose, Marrick", "Sunday", "press", "all", 0, "mixed", [
      "The bridge was manned by a qualified officer who had come on watch six hours earlier after a full rest period. A Quillon pilot had guided the vessel through the strait.",
      "Our thoughts are with all those affected."], "He'd been on for nineteen hours, and the pilot had gone.", { bears: "crew inquiry", settled: settledBy("k6 k7 k15", "contradicted") }),
    doc("k3", "P-41, bridge log", "Recovered from the forward section. Two copies", "Saturday", "table", "tev", 0, "reliable", ["Last entry in the commander's own hand."], "Genuine.", { bears: "night inquiry", weighs: "sol", table: { head: ["Time", "Entry"], rows: [["0140", "Lights out. Transponder off. Base not informed, will explain."], ["0215", "2.1 miles S of line. Waiting on contact from the east."], ["0244", "Large vessel to SW. She'll pass astern."]] } }),
    doc("k4", "Radar, St Aumer mast", "The Pilots' House. Export from the recorder", "Saturday", "table", "qui", 0, "reliable", ["The small contact gives no signal at any time. It's shown at the position where it was first seen."], "Genuine. Quillon had said that there wasn't one.", { bears: "night inquiry navies", weighs: "tev sol bel", table: { head: ["Time", "Castella Rose", "Other contacts"], rows: [["0200", "Mid-strait, 13 knots. Pilot boat alongside", "None"], ["0231", "13 knots, no change of course", "Small, no signal, 2 miles S of the Tervane line"], ["0250", "Contact merges", "Large, no signal, 6 miles NE, stopped"]] } }),
    doc("k5", "Our radar on Saturday night", "Harbourmaster, St Aumer", "Monday", "letter", "all", 1, "mixed", [
      "In answer to your request, the mast was working but there is nothing useful for the period in question owing to rain.",
      "I hope that this is of assistance."], "It was a clear night until four, and there was a recording.", { bears: "inquiry", settled: settledBy("k4 k15", "contradicted") }),
    doc("k6", "Hours of duty, second officer R. Dahl", "Photograph of a page, from the ship's cook", "Sunday", "picture", "sol", 0, "unknown", [
      "On duty from 0750 Friday (loading), then the 1200 watch, then cargo papers, then the 0000 watch. It comes to nineteen hours.",
      "Underneath, in a different hand: \"Redo this one. Six hours. Thanks.\""], "Genuine. The cook was right to send it.", { bears: "night crew", weighs: "tev", settled: settledBy("k7 k15", "confirmed") }),
    doc("k7", "Loading record, Port of Marrick", "Dock office, Marrick", "Friday", "table", "", "ask", "reliable", ["Signed for by the same officer each time."], "Genuine. He can't have been asleep.", { bears: "night crew", weighs: "tev sol", table: { head: ["Time", "Cargo", "Signed for the ship"], rows: [["0810", "Holds 1 and 2", "R. Dahl"], ["1120", "Hold 3", "R. Dahl"], ["1540", "Hold 4, and papers", "R. Dahl"], ["1905", "Sailed", "R. Dahl"]] } }),
    doc("k8", "Weather at St Aumer light", "Lighthouse keeper's book", "Saturday", "table", "all", 2, "reliable", ["The keeper has filled in this book every three hours since 1994."], "Accurate. There was no rain.", { bears: "inquiry", weighs: "", table: { head: ["Time", "Sky", "Seeing"], rows: [["0000", "Clear", "10 miles"], ["0300", "Clear, no moon", "9 miles"], ["0600", "Rain from W", "2 miles"]] } }),
    doc("k9", "Antler, position and recording", "Belcourt fleet headquarters. Eyes only", "Saturday", "cable", "bel", 0, "reliable", [
      "0250 ANTLER STOPPED 6.1 MILES NE OF COLLISION. THERMAL CAMERA RECORDING HELD, 11 MIN. SHOWS SMALL VESSEL UNLIT.",
      "BOATS LOWERED 0256. RECALLED 0304 ON ORDERS. TERVANE COASTGUARD ON SCENE 0319.",
      "TERVANE WAS NOT INFORMED OF OUR PRESENCE. REPEAT NOT."], "Genuine.", { bears: "navies inquiry", weighs: "tev qui sol" }),
    doc("k10", "A sailor's sunrise", "A public photograph, posted on Saturday evening", "Saturday", "picture", "", "ask", "unknown", [
      "Somebody on a grey ship has photographed the sun coming up behind a lighthouse. The caption says \"long night\".",
      "The lighthouse is St Aumer. From the angle and the size of it, the camera was about seven miles to the north-east. The only grey ship with a rail like that one is the Antler."], "Right to within a mile.", { bears: "navies", weighs: "tev bel qui", settled: settledBy("k9 k15", "confirmed") }),
    doc("k11", "Fleet movements, routine notice", "Belcourt Ministry of Defence", "Monday", "press", "all", 1, "mixed", [
      "The frigate Antler is on a planned visit to the region and was some distance from the strait at the time of Saturday's tragic accident.",
      "Belcourt honours the assurances that it gave in 2017."], "\"Some distance\" was six miles.", { bears: "navies", settled: settledBy("k9 k10 k15", "contradicted") }),
    doc("k12", "Pilot boat log", "St Aumer pilot station", "Saturday", "table", "qui", 0, "reliable", ["The far end of the strait's reached, for a ship at 13 knots, at about 0240."], "Genuine. He left forty minutes before he should have.", { bears: "night", weighs: "sol tev", table: { head: ["Time", "Entry"], rows: [["2305", "P. Ebrey aboard Castella Rose"], ["0200", "P. Ebrey off Castella Rose. Weather expected"], ["0225", "Boat in. All ashore"]] } }),
    doc("k13", "The Karrow Understanding", "Articles 3 and 5", "1988", "paper", "all", 0, "reliable", [
      "Article 3. A vessel of more than 120 metres shall carry a pilot from the Western Mark to the Eastern Mark.",
      "Article 5. The pilot shall not leave the vessel between those Marks save for illness or danger to life."], "Genuine.", { bears: "night", weighs: "qui" }),
    doc("k14", "Visit to the crew at Skarn", "The Seamen's Mission", "Wednesday", "paper", "all", 2, "reliable", [
      "We saw all nineteen. They're fed and they're warm. Nobody's hurt them.",
      "The second officer, Mr Dahl, hasn't slept since they came ashore. He asked us what the three men were called.",
      "Every one of them says that they'd like to make a statement. They've asked four times."], "True in every line.", { bears: "crew families", weighs: "tev sol qui" }),
    doc("k15", "Joint survey of the wreck", "Divers from all four countries", "Saturday 18 October", "paper", "all", "mission", "reliable", [
      "The wreck of P-41 is 2.1 miles south of the line claimed by Tervane. The light switches on her bridge are all in the off position.",
      "We've also seen both ships' logs, the pilot boat's log and two recordings that we hadn't been told about. We're grateful to everyone who changed their mind overnight.",
      "No one of these things caused it. Take away any one of them and it wouldn't have happened."], "Right. It's the best paragraph that anyone wrote about the whole business.", { bears: "inquiry night lanes", weighs: "tev sol bel qui" }),
    doc("k16", "Cable: the quay at Skarn", "Your embassy in Skarn", "Saturday 18 October", "cable", "all", "clash", "reliable", [
      "About four thousand outside the barracks last night. Singing, mostly. Some bottles towards midnight.",
      "Solmark's closed its ports to Tervane boats. Forty-one trawlers sitting at the quay full of fish and the smell's reached the ministry."], "Accurate, including the smell.", { bears: "ports crew", weighs: "sol tev" }),
    doc("k17", "What lanes would do", "The committee on lanes, eleventh report", "2024", "paper", "all", 3, "reliable", [
      "Between 2015 and 2023 there were 61 near misses in the strait. In our estimate 48 of them wouldn't have happened with two separate lanes.",
      "The cost is two buoys and a chart. The committee has recommended this on eleven occasions."], "Sound, and eleven times too polite.", { bears: "lanes night", weighs: "bel qui tev" }),
  ],
  pairs: [
    pair("rain", "k5", "k8", "The harbourmaster blames the rain. The lighthouse keeper's book says that it was clear until after three."),
    pair("rested", "k2", "k7", "The owners say that the officer had a full rest. He'd been signing for cargo since eight the morning before."),
    pair("left", "k12", "k13", "The pilot got off at two o'clock. The rule says that he stays until the far end."),
    pair("near", "k10", "k11", "Belcourt says that the Antler was \"some distance\" off. Somebody aboard photographed the lighthouse."),
    pair("unlit", "k1", "k4", "Tervane says that P-41 was lit and in her own waters. The radar has her silent, two miles south."),
  ],
  inquiries: [
    inquiry("q-dock", "The dock office at Marrick", "Who was signing for cargo on Friday?", "k7"),
    inquiry("q-sun", "A man who identifies ships for a hobby", "Were there any other warships about on Saturday?", "k10", { not: "bel" }),
    inquiry("q-radar", "A radar technician at the Pilots' House", "Is there really no recording?", "k4", { after: "rain", not: "qui" }),
    inquiry("q-boat", "The cox of the pilot boat", "What time did you fetch the pilot?", "k12", { not: "qui" }),
  ],
  first: [
    approach("tone", "home", 1, "The hotel has put a microphone at the bottom of the stairs. You'll have to walk past it. What do you want to say?", ["Say the names of the three who died, and go in :: Nobody asks a question. Somebody takes the microphone away. :: all+3 tension-5", "Say that you expect answers :: It's fair. It's also what everybody else said. :: tension+3", "Say whose fault it was :: You can hear them typing as you go through the door. :: all-5 tension+9"]),
    approach("books", "home", 1, "Quillon has asked each of you to hand over anything you hold about Saturday night. You know what we hold.", ["Hand it over, all of it :: You could hear a pin drop. Then somebody says \"thank you\", and it isn't clear who. :: all+6 tension-4", "Say that we're still looking :: So is everyone. It must be a very untidy region. :: all-1", "Say that our statement's complete :: That's what we've said, then. In those words. :: lied all+1"]),
  ],
  news: [
    news(1, "St Aumer", "The hotel's full. The Harbour Minister is sleeping at his sister's."),
    news(2, "Skarn", "Petty Officer Voss was buried this morning. He was thirty-one and played the cornet.", "tension+2"),
    news(2, "Marrick", "A nineteenth yellow chair has been put out in the square. Somebody had miscounted."),
    news(3, "A paper in Ashmere", "\"How long do we wait?\" It's the headline, and also most of the article.", "tension+4"),
    news(3, "Skarn", "The barracks has asked for nineteen more blankets and a guitar."),
    news(4, "St Aumer", "Oster and Rohn were seen on the harbour wall with two mugs of something.", "tension-3", { if: "trust>52" }),
    news(4, "The strait", "Two patrol boats and a corvette have been circling each other since noon. Nobody seems to know how to stop first.", "tension+4", { if: "trust<50" }),
    news("mission", "St Aumer", "The divers went down at first light. There were four flags on one boat, and they'd run out of pole."),
    news("clash", "The strait", "The Antler has come round the headland with her lights on. All of them, this time.", "tension+3"),
    news("late", "The divers", "They've finished. They'd like it known that the soup was excellent.", "", { if: "mission" }),
    news("summit", "The hotel", "There's a wedding on Tuesday. They'll need the room."),
  ],
  approaches: [
    approach("b-oster", "sol", 2, "I've got nineteen mothers ringing me. Could you go and see the crew? You, in person. It'd mean something coming from you.", ["I'll go this afternoon :: You're a good sort. Take them some chocolate. Ruben likes the kind with nuts. :: sol+8 tev-1", "I'll ask Tervane to let a doctor in :: That'd help. Thank you. :: sol+3", "It'd look like taking sides :: It'd look like kindness, but all right. :: sol-4"]),
    approach("b-rohn", "tev", 2, "The third funeral's tomorrow, in Skarn. Jon Arden. He was nineteen. I'm told that it would be noticed if somebody from your delegation came.", ["Somebody will be there :: I'll tell his father. Thank you. :: tev+8", "I'll write to the family :: That's kind. They keep the letters in a tin. :: tev+3", "I don't think that we can :: No. I thought perhaps not. :: tev-6"]),
    approach("b-ebrey", "qui", 3, "Sorry, sorry, have you got a second? If somebody had, say, a thing that they'd said they hadn't got. And then they wanted to say that they had. How would one do that?", ["Bring it to me first. I'll say you were a help :: Would you? Oh, would you? I'll think about it. I'm thinking about it now. :: qui+7 lever.qui+2", "You stand up and say it :: In front of people? Right. Yes. No, you're right. :: qui+1", "Is this about the radar? :: What radar? Goodness, is that the time. :: qui-4"]),
    approach("b-strand", "bel", 3, "Your assessment. If we sent a boat to Skarn to collect the crew, would Tervane resist?", ["Yes, and you'd have started a war over nineteen people who are coming home anyway :: Clear. I'll pass that on. :: bel+4 tev+2 tension-7", "Give me until Sunday :: Sunday. Not Monday. :: bel+2 tension-2", "They'd back down :: Understood. I'll tell them that you think so. :: bel+2 tev-5 tension+10"], { to: "sol qui" }),
    approach("b-crew", "tev", 4, "My prime minister wants to charge the second officer tonight. I've asked him to wait for a reason. Give me one.", ["The Mission says that they've all asked to make statements. Let them :: Four times, it says. I hadn't been told that. I'll read it to him down the telephone. :: tev+6 sol+5 tension-8 :: doc.k14", "You'd never be able to let him go again :: No. That's true. I'll try that. :: tev+2 tension-3", "I haven't got one :: Then I'll have to find one myself. :: tev-3 tension+4"], { to: "sol bel qui" }),
    approach("b-divers", "qui", "mission", "The divers want somebody to sign for the boat. It's just a form. It does say that if they find anything we all have to publish it.", ["Sign it :: Lovely. I'll sign too. Oh, my hand's shaking. Look at that. :: qui+3 tev+1 sol+1", "Ask them to show us first :: I'll ask. I don't think they will. They're divers. :: qui-1"], { to: "tev sol bel" }),
    approach("b-ports", "tev", "clash", "Forty-one trawlers can't land their catch. Those families had nothing to do with this. Would you say so?", ["I'll say it today :: Thank you. They'll hear it on the quay. :: tev+7 sol-2 tension-3", "When the crew's home :: So we're using fishermen now. I see. :: tev-5"], { to: "bel qui" }),
  ],
  publics: [
    open("calm", "Ask the navies to slow down", "Asked every ship in the strait to go at the speed of a ferry.", "all+2 tension-6"),
    open("names", "Remember both crews", "Talked about the three who died and the five who were pulled out, and about who pulled them out.", "tev+4 sol+4 tension-3"),
    open("free", "Call for the crew to be let go", "Said that nineteen people shouldn't be in a barracks without a charge.", "sol+5 bel+3 tev-5 tension+2"),
    open("charge", "Say that there'll be charges", "Said that charges \"can't be ruled out\". In Marrick they lit more candles.", "sol-8 bel-5 tension+10 lever.sol+2", "tev"),
    open("ban", "Talk about closing your ports", "Said that ports are \"for friends\".", "tev-7 qui-3 tension+8 lever.tev+2", "sol"),
    open("fleet", "Announce an exercise", "Announced an exercise. It's the sort with live shells.", "tev-8 qui-7 sol+1 tension+14 lever.tev+3", "bel"),
    open("close", "Warn that the pilots might stop", "Said that no pilot can be asked to work in a war zone. Three hundred ships read it.", "bel-5 sol-4 tev-3 tension+5 lever.sol+2 lever.bel+2 lever.tev+1", "qui"),
  ],
  branch: {
    mission: { title: "Four flags on one boat", body: ["On Friday evening the wind dropped, and somebody pointed out that the wreck was only forty metres down. All four of you have divers. By nine o'clock there was a list, and by midnight there was a boat.", "You've two more days. There's also a chart on the table now, with two lanes pencilled on it, and nobody has rubbed them out."] },
    clash: { title: "The headland", body: ["At dawn on Saturday the frigate Antler came round the headland, inside the twelve miles. Tervane put four patrol boats in front of her. For nineteen minutes nobody in this building said anything. Then she turned.", "Solmark has shut its ports to Tervane. The summit's been brought forward to tomorrow, and the ban will have to be dealt with too."] },
  },
  meters: [
    meter("misses", "Near misses in the strait", "a year", 0, -1, 7, "8 9 9 13 11 12", "night:pilot -2 -1, night:rest -4 -2, night:lights -5 -4, lanes:draw -4 -3, navies:call -2 -3, navies:back -3 -4, navies:free 2 3, inquiry:sea -1 0"),
    meter("ships", "Ships coming through", "a day", 0, 1, 14, "62 54 50 41 47 48", "crew:now 5 1, crew:said 5 1, ship:bond 3 0, ship:look 3 0, ship:keep -4 -2, night:pilot 2 1, night:rest 3 2, night:lights 3 3, lanes:draw 5 3, navies:call 2 4, navies:back 3 4, ports:now 3 1, ports:after 2 1, line:court -2 -2"),
    meter("boats", "Warships in sight of St Aumer", "on a usual day", 0, -1, 4, "5 5 6 9 7 7", "navies:call -3 -4, navies:back -5 -7, navies:free 1 2, crew:trial 2 1, line:quiet -1 -1, line:court 1 2, families:both -1 0"),
  ],
  badYear: "In the third year, two warships meet in fog.",
  after: [
    { year: 1, if: "!signed", good: false, text: "The crew are let go in ones and twos over seven months. Ruben Dahl's the last. Nobody ever tells him what he was charged with." },
    { year: 3, if: "!signed", good: false, text: "Two warships meet in fog, and neither knows that the other one's there. One fires. It misses. The price of insuring a ship through the strait goes up by four times in a day." },
    { year: 5, if: "!signed", good: false, text: "The committee on lanes meets for the sixteenth time." },
    { year: 1, if: "crew=said", good: true, text: "All nineteen give statements. It takes two days and a great deal of tea. Magda Rohn does drive some of them to the airport." },
    { year: 1, if: "crew=now", good: null, text: "The crew are home by Thursday. There are nineteen people in nineteen yellow chairs and a brass band. In Skarn they turn the television off." },
    { year: 1, if: "crew=trial", good: false, text: "The trial opens in March and lasts for five months. The second officer is convicted of something, and then pardoned for it." },
    { year: 2, if: "inquiry=sea", good: true, text: "The captains report. It's four pages long. It says that it took a dark boat, a tired man, an absent pilot and a silent frigate, and that any three of them would have been all right." },
    { year: 2, if: "inquiry=navy", good: false, text: "The navy's inquiry finds that the navy wasn't to blame. Nobody in the strait believes a word of it, and that goes for the navy too." },
    { year: 2, if: "inquiry=joint", good: null, text: "The joint inquiry can't agree on a last paragraph, so it prints two. The first nineteen pages are very good." },
    { year: 2, if: "families=both", good: true, text: "The fund's called after all three of them. Jon Arden's father asks for a part of it to go to the crew who pulled the others out." },
    { year: 2, if: "families=blame", good: null, text: "Halloran Lines goes bankrupt, as soon as the word \"fault\" is on paper. The families are paid by the government of Solmark, late." },
    { year: 2, if: "signed & inquiry=none", good: false, text: "Nobody wrote down who was going to find out what happened, so nobody does. There are four versions of it. Each has its own documentary." },
    { year: 3, if: "navies=call,back", good: true, text: "Two warships come close in fog. The telephone in Tomas Ebrey's kitchen rings at four in the morning. He gets them both to stop, in his pyjamas, and then can't get back to sleep." },
    { year: 3, if: "signed & navies=none,free", good: false, text: "Two warships meet in fog. There's a shot, and a hole in a funnel, and a bad week. Everyone asks why there wasn't a telephone." },
    { year: 4, if: "lanes=draw", good: true, text: "The lanes are in. It cost two buoys and a chart. The committee holds a party, and then it has nothing to meet about." },
    { year: 4, if: "line=court", good: false, text: "The court finds for Quillon. Tervane doesn't accept it, and there are now three maps." },
    { year: 5, if: "night=lights", good: true, text: "It's five years since a ship was hit in the strait. There's a light on everything that floats, and on a clear night people come up to St Aumer to look at it." },
    { year: 5, if: "signed & !night=lights,rest,pilot", good: false, text: "Nobody ever did change the rules for going through. There've been two more collisions. Both of them were small." },
  ],
  epilogue: "P-41 was dark, the officer was worn out, the pilot had gone home and the frigate had seen it all and said nothing. Each of the four governments knew its own part by Sunday, and each thought that it was the whole story. If they'd put their papers in one pile on the first morning, there wouldn't have been much left to negotiate.",
});
