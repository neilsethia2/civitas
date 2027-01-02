/** What happens when people find out that you've been asking. Every case has its own, and none of it is shown until it happens. */
import { split } from "../constitution/write";
import type { Crack, Pressure, Reply, Turn } from "./types";

/** "days 1, heat -2, shuts lund ness" */
export const reply = (id: string, label: string, does: string, after: string): Reply => {
  const r: Reply = { id, label, after };
  for (const bit of does.split(",").map((x) => x.trim()).filter(Boolean)) {
    const [k, ...v] = bit.split(/\s+/);
    if (k === "days" || k === "heat") r[k] = Number(v[0]); else if (k === "shuts") r.shuts = v; else throw new Error(`Bad reply: ${does}`);
  }
  return r;
};
export const turn = (id: string, at: number, who: string, title: string, body: string, ...replies: Reply[]): Turn => ({ id, at, who, title, body, replies });
export const crack = (id: string, to: string, ids: string, says: string): Crack => ({ id, to, with: split(ids), says });

export const PRESSURE: Record<string, Pressure> = {
  bridge: {
    loud: { registry: 0, council: 1, corran: 2, lund: 1, ness: 1, maas: 2 },
    turns: [
      turn("t1", 2, "solicitor", "A letter, by hand", "It's from a firm in Harbour Street, on paper you could tile a roof with. Their client is Corran Marine. Their client has noted your interest. Their client would like to know which newspaper, or which department, will be paying the damages.",
        reply("answer", "Write back and say exactly what you're looking into", "days 1, heat -2", "It takes you most of a day to get it down to six lines. They don't reply, and that tells you that it was a good letter."),
        reply("bin", "Put it with the others", "heat 2", "You have a drawer for these. By five o'clock they've rung your boss."),
        reply("ring", "Ring Mr Maas and ask if he knows that they sent it", "shuts maas", "He didn't. It was his nephew's idea. He's very embarrassed, and he says that he's been told not to talk to you again, so this is goodbye.")),
      turn("t2", 5, "fixer", "The man at the next table", "You're having your egg and chips. He sits down opposite and doesn't order. He says that Petra Lund's a nice woman, and she's got a pension coming in June, and it'd be a shame. Then he salts your chips.",
        reply("warn", "Ring Petra and tell her", "shuts lund, heat -1", "She thanks you. She asks you not to ring again. You can hear her shutting the kitchen door."),
        reply("say", "Say her name back to him, loudly, in front of everybody", "heat 2", "The whole café turns round. He leaves. It was worth it, and you'll pay for it."),
        reply("quiet", "Finish your lunch and go home", "days 1", "You sit in for a day with the curtains drawn and feel silly. Nothing happens to Petra.")),
      turn("t3", 8, "boss", "Your boss shuts the door", "\"The chief executive plays tennis with the chairman. The chairman's rung me. I'm not telling you to stop. I'm asking you how long.\"",
        reply("two", "\"Two more days.\"", "heat -3, days 1", "You've bought some quiet, and it's cost you a day of explaining."),
        reply("long", "\"As long as it takes.\"", "heat 1", "There's a long look. \"Then don't get anything wrong.\"")),
    ],
    cracks: [
      crack("k1", "council", "d5.1 d6.2 d13.1 d12.2", "Our statement was written from what Mr Reik told us. He's been asked again. He now says that a supplier to one of the firms was having trouble with a price. He hasn't said which firm, and he hadn't mentioned it before you rang."),
      crack("k2", "corran", "d5.2", "Well, yes, he rang me. I'm the chair, he always rings me. He said that somebody had asked. I didn't ask who. I can see now that I might have."),
    ],
  },
  dinner: {
    loud: { strand: 1, ministry: 0, dahl: 2, vesk: 2, aide: 2 },
    turns: [
      turn("t1", 2, "crowd", "Ninety thousand people", "The page has posted your name. \"Ask this one who's paying them.\" Your phone's been going since six. One of the messages is from your aunt, and she's on their side.",
        reply("off", "Turn it off and work", "heat -1, days 1", "You lose a day of calls that you'd have liked to take. By the evening they've found somebody else."),
        reply("reply", "Post a reply", "heat 2", "You were polite and accurate. It's been shared four thousand times with a clown on it."),
        reply("dahl", "Ring Marit Dahl and ask her to take it down", "shuts dahl", "She does, straight away, and she says that's the last favour that you'll get.")),
      turn("t2", 5, "dinner.vesk", "A car outside", "It's Anton Vesk. He's got a bottle of something in a box with a ribbon. \"For your trouble. I hear you're the only one who's bothered to check.\"",
        reply("back", "Give it back", "heat -1", "He isn't offended. \"Worth a try,\" he says, and he opens it himself on the step."),
        reply("take", "Take it in, and write it down in the book", "heat 1", "It goes in the register with the date. Somebody reads the register."),
        reply("ask", "Ask him what he wants", "shuts vesk", "\"What does anyone want? I want to build some flats.\" The window goes up. He won't pick up after that.")),
      turn("t3", 7, "solicitor", "From the minister's lawyers", "They say that she has never met Mr Vesk, and that anyone who says otherwise will be sued. They say it three times, in three different ways.",
        reply("hold", "Ask them to put that in writing, signed by her", "heat -2, days 1", "There's a pause of a whole day. Nobody signs anything."),
        reply("go", "Say nothing and carry on", "heat 1", "Silence makes them nervous. It makes you a bit nervous too.")),
    ],
    cracks: [
      crack("k1", "aide", "d4.1 d8.1", "Oh God. Line nine. I typed that list. I never showed it to her. When the question came in from Parliament somebody asked me if he'd been in the diary under his own name, and he hadn't, so I said no."),
      crack("k2", "dahl", "d7.1 d7.2 d5.1 d6.1", "That's the whole of it? There's another table. Oh, no. Oh, we've put it on the leaflets. Look, I'll take it down. I still don't want the flats."),
    ],
  },
  ballots: {
    loud: { office: 1, sand: 2, pia: 2, quill: 2, school: 0 },
    turns: [
      turn("t1", 2, "crowd", "On the steps", "There are about sixty people outside the election office with a banner that says 104%. One of them wants to know whose side you're on. He's holding a thermos in a way that you don't care for.",
        reply("talk", "Stop and explain what you're doing", "days 1, heat -2", "It takes all afternoon. Two of them say that it's the first sensible thing they've heard. The one with the thermos gives you some tea."),
        reply("back", "Use the back door", "heat 1", "Somebody films you doing it.")),
      turn("t2", 4, "ballots.pia", "Pia rings at midnight", "\"They've asked me for my laptop. Erik says that it's routine. I think I'm going to be the one who did it. Can you write that it wasn't me?\"",
        reply("no", "\"I'll write what the log shows.\"", "heat -1", "She's quiet for a bit. \"That's all right, then,\" she says. \"That's what I'd want.\""),
        reply("yes", "\"I'll look after you.\"", "heat 2", "You shouldn't have said it. She tells Erik that you did."),
        reply("lawyer", "Tell her to get some advice and to stop ringing you", "shuts pia", "It's the right thing to tell her. She takes it.")),
      turn("t3", 7, "boss", "The other side of it", "\"The recount's on Friday,\" says your boss. \"If we say it's fine and it isn't, we're finished. If we say it isn't fine and it is, the town's finished. So no pressure.\"",
        reply("check", "Go back and count everything again", "days 1, heat -3", "It comes out the same. You sleep."),
        reply("sure", "\"It'll stand up.\"", "", "\"I'll hold you to that.\"")),
    ],
    cracks: [
      crack("k1", "sand", "d6.1 d6.2 d2.1", "You've got the messages. Right. Yes, I told her to leave it. I thought that if we put a note on, it'd be on the radio by breakfast. And then it was on the radio by breakfast."),
      crack("k2", "quill", "d3.1 d5.1 d4.1 d7.2", "Ninety-six. From the library. Nobody told me about the library. I've been on every station in the county. I lost by 91, then, did I?"),
    ],
  },
  relief: {
    loud: { dept: 1, rao: 2, sheikh: 1, ps: 3, bank: 0, village: 1 },
    turns: [
      turn("t1", 3, "relief.ps", "Tea with the private secretary", "Mr Joshi pours it himself. He says what a pity it would be if the relief were to slow down because everyone was busy answering questions. He offers you a seat on the helicopter on Thursday. There'll be lunch.",
        reply("go", "Go on the helicopter", "days 1, heat -3", "You see four villages from the air and one from the ground. It's the one in the newspaper. Lunch is very good."),
        reply("no", "Say that you'd prefer to go by bus", "heat 1", "\"By bus,\" he says, and he writes it down."),
        reply("put", "Ask him what was in the minister's box on the 4th", "shuts ps", "He puts the lid back on the teapot.")),
      turn("t2", 5, "relief.village", "Somebody's been to Talwadi", "Ganga Kale rings from a shop. Two men came in a jeep and asked who'd been talking to you. They've said that the second phase might miss the village out.",
        reply("name", "Promise to leave the village's name out", "heat -2", "You cross it out of your notes in front of nobody. She says that the neighbours are saying thank you. You can hear them."),
        reply("rao", "Take it straight to the Commissioner", "days 1, heat -1", "Nalini Rao goes very still. The jeep doesn't come back."),
        reply("carry", "Tell her to keep a note of the number plate", "heat 1", "She already has. It's a government plate.")),
      turn("t3", 8, "boss", "A call from the capital", "\"I've had the Information Department on for forty minutes,\" says your boss. \"They used the word 'irresponsible' eleven times. I kept a count. Have you got it in writing, or has somebody told you?\"",
        reply("show", "Lay it all out on the desk", "days 1, heat -3", "You go through it paper by paper. \"All right,\" says your boss at the end. \"All right.\""),
        reply("trust", "\"Mostly in writing.\"", "", "\"I don't like mostly.\"")),
    ],
    cracks: [
      crack("k1", "rao", "d10.1 d10.2 d4.2", "So you've seen it. Then you know what I know. I wrote 'sanctioned, not received'. I underlined it. I listened to the speech on the radio in the car, and I asked the driver to turn it off."),
      crack("k2", "sheikh", "d5.3 d5.2", "Yes, all right. We didn't ask about the register. So you can't put our number next to theirs as if they were the same people. I told the charity that. They liked the other version better."),
    ],
  },
  quarry: {
    loud: { ministry: 1, registrar: 0, korn: 1, lind: 2, holt: 3, moe: 2 },
    turns: [
      turn("t1", 3, "quarry.holt", "Arne Holt rings from the car", "\"You want to see a quarry? I'll show you a quarry. I employ two hundred and six people up there, and every one of them's got a cousin who reads the paper.\" He's going through a tunnel. \"Hello? Hello?\"",
        reply("visit", "Take him up on it", "days 1, heat -2", "It's a very big hole. He's proud of it. He shows you the nesting boxes that they put in for the peregrines."),
        reply("later", "Say that you'll ring him when you've got a question", "heat 1", "He isn't used to waiting.")),
      turn("t2", 5, "quarry.moe", "A tip from Mr Moe", "He's caught you on the stairs. He has a friend in the ministry, and the friend's \"absolutely certain\" that there was a second envelope. He can't say who. He can't say when. He'd like to see it in the piece.",
        reply("source", "Ask to meet the friend", "days 1", "You wait two hours in a bar. Nobody comes. You have a packet of nuts."),
        reply("leave", "Tell him that you can't use it", "shuts moe", "\"I'll give it to somebody who can, then.\" And he does."),
        reply("note", "Write it down and don't use it", "heat 1", "He tells three people that you're on to the envelope.")),
      turn("t3", 7, "solicitor", "An injunction, perhaps", "Pinefold's lawyers have told a judge that you've got papers covered by commercial secrecy. There may be a hearing. There may not. They'd like you to hand everything over while everyone thinks about it.",
        reply("fight", "Go to court and say no", "days 1, heat -3", "The judge asks them which paper they mean. They can't say, because they don't know what you've got."),
        reply("copy", "Make copies and send them to your mother", "heat 1", "She wants to know if she can read them. You say no. She's read them.")),
    ],
    cracks: [
      crack("k1", "korn", "d5.1 d8.1 d8.2", "112 days. I know, I counted it myself when the form was in front of me. And I left the other box blank because I wasn't sure, and then I posted it. The statement about 'full accordance' came from head office. Nobody rang me."),
      crack("k2", "moe", "d2.1 d4.1", "They recommended it? In July? I was told that it was the other way round. Well. That's very. Can I ring you back?"),
    ],
  },
  water: {
    loud: { lab: 1, board: 1, azad: 2, pell: 3, health: 0, abery: 1 },
    turns: [
      turn("t1", 3, "water.pell", "Mr Pell would like a word", "He's come down to the lobby himself. \"Four thousand people need to trust what comes out of that tap. You frighten them and they'll be drinking from the river. Have you thought about that?\"",
        reply("yes", "\"Have you?\"", "heat 2", "It's out before you can stop it. He goes red from the collar up."),
        reply("fair", "Say that it's a fair point, and that you'll be careful", "heat -2", "He hadn't expected that. He holds the door for you."),
        reply("date", "Ask him for the exact hour that he was told", "shuts pell", "\"I've answered that.\" That's the last thing he says to you.")),
      turn("t2", 5, "water.azad", "Shirin Azad's been suspended", "It was leave until this morning. Now it's suspended. Somebody saw her talking to somebody. She isn't crying. She says that she's cleaned the oven.",
        reply("stay", "Drive over and sit with her", "days 1, heat -1", "You don't talk about work. She gives you a folder when you go and then takes it back."),
        reply("use", "Say that it'll make the story stronger", "shuts azad, heat 1", "It's true, and you'll hear yourself saying it for years."),
        reply("keep", "Promise to keep her name out of it", "", "\"They know my name,\" she says. \"But thank you.\"")),
      turn("t3", 8, "crowd", "The boat club", "The regatta brings in more than the council does. The commodore has rung your boss, and the baker, and your landlord. Your landlord mentions it.",
        reply("meet", "Go to the clubhouse and answer questions", "days 1, heat -3", "They're angry for an hour. Then somebody at the back says that her two were sick on the 15th, and it goes quiet."),
        reply("keep", "Keep your head down", "heat -1", "Somebody lets down one of your tyres. Only the one.")),
    ],
    cracks: [
      crack("k1", "pell", "d3.1 d3.2 d4.1 d4.2 d5.1 d9.1", "Read receipts. Nobody told me that it did that. Yes. I saw it on the 6th. I thought it was the tap. I thought, if it's the tap and I stop the regatta, I'm the man who stopped the regatta. Then the second one came, and I'd already waited."),
      crack("k2", "abery", "d7.1 d8.1", "I know about the chicken. I put it in my second letter and they only printed the first. Take off the wedding and you've still got people who never went near it. It's forty-odd. It's enough."),
    ],
  },
  memo: {
    loud: { records: 0, farrow: 2, lacey: 2, pritchard: 2, echo: 1 },
    turns: [
      turn("t1", 2, "memo.echo", "The Echo's had a phone call", "Rhys Owen's outside your office with his collar up. \"They want my source. I don't have a source, I've got an envelope. If you find out it's a fake, will you tell me first? Before you tell everybody?\"",
        reply("yes", "\"I'll ring you an hour before.\"", "heat -1", "He nods about nine times. It's decent of you, and it costs you nothing."),
        reply("no", "\"You'll read it when they do.\"", "shuts echo", "\"Right,\" he says. \"Yeah. I'd have said the same.\"")),
      turn("t2", 4, "memo.pritchard", "Ward 6, at shift change", "Gwen Pritchard's got the whole night staff behind her. Somebody's told them that you think it's a forgery. \"So we made it up, did we? The empty beds? Did we make those up?\"",
        reply("listen", "Put your pen away and listen", "days 1, heat -2", "You're there until two in the morning. Somebody makes toast. Nobody says anything that you can use, and you're glad that you stayed."),
        reply("split", "Say that the memo and the ward are two different questions", "heat -1", "\"Say that again,\" says Gwen. You say it again. \"Hm,\" she says."),
        reply("leave", "Say that you can't discuss it", "shuts pritchard, heat 1", "The doors swing shut behind you, both at once.")),
      turn("t3", 7, "solicitor", "The trust's solicitors", "They've written to say that since the memo's a forgery, every other question is closed, and would you confirm that by noon?",
        reply("no", "Write back with one word", "heat 1", "No. You frame the carbon."),
        reply("list", "Send them a list of the other questions", "days 1, heat -3", "It has nine things on it. They go quiet for the rest of the week.")),
    ],
    cracks: [
      crack("k1", "echo", "d5.1 d6.1 d7.1", "April. The name's from April, and it's dated February. I had it on my desk for three hours and I never looked at the top of the page. I looked at the bit I liked."),
      crack("k2", "lacey", "d3.1 d8.1 d3.2", "Ah. That one. Well, 'fairly settled' was me fishing. Nobody'd told me that it was decided. Nobody'd told me that it wasn't, either, and you'll see that I didn't cost the others until somebody asked. I'd call that an answer of a sort."),
    ],
  },
  burglary: {
    loud: { unit: 1, insurer: 0, akande: 2, hirsch: 1, trader: 1 },
    turns: [
      turn("t1", 2, "burglary.akande", "Out on patrol", "Superintendent Akande says that if you're going to write about his officers you can come and meet them. Ten o'clock tonight. Bring a hat.",
        reply("go", "Go", "days 1, heat -3", "Nothing happens for six hours. A woman brings out soup. You understand why people like it, and you still don't know if it works."),
        reply("no", "Say that you've got what you need", "heat 1", "\"Have you,\" he says.")),
      turn("t2", 4, "burglary.trader", "Mill Street's heard about you", "Sal Moretti's got eleven shopkeepers in his back room, between the paint and the rope. \"They say that you want the coppers taken away.\"",
        reply("explain", "Explain what you're really asking", "heat -2, days 1", "You draw a graph on a tin of magnolia. Nobody's convinced. They do each buy you a drink."),
        reply("quote", "Ask if you can quote that", "shuts trader", "\"You can quote this an' all,\" says Sal, and he does."),
        reply("go", "Say that it isn't up to you", "heat 1", "It's true. It's also what everybody says to them.")),
      turn("t3", 6, "fixer", "The commissioner's man", "He's very pleasant. There's a vote on the 3.2 million on Thursday. He wonders if your piece could possibly be for Friday.",
        reply("thursday", "\"It'll be out when it's right.\"", "heat 1", "\"And when would that be?\" \"Wednesday,\" you say. You hadn't decided until then."),
        reply("day", "Ask for the unpublished figures in exchange for a day", "days 1, heat -2", "He laughs. Then he thinks about it. Then he laughs again. You've lost the day.")),
    ],
    cracks: [
      crack("k1", "akande", "d5.2 d5.1 d2.2", "You've put the dates next to each other. So did I, in January. The Rudds went in on 7 November and it dropped like a stone. I sent a note up about it. What came back down was a speech."),
      crack("k2", "unit", "d3.1 d3.2 d6.1", "That's correct. The two halves of the year weren't counted in the same way. The unit did ask for a footnote on the slide. The slide was felt to be rather full."),
    ],
  },
};
