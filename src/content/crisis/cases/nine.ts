import { aims, approach, clause, crisis, doc, inquiry, meter, never, news, on, open, pair, seat, secret, settledBy, worth } from "../write";

export const nine = crisis({
  id: "nine", title: "Nine Minutes", kind: "False alarm", place: "Halden Bay", minutes: 55, difficulty: "Hard",
  line: "Last night a radar screen showed six missiles that weren't there. The bombers went up, the submarines went out, and nobody's called them back.",
  situation: [
    "At twelve minutes past three this morning a screen in Tyrrin showed six missiles coming over the pole from Voskar. At twenty-one minutes past, it didn't. In between, Tyrrin sent up its bombers from the base it has in Calder. Voskar saw the bombers, and sent out its submarines.",
    "There weren't any missiles. Everybody knows that now. But the bombers are still in the air, because of the submarines, and the submarines are still out, because of the bombers.",
    "Norrin sits in the middle with a weather station, a hotel, and no army to speak of. It's lent you the hotel. It's asked everybody to take their boots off at the door.",
  ],
  map: {
    shapes: [
      { seat: "tyr", d: "M50 210 L150 190 L196 240 L180 330 L90 350 L46 290 Z", at: [118, 276] },
      { seat: "cal", d: "M196 240 L262 226 L304 276 L286 342 L214 352 L180 330 Z", at: [240, 296] },
      { seat: "nor", d: "M262 92 L330 76 L366 118 L344 168 L280 172 L250 134 Z", at: [308, 126] },
      { seat: "vos", d: "M420 130 L530 110 L580 190 L556 320 L452 340 L400 250 Z", at: [492, 228] },
    ],
    lines: [
      { kind: "lane", d: "M150 190 C200 90 380 40 470 120" },
      { kind: "border", d: "M196 240 L180 330" },
      { kind: "lane", d: "M400 250 C360 220 340 240 304 276" },
    ],
    marks: [
      { kind: "site", text: "Cold Ness radar", at: [104, 214] }, { kind: "site", text: "Bomber base", at: [262, 322] },
      { kind: "city", text: "Halden Bay", at: [300, 152] }, { kind: "site", text: "Bunker 4", at: [516, 292] },
      { kind: "ship", text: "Submarines", at: [352, 232] }, { kind: "sea", text: "The Cold Sea", at: [360, 340] }, { kind: "site", text: "The open gate", at: [226, 346], if: "mission" },
    ],
  },
  history: [
    { when: "1961", text: "Tyrrin and Voskar each work out that they could destroy the other in thirty-one minutes. Both of them call this safety." },
    { when: "1979", text: "Calder lets Tyrrin build a base. Parliament's told that it's for \"transport\"." },
    { when: "1986", text: "A telephone line's put in between the two capitals. It's tested on the first of every month." },
    { when: "2011", text: "The line's cut off during an argument about fish. Nobody puts it back." },
    { when: "03:12 today", text: "Six missiles on a screen at Cold Ness." },
    { when: "03:21", text: "No missiles." },
  ],
  inForce: [
    { name: "The Halden Understanding, 1974", says: "Neither side will send its submarines past the Line unless it \"has reason to\". It doesn't define a reason." },
    { name: "The Calder Basing Act, 1979", says: "Foreign aircraft may use the base. Parliament's to be told of \"any change in their character\"." },
  ],
  bodies: [
    { name: "The Halden Bay weather station", about: "Five people and a dog. They've got the best radar in the north, because snow's hard to see." },
    { name: "The Cold Sea Commission", about: "Meets once a year about fish. At the moment it's the only body that all four of you still belong to." },
  ],
  known: ["Cold Ness showed six missiles at 03:12, and nothing at 03:21.", "Eleven bombers are in the air and nine submarines are at sea.", "The telephone between the capitals was cut off in 2011."],
  unverified: ["Tyrrin says that it was \"a technical fault\".", "Voskar says that it \"was never in any doubt\".", "Calder says that the bombers were unarmed."],
  unknown: ["What was really on the screen.", "What Voskar did in the nine minutes.", "Whether anybody else could see that the sky was empty."],
  days: ["This morning, 9 am", "This afternoon", "This evening", "Midnight", "The next day", "The second night", "Dawn. The tankers can't stay up after this"],
  clauses: [
    clause("down", "Standing down", "standing down", "Who stops first?", "stand down|standing down|stop|bombers land|recall|call back|call them back", ["same :: Both in the same hour, with Norrin counting :: both in the same hour :: same hour|same time|together|both", "tyrrin :: Tyrrin first, Voskar a day later :: Tyrrin going first :: tyrrin first|tyrrin going first|going first|bombers first", "slow :: A few at a time, over a week :: a few at a time over a week :: week|few at a time|stages|slowly"]),
    clause("phone", "The telephone", "the telephone line", "How do they talk the next time?", "telephone|phone|line|hotline|ring|talk to each other", ["direct :: Capital to capital, tested every morning :: a direct line tested every morning :: direct|capital to capital|every morning|straight", "norrin :: Through the weather station in Norrin :: a line through Norrin :: through norrin|weather station|norrin"]),
    clause("wait", "How long anyone has to wait", "the waiting time", "How long before an order can be given?", "wait*|minutes|how long|delay|order can be given|time to think", ["ten :: Ten minutes, and two people have to agree :: ten minutes and two people :: ten|10|two people", "thirty :: Thirty minutes, and a call first :: thirty minutes and a call first :: thirty|30|call first|half an hour"]),
    clause("radar", "Who watches the sky", "the radar", "Whose eyes do we trust?", "radar|screen|watch*|sky|eyes|watch room", ["swap :: An officer from each in the other's radar room :: swapping officers :: swap*|exchange|officer from each|each other's", "joint :: One shared watch room in Norrin :: a shared watch room in Norrin :: shared|joint|one room|watch room in"]),
    clause("say", "What people are told", "what people are told", "What do you say about last night?", "told|public|people are told|explain|announce*|tell people|story", ["fault :: \"A technical fault\" :: calling it a technical fault :: technical fault|fault|glitch", "full :: Everything, from everyone, on the same day :: telling everything on the same day :: everything|whole story|all of it|same day", "later :: A full account in ten years :: a full account in ten years :: ten years|later|sealed"]),
    clause("base", "The bombers in Calder", "the base", "What happens to the base?", "base|calder|bombers at|aircraft at", ["asis :: As it was :: leaving the base as it was :: as it was|leave it|leaving|no change", "empty :: The bombers stay. Nothing's loaded :: bombers with nothing loaded :: nothing loaded|unarmed|unloaded|empty", "gone :: All of them go home within a year :: sending all the bombers home :: go home|all of them|gone|sending all|close"]),
    clause("gate", "The open gate", "the open gate", "Do the visits go on?", "gate|visit*|crews|open gate|inspect*", ["shut :: Shut it again once everyone's down :: shutting the gate again :: shut*|close|once everyone", "keep :: Leave it open, on both sides :: leaving the gate open :: leave it open|leaving|keep|both sides|stay open"], "mission"),
    clause("line", "The submarines and the Line", "the submarines", "When do the submarines go back?", "submarine*|boats|the line|past the line|sea", ["when :: When the bombers have landed :: pulling them back when the bombers land :: when the bombers|landed|after|land", "now :: Tonight, before anything else :: pulling the submarines back tonight :: tonight|now|first|before anything"], "clash"),
  ],
  seats: [
    seat({
      id: "tyr", name: "Tyrrin", capital: "Tyr Regis", line: "It saw the missiles. It sent up the bombers.",
      about: ["Big, rich, and used to being believed.", "Its President was on television by six, in a cardigan, saying that the system had worked."],
      envoy: { name: "Air Marshal Edda Corrow", post: "Deputy Chief of the Defence Staff", manner: "Has flown everything. Drinks her tea standing up. Hasn't slept, and would like you not to mention it." },
      brief: {
        open: ["Air Marshal, you've seen the log from Cold Ness. It was a training tape. Somebody'd left it in the machine after Thursday's exercise, and at 03:12 the night shift pressed the wrong key. \"Six inbound\" is exercise nine.", "It isn't the first time this year. It's the third. In March it was the moon. In June it was geese. Nobody outside the building's been told, and that includes the President."],
        interests: ["The bombers down before a crew falls asleep.", "Voskar's submarines back behind the Line.", "Nobody to lose faith in the radar. It's the only thing that stands between us and a guess."],
        weak: ["It was a tape.", "It's the third time since March."],
        home: "The President's said that the system worked. He's pleased with the line. He's going to say it again at noon.",
        secret: "It was a training tape that somebody had left in the machine, and it's the third false alarm this year.",
        caught: "The log from Cold Ness is out. It was a training tape. It was the third time since March, and the President hadn't been told.",
      },
      objectives: aims(["must down=same,slow :: The submarines to go back as your bombers land", "must wait=none,ten :: Not to be left waiting while something's on its way", "want phone=direct,norrin :: Somebody to ring", "want base=asis,empty :: To keep the base at Calder", "want radar=swap,joint :: Another pair of eyes", "give say=full :: You could tell people what was on the tape"]),
      worth: worth(`
        down -8 6 -5 2
        phone -2 4 3
        wait 1 2 -6
        radar 0 3 2
        say 1 3 -5 2
        base 3 2 1 -7
        gate 0 0 2
        line -3 1 4`),
      also: [{ if: "out.tape & say=full", n: 6 }, { if: "out.tape & radar=joint,swap", n: 3 }, { if: "out.tape & wait=thirty", n: 6 }], floor: 12, never: [never("down=tyrrin", "line=now & phone=direct,norrin"), never("say=full", "out.tape")],
      talk: {
        hello: "Morning. I won't sit, if it's all the same to you. If I sit I'll stop.",
        want: "I've got eleven crews who've been up there for nine hours on coffee and fright. I want to bring them home, and I want to know that it's safe to.",
        like: ["{O}. Good. That I can brief.", "{O}. I'd fly with that."],
        could: ["{O}. It'd hold.", "I've had worse than {o} in a flight plan."],
        dislike: ["{O} leaves me blind on one side.", "You want me to tell a crew {o}? You tell them. I'll give you a headset."],
        never: ["No. I can't give away the only minutes that I've got. {O}, no.", "Negative. Not {o}."],
        threat: "Somebody really did try to kill me once. He was better at it.",
        paper: "Right. Let me see that in the light. ... Right.",
        lost: "Say again? Standing down, the telephone, the waiting, or the radar?",
        deny: "It was a technical fault. It's been identified. That's the statement.",
        signs: "That'll do. Get me a line to Calder. I'm bringing them in.", near: "You're nearly lined up. Left a bit.", no: "I can't land anyone on that.",
      },
      on: {
        down: on("My crews can stay up until dawn tomorrow. Then they've got to come down, one way or the other.", "Same hour. Somebody with no dog in the fight does the counting. I could sell that to a man in a cardigan."),
        phone: on("I tried to ring them. Did you know that? At 03:14. I got a recorded voice, about fish.", "I'd have given my right arm for a telephone last night. I don't care whose desk it's on."),
        wait: on("From up there it's twenty-six minutes to my daughter's school. You can't ask me to sit on my hands for thirty.", "If the radar can be wrong, then ten minutes is a gift. I know that. I knew it last night, at about minute seven."),
        radar: on("The radar's the best there is.", "I'd like somebody else in the room. Somebody who'd say, \"That's funny.\" Nobody said it."),
        say: on("The President's said that the system worked. So it worked.", "If Voskar told its story on the same day, then I could tell mine. Not before."),
        base: on("The base keeps Calder safe.", "It's the loading that frightens people. The aircraft are just aircraft. I could live without the loading."),
        gate: on("I let two of theirs look round a bomber. They were very polite. They took their hats off.", "Leave it open. My youngest pilot's swapped her badge for a fur hat and she won't take it off."),
        line: on("Nine boats, past the Line, and they've turned their radios off.", "If they came back tonight I could land everybody by breakfast. I'd land first, if they were moving."),
      },
    }),
    seat({
      id: "vos", name: "Voskar", capital: "Voskagrad", line: "It saw the bombers. It sent out the submarines.",
      about: ["Enormous and cold. It's been invaded four times and mentions it.", "Its President's seventy-nine and doesn't like being woken up."],
      envoy: { name: "Anselm Dragh", post: "First Deputy Foreign Minister", manner: "Dry as a biscuit. Plays chess by post with a dentist in Calder, and is losing." },
      brief: {
        open: ["Anselm, they're to be told that there was never any doubt. There was some doubt.", "At 03:17 the President gave the order. It went down to Bunker 4, and the duty officer there, a Colonel Maren Tolk, wrote it down, looked at it and didn't pass it on. He said that his hand wouldn't do it. He said that six was a stupid number to start a war with. At 03:21 it was all over. He's under arrest. You've been asked not to bring him up."],
        interests: ["Bombers away from Calder. It's eleven minutes from there to the capital.", "To look as if we never blinked.", "Time. An old man and a telephone need more than nine minutes."],
        weak: ["We were one colonel away.", "He's under arrest for it, and his wife's started writing letters."],
        home: "The President's doctor has asked if all this could be finished by Thursday.",
        secret: "The President gave the order to fire, and a colonel in Bunker 4 refused to pass it on.",
        caught: "A colonel's wife has written to a newspaper. At 03:17 Voskar's President gave the order to fire, and her husband wouldn't pass it on. He's in prison.",
      },
      objectives: aims(["must base=empty,gone :: Nothing loaded at Calder", "must down=same,tyrrin :: Not to be the one that blinks first", "want wait=thirty,ten :: More time to think", "want phone=direct :: A line to Tyrrin that doesn't go through anybody", "want say=none,fault,later :: Nothing in the papers about the colonel", "give radar=joint,swap :: You could let somebody look at your screens"]),
      worth: worth(`
        down -5 5 9 -6
        phone -2 4 1
        wait -2 3 5
        radar 0 1 1
        say 2 3 -6 2
        base -6 -7 5 9
        gate 0 1 1
        line -1 4 -6`),
      also: [{ if: "out.colonel & say=full", n: 7 }, { if: "out.colonel & wait=thirty", n: 3 }, { if: "line=now & base=gone", n: 5 }], floor: 16, never: [never("say=full", "out.colonel"), never("line=now", "base=empty,gone"), never("base=asis")],
      talk: {
        hello: "Good morning. Do you play? No? A pity. It passes the time, and there may not be a great deal of it.",
        want: "From Calder to my capital is eleven minutes. Our President takes nine to find his glasses. I would like the sum to come out differently.",
        like: ["{O}. Yes. That's a quiet move. I like those.", "You surprise me. {O}. I shall write to my dentist."],
        could: ["{O}. It doesn't lose a piece.", "One could live with {o}. One has lived with worse."],
        dislike: ["{O}. And what do we get? The pleasure of your company?", "You'd like us to take {o} on trust. We had some trust once. It was invaded."],
        never: ["No. I'd be retired by lunch, and not to the seaside. {O}, no.", "That's mate in two, and I'm the king. No."],
        threat: "Please. I've been threatened by professionals. They didn't raise their voices.",
        paper: "May I? Hm. Hm. It's better than ours. Ours would have had a seal on it, and would have been less true.",
        lost: "I've lost the board for a moment. The bombers, the base, the telephone or the waiting?",
        deny: "The situation was understood from the first moment. There was never any doubt. I'm told that it's a very good sentence.",
        signs: "I resign. I mean that I agree. It's the same word, in the game.", near: "One more move. I can see it. Can you?", no: "No. You've left your queen out.",
      },
      on: {
        down: on("You put up eleven aircraft and we put out nine boats. We've been very moderate.", "In the same hour, no one's first. I'd like no one to be first. It's the only way that anyone ever stops."),
        phone: on("There was a telephone. You cut it off, or we did. There was some herring involved.", "Direct. If it goes through Norrin he'll say that they're listening. They would be. They'd be right to."),
        wait: on("Nine minutes is a long time in a speech, and no time at all in a dressing gown.", "Thirty. Give him thirty. Give him time to be talked out of it. I'll say no more than that."),
        radar: on("Our own radar saw your bombers very clearly.", "Our screens are older than your officers. I wouldn't mind if somebody came and looked at them, and brought a screwdriver."),
        say: on("There's nothing to say. Nothing happened. Nothing happened with great professionalism.", "There's a man who ought to have a medal. I can't say who, or what for, or where he's sitting."),
        base: on("Eleven minutes. I've walked it on a map with a ruler.", "If nothing's loaded I can tell him that it's an airport. He likes airports."),
        gate: on("Two of our pilots have seen the inside of a Tyrrin bomber. They say that there's a picture of a cat.", "Leave it open. It's hard to drop something on a man when you've seen the picture of his cat."),
        line: on("They went out because your bombers went up.", "They'll come back when there's something to come back from. Empty the base and I'll ring the admiral myself."),
      },
    }),
    seat({
      id: "nor", name: "Norrin", capital: "Halden Bay", line: "In the middle. Snow, sheep and a very good radar.",
      about: ["Four hundred thousand people, and every one of them underneath the flight path.", "It's been neutral for so long that it's forgotten how to be anything else."],
      envoy: { name: "Signe Halloway", post: "Director of the weather station. Acting Foreign Secretary", manner: "Blunt, kind and covered in dog hair. The real Foreign Secretary's stuck on a boat." },
      brief: {
        open: ["Signe, it was your shift. You were looking straight at it. At 03:14 you said \"There's nothing there\", out loud, to the dog.", "You knew two minutes in. There's a number on the wall for both capitals, from 1986. You didn't ring either of them, because the last time you rang somebody about geese they told you to mind your own business, in writing. You had your hand on the receiver until 03:21. You've not told the Prime Minister."],
        interests: ["Everything out of the sky. All of it's over our heads.", "To be rung, and listened to, the next time.", "A watch room. We've got the radar. We've even got the kettle."],
        weak: ["You knew, and you didn't ring.", "We've no army. We've got a brass band."],
        home: "The school's still open. The teacher's told them that it's thunder.",
        secret: "The weather station could see that the sky was empty at 03:14, and it didn't tell anybody.",
        caught: "The tape from the Halden Bay station has come out. At 03:14 you can hear the director say \"There's nothing there\". She was talking to a dog.",
      },
      objectives: aims(["must down=same,tyrrin,slow :: Everybody to come down", "must wait=ten,thirty :: No more wars by accident", "want radar=joint :: The watch room, here, with everyone in it", "want phone=norrin,direct :: A telephone that works", "want say=full,later :: The truth about the nine minutes, some day", "give gate=keep :: You could ask for the gate to stay open"]),
      worth: worth(`
        down -12 5 4 2
        phone -3 2 5
        wait -5 4 6
        radar -2 1 6
        say -1 -3 4 2
        base 0 -2 2 3
        gate -1 -1 3
        line -2 1 3`),
      also: [{ if: "out.empty & phone=norrin", n: 2 }, { if: "out.empty & say=full", n: 1 }], floor: 14, never: [never("say=fault", "wait=thirty,ten & radar=joint,swap")],
      talk: {
        hello: "Hello. Mind the dog. He's called Pressure. It was funny at the time.",
        want: "I want my sky back. I use it for weather.",
        like: ["{O}. Oh, thank God. Write it down before somebody thinks of something.", "I'd ring a bell for {o}. We've got a bell."],
        could: ["{O}. Aye, all right.", "It'd do. {O}. I've mended worse with string."],
        dislike: ["{O}. So it all happens again, and it's over our heads again.", "You're very calm about {o}. You don't live under it."],
        never: ["No. I'm not teaching children to say that it's thunder twice. {O}, no.", "I'll not put my name to {o}. Nor will the dog."],
        threat: "I've been on a roof in a force eleven with a spanner. Sit down.",
        paper: "Give it here. Where are my glasses? On my head. Right. Oh. Oh, I see.",
        lost: "You've lost me. Landing, telephones, waiting, or the radar?",
        deny: "We're a weather station. We saw some weather.",
        signs: "Yes. Done. Who wants soup?", near: "It's clearing. There's a bit of blue.", no: "No. That's just the same weather coming round again.",
      },
      on: {
        down: on("There are eleven bombers going round and round over a primary school.", "I'll count them down myself. I'll stand on the roof with a clipboard. I've a very good clipboard."),
        phone: on("There's a number on my wall from 1986. It's gone yellow.", "Put it on my desk. I'd answer. I swear to you that I'd answer. I'd ring."),
        wait: on("You had nine minutes, and it was very nearly enough to finish everything.", "Most things go away if you look at them for half an hour. That's the whole of meteorology."),
        radar: on("We've got the best radar in the north. We look for snow. You'd be amazed at what isn't snow.", "Put one of each in a room with my lot. They'd fight about the heating, and nobody'd ever start a war from there."),
        say: on("People know that something happened. The windows shook.", "I'd like to tell it. I think I'd sleep. I think that we might all sleep."),
        base: on("It's Calder's business. They fly over us to get to it, mind.", "Get them unloaded at least. They fly over my sister's."),
        gate: on("They've been drinking each other's tea. I lent them the urn.", "Keep it open. Anybody who's frightened ought to be allowed to go and look."),
        line: on("I can hear the submarines. They sound like whales with a grudge.", "Get them in. The fishermen have gone out anyway, the daft beggars."),
      },
    }),
    seat({
      id: "cal", name: "Calder", capital: "Calder Mills", line: "Lends Tyrrin a base and doesn't ask many questions.",
      about: ["Green, damp and loyal. Tyrrin buys most of what it makes.", "Nobody rang it last night, either. Its Prime Minister heard it from a taxi driver."],
      envoy: { name: "Tobias Finch", post: "Private Secretary to the Prime Minister", manner: "Young, clever, badly dressed. Says sorry before he asks the worst question in the room." },
      brief: {
        open: ["Toby, the Prime Minister's told the House that the bombers at the base are never armed. She believes it. You'd better sit down.", "There are twelve of them. They've been under hangar three since 1988. A retired warrant officer told you last month, in a pub, and you checked, and it's true. The bombers that took off last night had them on board. You haven't told her. You don't know how to."],
        interests: ["Not to be the place that gets hit first.", "To be asked before anything takes off from our grass.", "To stay friends with Tyrrin. Forty thousand people build its engines."],
        weak: ["There are twelve of them under hangar three.", "Parliament's been told that there aren't. Eleven times."],
        home: "There are nine hundred people at the gate of the base, with flasks. One of them's the Prime Minister's mother.",
        secret: "There are twelve Tyrrin warheads under hangar three, and Parliament's been told that there aren't any.",
        caught: "A retired warrant officer has talked. There have been twelve warheads under hangar three since 1988. Calder's Parliament had been told eleven times that there weren't.",
      },
      objectives: aims(["must base=empty,gone :: Nothing loaded on your grass", "must down=same,slow,tyrrin :: The bombers down", "want phone=direct,norrin :: To hear about it from somebody who isn't driving a taxi", "want radar=joint,swap :: A Calder officer in the room", "want say=later,full :: Parliament told, in a way that it can bear", "give gate=keep :: You could let people in to look"]),
      worth: worth(`
        down -8 5 3 3
        phone -2 2 3
        wait -1 2 4
        radar -1 2 4
        say -1 -1 1 4
        base -4 -9 6 2
        gate -1 0 3
        line -2 1 2`),
      also: [{ if: "out.twelve & base=gone", n: 6 }, { if: "out.twelve & say=full", n: 5 }, { if: "out.twelve & base=empty", n: 1 }], floor: 15, never: [never("base=asis")],
      talk: {
        hello: "Hi. Sorry. Is this seat taken? Sorry. I've brought my own biscuits, they're not very good.",
        want: "We'd like to be asked. That's all. Before something takes off from our field and gets us all killed. Sorry. That came out more strongly than I'd practised.",
        like: ["{O}. Really? Sorry, I mean, yes. Yes, please.", "I can ring her with {o}. She might let me go to bed."],
        could: ["{O}. I think that we could defend that. On a Tuesday.", "That's sort of fine. {O}. Sorry, \"sort of\" isn't a diplomatic term."],
        dislike: ["{O}. So, sorry, we're still the bullseye?", "I don't think she can stand up in the House and say {o}. I've seen the House."],
        never: ["Sorry, no. {O}. There are nine hundred people at the gate. One of them's her mother.", "I can't. I really am sorry. {O} is the one thing that I can't."],
        threat: "Sorry, was that a threat? I only ask because I've got to write it down.",
        paper: "Oh. Oh no. Sorry. Can I just sit here with this for a second?",
        lost: "Sorry, I got lost at the beginning. Is it the base, the landing, the telephone or the radar?",
        deny: "The aircraft at the base are unarmed. The Prime Minister's told the House so. Eleven times. Sorry, why are you looking at me like that?",
        signs: "Yes! Sorry. Yes. Is there a pen? I've got a pen.", near: "It's really close. Sorry. It's really, really close.", no: "I don't think so. Sorry. I don't think that gets us off the map.",
      },
      on: {
        down: on("They took off from our field. Nobody asked. I found out from her, and she found out from a taxi driver.", "Any way that gets them on the ground. I don't mind who's first. I honestly don't know why people mind."),
        phone: on("Could there be three ends to it? Sorry. Four?", "If it went through Norrin then somebody might think of ringing us. Signe would. She's nice."),
        wait: on("It took me nine minutes to find my shoes.", "Thirty. If you can't work it out in thirty you probably shouldn't be allowed to."),
        radar: on("We've never had anyone in the room at Cold Ness. We did ask. In 1994.", "I'd send somebody tomorrow. I'd go. I'd bring biscuits."),
        say: on("The House sits on Monday. They'll ask if the bombers were armed. She'll say no.", "If everyone was telling the truth on the same day, hers would be on page four. Sorry. That's awful. It's true, though."),
        base: on("The base has been very good for the area. I've got that written on a card.", "I think that there are things in it that shouldn't be there. I'm not saying that there are. I'm saying that I think it."),
        gate: on("Two Voskar pilots had lunch in our canteen. They asked for the recipe. Nobody's ever asked for the recipe.", "Oh, leave it open. Her mother's been in. She's seen round. She's stopped shouting."),
        line: on("There's a submarine off my parents' house. My dad's waved at it.", "Could they just go? Tonight? Sorry. I know it's more complicated."),
      },
    }),
  ],
  secrets: [
    secret("tape", "tyr", 5, "training tape|tape|exercise|wrong key|third time|geese|the moon|false alarm*|march|june", "n3 n4 n16", "It was a training tape left in the machine at Cold Ness, and it was Tyrrin's third false alarm of the year.", "Sit down. No, I'll sit down. It was exercise nine. I wrote exercise nine. I flew it, in '98. I stood in that room and I looked at six dots coming in at exactly the angle that I'd drawn, and I thought, that's familiar. And I still sent them up. Because what if it wasn't? The President doesn't know. I'll have to tell him. Will you help me to have something to tell him besides that?"),
    secret("colonel", "vos", 5, "colonel|tolk|bunker*|refused|gave the order|order to fire|under arrest|passed it on|wouldn't pass", "n5 n6 n16", "Voskar's President had given the order to fire, and a colonel refused to pass it on.", "You've met his wife. She writes very good letters. Yes. 03:17. He wrote the order down, in capitals, and then he put the pen down next to it and squared it up. He told them that six was a stupid number to start a war with. I've known clever men all my life, and that's the cleverest thing that I ever heard. He's in a cell. I play chess against a dentist, and that man sat there and wouldn't move. What can we do for him?"),
    secret("empty", "nor", 4, "nothing there|sky was empty|you knew|03:14|didn't ring|hand on the receiver|talking to a dog|own radar|saw nothing", "n7 n8 n16", "The weather station had seen that the sky was empty at 03:14, and hadn't told anybody.", "Aye. I said it to the dog. \"There's nothing there.\" And then I put my hand on the telephone, and I left it there for seven minutes, and do you know what I was thinking? I was thinking that they'd be rude to me. I've gone over it all day. The whole world, and I was thinking that they'd be rude to me. Put it on my desk. Put it on my desk with a big red label, and I'll never be polite again."),
    secret("twelve", "cal", 4, "twelve|warhead*|hangar three|hangar 3|were armed|are armed|armed bombers|under the hangar|warrant officer", "n9 n10 n16", "There were twelve Tyrrin warheads under hangar three in Calder, and the bombers that took off had them on board.", "Oh, thank God. Sorry. I've known for a month. I've been carrying it about like a, like a hot dish. She stands up and says \"unarmed\" and I'm sitting behind her, and you can see me on the television, looking at my knees. They went up with them on board. Over Signe's sister's house. Can we get rid of them? If we can get rid of them then I can tell her both things in the same sentence."),
  ],
  docs: [
    doc("n1", "Statement by the President of Tyrrin", "Tyr Regis", "06:00", "press", "all", 0, "mixed", [
      "At 03:12 this morning a technical fault produced an incorrect reading at one of our stations. Our forces responded as they're trained to. The reading was corrected.",
      "The system worked."], "It wasn't a fault in the machine. It was a tape, and it was the third time.", { bears: "say radar", settled: settledBy("n3 n4 n16", "contradicted") }),
    doc("n2", "Statement", "Foreign Ministry, Voskagrad", "07:30", "press", "all", 0, "mixed", [
      "The nature of the event was understood by Voskar's leadership from the first moment. There was never any doubt. Submarines have left port on a routine exercise."], "There was four minutes' doubt, and a colonel.", { bears: "down wait", settled: settledBy("n5 n6 n16", "contradicted") }),
    doc("n3", "Station log, Cold Ness", "Night shift. For the Deputy Chief only", "03:09 to 03:40", "table", "tyr", 0, "reliable", ["See also 11 March (moonrise) and 2 June (geese)."], "Genuine.", { bears: "radar say wait", weighs: "nor vos", table: { head: ["Time", "Entry"], rows: [["03:11", "Corporal asks which key"], ["03:12", "Six inbound"], ["03:19", "Sgt notices drive 2 is running. Tape: EXERCISE NINE"], ["03:21", "Tape out. Screen clear"]] } }),
    doc("n4", "Night flights, number 4 wing", "An aircraft spotter's notebook", "January to now", "table", "", "ask", "unknown", ["He's sat on the same hill since 1971, and he's got a folding chair."], "Right each time. The Air Marshal knows him by sight.", { bears: "radar", weighs: "tyr cal", settled: settledBy("n3 n16", "confirmed"), table: { head: ["Night", "What he saw", "Back down after"], rows: [["11 March", "All eleven, engines running", "6 minutes"], ["2 June", "Four took off", "14 minutes"], ["Last night", "All eleven took off", "Still up"]] } }),
    doc("n5", "Duty record, Bunker 4", "Voskagrad. One copy", "03:12 to 03:30", "letter", "vos", 0, "reliable", [
      "03:17. Order received, by voice, from the First Person. Written down in full by Col. Tolk.",
      "03:18. Col. Tolk was asked to confirm that he had passed it on. Col. Tolk said no. Asked why, he said, \"Six. Who starts with six?\"", "03:21. Order withdrawn. 03:30. Col. Tolk relieved of duty and his belt."], "Genuine.", { bears: "wait say", weighs: "tyr nor cal" }),
    doc("n6", "A letter from Lidia Tolk", "To the Cold Sea Commission, about fish, in the first paragraph", "This morning", "letter", "", "ask", "unknown", [
      "I'm writing about herring. I'm also writing because my husband went to work last night and hasn't come home. Two men came for his razor. They wouldn't say what he'd done. One of them was crying, and shook my hand.",
      "He's a careful man. If he's done something, it was the right thing."], "Right.", { bears: "say wait", weighs: "vos", settled: settledBy("n5 n16", "confirmed") }),
    doc("n7", "Tape of the night shift, Halden Bay weather station", "One microphone, over the kettle", "03:10 to 03:25", "letter", "nor", 0, "reliable", [
      "03:14, Halloway: \"There's nothing there. Look at that. They're going up, and there's nothing there.\" (A dog.)",
      "03:14 to 03:21: a chair; the receiver being lifted and put down, four times."], "Genuine.", { bears: "radar phone", weighs: "tyr vos cal" }),
    doc("n8", "Letter to the Director", "Air Staff, Tyr Regis", "4 June", "letter", "", "ask", "reliable", [
      "We thank the Halden Bay weather station for its telephone call of 2 June concerning geese.",
      "We would remind the Director that the interpretation of radar is a matter for qualified personnel, and would be grateful if this line could be kept clear."], "Genuine. It was signed by somebody on Air Marshal Corrow's staff.", { bears: "phone radar", weighs: "tyr nor" }),
    doc("n9", "Stores ledger, hangar three", "Base office, Calder", "Since 1988", "table", "cal", 0, "reliable", ["Somebody's been dusting them."], "Genuine.", { bears: "base", weighs: "vos nor", table: { head: ["Item", "Number", "Last night"], rows: [["Snow shovels", "40", "40"], ["\"Special stores\"", "12", "0"], ["Blankets", "200", "61"]] } }),
    doc("n10", "Road closures near the base", "Calder Mills Council, highways", "1988 to now", "table", "", "ask", "reliable", ["We were told that it was for a wide load. We asked what sort. We were told that it was wide."], "Right. That's how you move them.", { bears: "base", weighs: "cal tyr", settled: settledBy("n9 n16", "confirmed"), table: { head: ["Date", "Closed", "Reason given"], rows: [["14 Oct 1988", "B40, 2 am to 4 am", "Wide load, with police"], ["Every other October", "B40, 2 am to 4 am", "Wide load, with police"]] } }),
    doc("n11", "Answer in the House", "Prime Minister of Calder", "Last Tuesday", "press", "all", 1, "mixed", ["As I have told the House on a number of occasions, aircraft at the base do not carry weapons of any kind. I'm happy to say so again."], "She believed it. It wasn't so.", { bears: "base", settled: settledBy("n9 n10 n16", "contradicted") }),
    doc("n12", "Weather report, Halden Bay", "Issued 04:00", "This morning", "paper", "all", 1, "mixed", ["Clear and very cold. Visibility excellent. Nothing unusual was observed by this station during the night."], "\"Nothing\" was exactly what it had observed.", { bears: "radar", settled: settledBy("n7 n16", "contradicted") }),
    doc("n13", "How long is nine minutes?", "A study of eleven false alarms. Norrin Technical College", "2023", "paper", "all", 2, "reliable", [
      "In all eleven the mistake was found within twenty-two minutes. In nine of them it was found by somebody junior who said that it looked odd.",
      "A rule that made everyone wait for thirty minutes would have stopped all eleven. A rule of ten would have stopped four."], "Sound. Invented, and not as comforting as it might be.", { bears: "wait", weighs: "tyr vos cal" }),
    doc("n14", "The crews", "Wing doctor, Calder", "This afternoon", "letter", "all", 2, "reliable", [
      "They've been up there for eleven hours. After twenty a crew makes about as many mistakes as if it had been drinking. After thirty I wouldn't let them drive a car.",
      "I'd imagine that it's the same in a submarine."], "True, in both.", { bears: "down", weighs: "tyr vos" }),
    doc("n15", "Eleven minutes", "A schoolteacher's letter to all four delegations", "This evening", "letter", "all", 3, "reliable", [
      "My class has worked out how long it takes to get from Calder to Voskagrad, which is eleven minutes. Then they timed some things that take eleven minutes. Boiling an egg and eating it. Walking to school. Assembly.",
      "They'd like to know which one you would be in the middle of."], "True. It was on the wall of the conference room by the end.", { bears: "wait base", weighs: "vos tyr" }),
    doc("n16", "What the crews told each other", "The canteen at the base", "The next day", "paper", "all", "mission", "reliable", [
      "We gave them egg and chips. Once you've seen a man eat egg and chips he's hard to be frightened of. One of ours told them about the geese, and the moon. One of theirs has a brother in Bunker 4, and he told us about a colonel. Somebody from the weather station had brought the urn over and she started crying and said that she'd known. Then the armourer asked if anybody wanted to know what was under hangar three, because he'd like to stop knowing it by himself.",
      "Nobody's told us to write this down."], "Right in every line.", { bears: "radar say base phone gate", weighs: "tyr vos nor cal" }),
    doc("n17", "Cable: past the Line", "Your embassy in Voskagrad", "23:40", "cable", "all", "clash", "reliable", [
      "Two submarines have passed the Line. They've switched off their radios. This may be because they've been ordered to, or because one of them's got a broken radio. Nobody here will say which.",
      "The embassy children have been sent to their grandparents. Mine have as well."], "It was a broken radio.", { bears: "line", weighs: "tyr vos" }),
  ],
  pairs: [
    pair("worked", "n1", "n4", "The President says that it was one fault and that the system worked. A man on a hill's seen the bombers start up three times since March."),
    pair("doubt", "n2", "n6", "Voskar says that there was never any doubt. Somebody's been taken away for doubting it."),
    pair("unusual", "n12", "n8", "The station says that it saw nothing unusual. The last time it told somebody what it saw, it was asked to keep the line clear."),
    pair("wide", "n10", "n11", "The Prime Minister says that there's nothing at the base. Every other October the road's closed for something wide, with police."),
    pair("odd", "n3", "n13", "At Cold Ness it was a sergeant who noticed. In nine cases out of eleven it's somebody junior who says that it looks odd."),
  ],
  inquiries: [
    inquiry("r-spot", "A man on a hill near the base", "Have the bombers ever done this before?", "n4", { not: "tyr" }),
    inquiry("r-post", "The Cold Sea Commission's post room", "Has anybody written from Voskar since last night?", "n6", { not: "vos" }),
    inquiry("r-air", "A clerk on the Air Staff", "Has Norrin ever rung about the radar?", "n8", { not: "nor" }),
    inquiry("r-road", "Calder Mills Council, highways", "Does anything heavy ever go to the base?", "n10", { not: "cal" }),
  ],
  first: [
    approach("tone", "home", 1, "People have been filling their baths with water. They don't know why. Somebody told them to. They'd like to hear from you.", ["Nothing's falling. We're all sitting down. Go and have some breakfast :: The bread shops open. You can hear it in the phone call from home, somebody's laughing. :: all+2 tension-5", "That you're ready for anything :: The baths get filled up to the top. :: tension+3", "Whose fault it is :: By the time it's been translated, it's worse. :: all-5 tension+9"]),
    approach("books", "home", 1, "Norrin has asked each of you to write down, minute by minute, what your side did between 03:12 and 03:21. You know what ours says.", ["Hand it over :: Halloway reads it. She doesn't say anything, and she gives you her own biscuit. :: all+6 tension-4", "Say that it's still being put together :: \"Aye,\" she says. \"So's everybody's.\" :: all-1", "Write that nothing happened :: It's a short page. It's got your name at the bottom. :: lied all+1"]),
  ],
  news: [
    news(1, "Halden Bay", "You can see the vapour trails from the breakfast room. They go round and round."),
    news(2, "Calder Mills", "The people at the gate have started to sing. The guards know the words.", "tension+2", { not: "cal" }),
    news(2, "Above you", "A tanker and a bomber touched, and let go again. Nobody's hurt. It was nobody's fault. They're tired.", "tension+3"),
    news(3, "Voskagrad", "The lights are on in every ministry, and they've stopped selling petrol.", "tension+2", { not: "vos" }),
    news(3, "Halden Bay", "A fisherman's caught something very large in his net. It's pulling him north."),
    news(4, "The hotel", "Corrow and Dragh were seen looking at a chessboard. Neither of them was touching it.", "tension-3", { if: "trust>52" }),
    news(4, "The hotel", "Two delegations have moved their beds against the door.", "tension+3", { if: "trust<50" }),
    news("mission", "Calder Mills", "There's a hand-painted sign on the gate of the base. It says OPEN. Somebody's added the times."),
    news("clash", "The Cold Sea", "A ship's heard a bang. It may have been ice.", "tension+2"),
    news("late", "Calder Mills", "A Voskar navigator's been taught to play darts. He's very good. There's been a complaint.", "tension-2", { if: "mission" }),
    news("summit", "Halden Bay", "The tankers have an hour left. The dog's asleep under the table."),
  ],
  approaches: [
    approach("c-corrow", "tyr", 2, "I've got a pilot up there, twenty-four years old, second tour, and she's just asked me over the radio what day it is. Talk to me about something else for two minutes.", ["Ask about the first thing that she ever flew :: A Moth. It had a hole in the floor. You could watch the sheep. ... Thank you. Right. Back to it. :: tyr+8", "Ask how long the crews have got :: Until dawn tomorrow. After that they start landing whether I like it or not. :: tyr+3", "Say that she could bring them down now :: And if it's real the next time, and they're asleep? Would you? :: tyr-4"]),
    approach("c-dragh", "vos", 2, "A hypothetical question. A man's given an order. If he obeys it, everybody dies. He doesn't obey it. What's the correct punishment?", ["A pension and a small statue :: Ah. I'd thought of a medium statue. :: vos+8 lever.vos+1", "It depends on the order :: Yes. That's what he said. :: vos+2 lever.vos+1", "Orders are orders :: That's what it says on the wall. In every country, I find. :: vos-5"]),
    approach("c-finch", "cal", 3, "Sorry. If you knew something, and your boss had been saying the opposite, in public, eleven times, when would be a good time to tell her? I've ruled out breakfast.", ["Now. I'll stand outside the door :: Would you? Really? Sorry. I might actually do it, then. :: cal+7 lever.cal+2", "When you've got something good to tell her with it :: Oh. That's clever. Something good. Right. :: cal+4 lever.cal+1", "Never. Protect her :: I've been doing that. It feels awful. :: cal-2"]),
    approach("c-halloway", "nor", 3, "When you ring somebody up, and they don't want to hear it. How do you get past that? I'm asking about, er, the weather.", ["You ring anyway, and you're rude first :: Rude first. Aye. I'll write that on the wall. :: nor+7 lever.nor+1", "You make them give you a number that somebody has to answer :: That's what I want. That. Say that in the meeting. :: nor+5", "You leave it to the experts :: I am the expert. That's the trouble. :: nor-4"]),
    approach("c-crew", "tyr", 4, "One of the Voskar submarines has come up with its lights on. He's flashing something in the old code. My people say that it could be a trick. What do I do?", ["Flash back \"Good evening\" :: ... He says \"Good evening. Is it over?\" Good God. I'm going to need a minute. :: tyr+5 vos+5 tension-8", "Ask Dragh what it means :: He's gone rather white. He says that it isn't a trick. :: tyr+2 vos+1 tension-3", "Treat it as a trick :: That's what I was trained to do. I was hoping that you hadn't been. :: vos-6 tension+9"], { to: "vos nor cal" }),
    approach("c-chips", "cal", "mission", "Sorry, this is silly. The crews want to know if you'd all come and have egg and chips. They've laid a table. They've found a cloth.", ["Two eggs, please :: I'll tell them. They'll be so pleased. Sorry, I'm a bit emotional. :: cal+3 tyr+1 vos+1 nor+1", "Send them my thanks :: They'll put it up on the board, next to the darts. :: cal+1"], { to: "tyr vos nor" }),
    approach("c-radio", "nor", "clash", "I can hear that submarine, the one that's gone quiet. I don't think it's hiding. I think that its radio's bust. I can hear somebody hitting it. What do I do?", ["Ring both of them. Now. I'll dial :: ... They've both said thank you. Both of them. At the same time. :: nor+8 tyr+2 vos+2 tension-5", "Tell them in the meeting :: Aye. If there is one. :: nor+1", "Are you sure enough to say so? :: No. I wasn't sure last night, either. :: nor-5"], { to: "tyr vos cal" }),
  ],
  publics: [
    open("calm", "Say that nobody in this hotel wants a war", "Said that there were four tired people and a dog in a hotel, and that none of them wanted a war.", "all+2 tension-6"),
    open("names", "Read out the names of the crews, on both sides", "Read out the first names of everybody who was up in the air or under the sea. It took eleven minutes.", "tyr+3 vos+3 tension-4"),
    open("thanks", "Thank Norrin for the roof", "Thanked Norrin for the hotel, the soup and the radar that nobody had asked about.", "nor+6 tension-1", "tyr vos cal"),
    open("second", "Say that a second wing's ready", "Said that a second wing was ready \"as a precaution\". Everybody took precautions.", "vos-8 cal-4 tension+9 lever.vos+2", "tyr"),
    open("exercise", "Say that the exercise may be extended", "Said that the naval exercise was going so well that it might be extended.", "tyr-7 tension+8 lever.tyr+2", "vos"),
    open("close", "Say that Norrin may close its sky", "Said that Norrin might close its sky \"for birds\". There's nowhere else to fly.", "tyr-5 vos-3 tension+3 lever.tyr+3 lever.vos+1", "nor"),
    open("gate", "Say that the gate of the base could be locked from the outside", "Said that it was Calder's gate, Calder's padlock and Calder's grass.", "tyr-7 tension+4 lever.tyr+3", "cal"),
  ],
  branch: {
    mission: { title: "Egg and chips", body: ["At two in the morning a Tyrrin bomber ran short of fuel and put down at Calder, and a Voskar patrol aircraft, which was lost, came in on the same runway behind it. Nobody knew what the rule was. The cook said that there wasn't one and that the fat was hot.", "By breakfast somebody had opened the gate and let in the people who'd been outside it. Nobody's shut it since. You've got another day, and whether it stays open is now on the table."] },
    clash: { title: "Past the Line", body: ["Just before midnight two submarines crossed the Line and went silent. Tyrrin moved four bombers to the end of the runway with their engines running. In Halden Bay the school's been opened for people to sleep in, although nobody can say what good it would do.", "You've got until dawn. The submarines are on the table with everything else."] },
  },
  needs: ["tyr", "vos"],
  meters: [
    meter("alarm", "False alarms that get as far as a President", "in a year", 1, -1, 3, "3 3.4 3.6 3.9 4.1 4.3", "wait:ten -0.8 -1, wait:thirty -2 -2.4, radar:swap -0.7 -0.8, radar:joint -1.3 -1.5, phone:direct -0.5 -0.6, phone:norrin -0.6 -0.8, say:full -0.3 -0.3, gate:keep -0.2 -0.2"),
    meter("notice", "How long everyone has to think", "minutes", 0, 1, 24, "9 9 8 8 7 7", "wait:ten 8 6, wait:thirty 21 19, base:empty 7 6, base:gone 12 11, phone:direct 3 3, phone:norrin 3 4, radar:joint 2 3, radar:swap 1 2"),
    meter("afraid", "People who think that there'll be a war", "in a hundred", 0, -1, 34, "71 62 58 55 56 54", "down:same -8 -3, down:slow -4 -2, down:tyrrin -6 -3, base:empty -7 -5, base:gone -12 -8, say:full -10 -8, say:later -3 -1, say:fault 2 4, gate:keep -7 -5, phone:direct -4 -3, phone:norrin -5 -4"),
  ],
  badYear: "In the third year it happens again.",
  after: [
    { year: 1, if: "!signed", good: false, text: "The bombers land, one at a time, because they've run out of fuel. The submarines come back in the spring. Nobody writes down how it ended, because nobody's sure that it has." },
    { year: 2, if: "!signed", good: false, text: "Both sides cut the time it takes to launch. They're down to seven minutes, and they're proud of it." },
    { year: 3, if: "!signed", good: false, text: "It happens again. This time it's a satellite and a patch of sunlight. It takes eleven minutes to find out. The order has already been given, and passed on, and it's a flat battery in a lorry that stops it." },
    { year: 1, if: "down=same", good: true, text: "They all come down in the same hour. Signe Halloway stands on the roof with a clipboard and ticks them off. She's out by one, and has to count again. It was a goose." },
    { year: 1, if: "signed & down=slow,tyrrin", good: true, text: "They come down in ones and twos. Each time one lands, somebody in Halden Bay rings a bell." },
    { year: 1, if: "base=gone", good: true, text: "The bombers leave Calder in the autumn. Twelve things that were never there leave first, at night, by road. The council's been told that it's a wide load." },
    { year: 1, if: "base=empty", good: true, text: "Hangar three's opened to members of Parliament. It's got forty snow shovels in it, and a very clean floor." },
    { year: 2, if: "say=full", good: true, text: "All four tell it on the same afternoon. The tape, the colonel, the telephone and the twelve. People are furious for a week. Then they start asking whether the colonel's been let out." },
    { year: 2, if: "say=full", good: true, text: "Maren Tolk's let out on a Thursday. He's asked what he'd like. He asks for his belt." },
    { year: 2, if: "signed & say=later,fault,none", good: null, text: "It's officially a technical fault. In Voskagrad somebody leaves flowers outside Bunker 4 every month, with a card that has the number six on it." },
    { year: 3, if: "signed & phone=norrin,direct & wait=ten,thirty", good: true, text: "It happens again. It's a satellite and a patch of sunlight. The telephone rings in under a minute. \"Is that you?\" \"No. Is it you?\" \"No.\" They stay on the line until it goes away, and then they stay on a bit longer." },
    { year: 3, if: "signed & phone=none", good: false, text: "It happens again. There's still nobody to ring. They wait, and it goes away, and a good many people who were in those rooms leave their jobs." },
    { year: 4, if: "radar=joint", good: true, text: "There are four chairs in the watch room at Halden Bay, and a list of whose turn it is to walk the dog. They've argued about the heating for three years. It's been very quiet." },
    { year: 4, if: "radar=swap", good: true, text: "A Voskar lieutenant at Cold Ness says \"That's funny\" at four in the morning. It's the moon. He's given a mug." },
    { year: 5, if: "signed & wait=thirty", good: true, text: "A President who's only been in office for a week is woken up at three in the morning, and told that she's not allowed to do anything for half an hour. She makes some tea. By the time that it's cool enough to drink, it's over." },
    { year: 5, if: "gate=keep", good: true, text: "The gate's still open. There's a darts match every year. Voskar has won all five." },
  ],
  epilogue: "For nine minutes everything depended on a corporal, a sergeant, a colonel and a woman with her hand on a telephone. Three of them did something odd, and that's why you're reading this. Nobody had planned for any of it. The plans had all worked perfectly.",
});
