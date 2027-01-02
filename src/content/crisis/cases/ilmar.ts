import { aims, approach, clause, crisis, doc, inquiry, meter, never, news, on, open, pair, seat, secret, settledBy, worth } from "../write";

export const ilmar = crisis({
  id: "ilmar", title: "The Crown of Ilmar", kind: "Stolen treasure", place: "Serrat airport", minutes: 45, difficulty: "Steady",
  line: "A crown that was taken a hundred and thirty years ago is stuck in a customs shed. Four countries say that it's theirs, or that it's their problem.",
  situation: [
    "The Crown of Ilmar weighs two kilos and has eleven stones and a hole where the twelfth should be. It's been in the National Museum of Halvane since 1897. Last week it was lent to the Great Exhibition in Serrat. It got as far as the airport.",
    "Ilmar's lawyers went to a judge at two in the morning, and the judge has frozen it. It's in shed nine, between a racehorse and some cheese. Students from Ilmar have sat down round the shed. Then students from Dorrin turned up, because Dorrin says that it made the thing.",
    "Halvane says that if it isn't let go it'll never lend anything to anyone again. The Exhibition opens on Saturday. You're in the VIP lounge. The bar's shut.",
  ],
  map: {
    shapes: [
      { seat: "ilm", d: "M70 70 L200 40 L262 96 L240 176 L150 204 L66 160 Z", at: [158, 124] },
      { seat: "dor", d: "M262 96 L392 60 L440 130 L392 206 L286 216 L240 176 Z", at: [336, 140] },
      { seat: "ser", d: "M150 204 L240 176 L286 216 L392 206 L372 300 L236 336 L140 290 Z", at: [262, 266] },
      { seat: "hal", d: "M470 236 L556 210 L584 284 L552 360 L466 350 L440 290 Z", at: [512, 296] },
    ],
    lines: [
      { kind: "border", d: "M262 96 L240 176 L286 216" },
      { kind: "lane", d: "M360 290 C396 330 420 330 452 316" },
      { kind: "river", d: "M150 66 C164 110 196 140 240 176 C262 210 260 270 236 336" },
    ],
    marks: [
      { kind: "site", text: "The hill chapel", at: [120, 96] }, { kind: "site", text: "The old smithies", at: [372, 100] },
      { kind: "city", text: "Serrat", at: [214, 300] }, { kind: "site", text: "Shed nine", at: [322, 246] },
      { kind: "city", text: "The Museum", at: [486, 250] }, { kind: "sea", text: "The Long Sea", at: [420, 372] }, { kind: "site", text: "The night watch", at: [300, 232], if: "mission" },
    ],
  },
  history: [
    { when: "About 1510", text: "The Crown's made. Ilmar says in Ilmar. Dorrin says by Dorrin smiths, for a Dorrin queen who married badly." },
    { when: "1897", text: "A Halvane column climbs to the hill chapel in Ilmar to \"restore order\". It comes down with forty-one crates." },
    { when: "1898", text: "The Crown goes on show in Halvane. The label says \"Acquired\"." },
    { when: "1962", text: "Ilmar becomes independent and asks for it back. The Museum says that it'll look into it." },
    { when: "2019", text: "The Museum's still looking into it." },
    { when: "Tuesday", text: "The Crown lands at Serrat in a box marked THIS WAY UP. By Wednesday morning there's a court order stuck to the box." },
  ],
  inForce: [
    { name: "The Serrat Loans Act, 2004", says: "A work of art that's been lent to Serrat can't be seized. It says nothing about one that was stolen before it was lent." },
    { name: "The Museum of Halvane Act, 1883", says: "The trustees may not give away anything in the collection, \"save that which is unfit to be retained\"." },
  ],
  bodies: [
    { name: "The Serrat court", about: "One judge, who was woken up. She'd like somebody to settle this before she has to." },
    { name: "The Great Exhibition", about: "Eleven million tickets, nine months, and an empty glass case in the first room." },
  ],
  known: ["The Crown was in Ilmar in 1896 and in Halvane in 1898.", "It's in shed nine and nobody's allowed to move it.", "There are about two thousand students outside."],
  unverified: ["Halvane says that it was acquired.", "Dorrin says that there's an inscription in its own language inside the band.", "Serrat says that it's in perfect condition."],
  unknown: ["What happened at the hill chapel.", "What became of the twelfth stone.", "What's in the other forty crates."],
  days: ["Wednesday", "Thursday", "Friday morning", "Friday night", "The night before", "Saturday, 6 am", "Saturday, 9 am. The doors open at ten"],
  clauses: [
    clause("home", "Where the Crown lives", "the Crown's home", "Where does it go from here?", "crown|home|lives|belong*|keep it|give it back|live|return*|where it goes", ["stay :: Back to the Museum in Halvane :: sending it back to Halvane :: back to halvane|museum|stay*|halvane keeps|sending it back", "loan :: To Ilmar, on a ten-year loan :: a ten-year loan to Ilmar :: loan|lend*|ten years|ten-year", "share :: Five years in each, turn and turn about :: sharing it, five years each :: shar*|five years|turn*|each|between", "back :: To Ilmar, for good :: giving it to Ilmar for good :: for good|forever|give it to ilmar|giving it to ilmar|outright|title"]),
    clause("label", "What the label says", "the label", "What will it say on the glass?", "label|card|glass|story|wording|says", ["plain :: \"Acquired, 1897\" :: the old label, \"acquired\" :: acquired|old label|as it is", "both :: Everyone's account, side by side :: everyone's account side by side :: side by side|everyone|all accounts|both", "taken :: That it was taken, by whom, and how :: saying that it was taken :: taken|stolen|looted|by whom|truth"]),
    clause("case", "The case in court", "the court case", "What happens to the judge's order?", "court|judge|order|case|lawyer*|lawsuit|freeze", ["drop :: Ilmar drops it today :: dropping the case today :: drop*|today|withdraw*|end", "pause :: It's put off for a year :: putting the case off for a year :: pause*|year|put off|putting|postpone*", "run :: It goes on :: letting the case go on :: go on|goes on|continue*|run*|carry on"]),
    clause("smiths", "Dorrin's part in it", "Dorrin's share", "What does Dorrin get?", "dorrin*|smith*|makers|inscription|queen", ["name :: The smiths are named wherever it's shown :: naming the Dorrin smiths :: nam*|credit*|mention*", "panel :: Historians from all four look at who made it :: a panel of historians :: panel|historians|experts|study|look at", "summer :: A summer in Dorrin, every fourth year :: a summer in Dorrin every fourth year :: summer|fourth|visit*|every four"]),
    clause("crates", "The other forty crates", "the other crates", "What about everything else that came down the hill?", "crate*|boxes|other things|everything else|forty|rest of", ["list :: Halvane publishes a list :: publishing a list of the crates :: list*|publish*|inventory", "talks :: A list, and talks within two years :: a list and then talks :: talks|two years|negotiat*|then"]),
    clause("show", "The Exhibition", "the opening", "Does it open on Saturday with the Crown in it?", "exhibition|opening|saturday|open|glass case|show", ["with :: It opens, with the Crown in the first room :: opening with the Crown in it :: with the crown|in it|first room", "without :: It opens, with an empty case and a card :: opening with an empty case :: empty|without|card", "late :: It opens a month late :: opening a month late :: late|month|delay*|put back"]),
    clause("watch", "The students' watch", "the night watch", "Do the students go on guarding it?", "watch|guard*|students|vigil|rota", ["thank :: Thank them and send them home :: sending the students home :: home|thank|send*|end", "keep :: They walk beside it, wherever it goes :: letting the students walk beside it :: walk|beside|keep|go on|wherever"], "mission"),
    clause("ban", "Halvane's ban on loans", "the ban on loans", "When will Halvane lend things again?", "ban|loans|lend*|lending|other museums", ["later :: When this has blown over :: lifting it when this has blown over :: blown over|later|when", "now :: As soon as this is signed :: lifting it on signature :: now|signature|signed|at once"], "clash"),
  ],
  seats: [
    seat({
      id: "ilm", name: "Ilmar", capital: "Ilm Saran", line: "Small, high and poor. The Crown's on its money, its stamps and its football shirts.",
      about: ["Three million people and one good road. Every schoolchild can draw the Crown, with the hole in it.", "It's been asking politely since 1962."],
      envoy: { name: "Tarek Solunn", post: "Minister of Culture", manner: "Taught history for thirty years. Still waits for the class to settle before he speaks." },
      brief: {
        open: ["Minister, you know about the box file. It was behind the chapel organ. There's a receipt in it. In 1896, the year before the soldiers came, our own Regent pawned the Crown to a Halvane trading company for four hundred rifles.", "He meant to buy it back. The soldiers came before the harvest did. They'd no right to take it. But we had signed something, and for a hundred and thirty years we've told every child that we never did."],
        interests: ["The Crown in the chapel, where there's a cushion with a dent in it.", "Somebody to say out loud how it left.", "The other forty crates."],
        weak: ["There's a receipt.", "We haven't got a case to put it in. We've got a cushion."],
        home: "They've painted a chair gold in the chapel. Your granddaughter's class has written to you. There are twenty-six letters, and you've read them all.",
        secret: "Our own Regent had pawned the Crown to a Halvane company for four hundred rifles, a year before it was taken.",
        caught: "A receipt has turned up in Ilm Saran. The Regent had pawned the Crown in 1896 for four hundred rifles. Ilmar had known for a month.",
      },
      objectives: aims(["must home=loan,share,back :: The Crown to come up the hill again", "must label=both,taken :: The truth about 1897, on the glass", "want crates=list,talks :: To know what was in the other crates", "want home=back :: For good", "want watch=keep,none :: The students treated with respect", "give case=drop,pause :: You could let the judge go back to bed"]),
      worth: worth(`
        home -6 -12 5 4 9
        label -2 -6 2 5
        case 0 -2 1 2
        smiths 1 1 0 -3
        crates -2 2 5
        show 0 -2 1 0
        watch -1 -1 2
        ban 0 0 1`),
      also: [{ if: "home=back & case=drop", n: 3 }, { if: "out.pawn & home=share", n: 3 }, { if: "out.pawn & label=both", n: 2 }], floor: 12, never: [never("home=stay"), never("label=plain")],
      talk: {
        hello: "Good morning. Sit anywhere. I always say that, and then nobody will sit at the front.",
        want: "I'd like it to go home, and I'd like the card beside it to be true. My pupils were always asking me how it left. I got very good at changing the subject.",
        like: ["{O}. Say that again. I want to remember where I was sitting.", "I could telephone my granddaughter's school with {o}."],
        could: ["{O}. We could live with that.", "I wouldn't put {o} on a stamp, but it's fair."],
        dislike: ["{O}. We've had that before. We've had it since 1962.", "You'd like us to be patient. We've been marked very highly for patience."],
        never: ["No. I'd have to go home and tell the children. {O}, no.", "There's a chair up there, painted gold. I won't go back to it with {o}."],
        threat: "I've taught fourteen-year-olds on a Friday afternoon. Would you like to try that again?",
        paper: "Thank you. May I keep it? I like to read things twice.",
        lost: "I've lost the thread. Is it the Crown, the label, the court or the crates?",
        deny: "Ilmar never sold it, never gave it and never signed anything. That's what's in the textbook. I wrote the textbook.",
        signs: "Yes. I think you'd better pass me that pen before I make a speech.", near: "We're nearly at the top of the hill.", no: "I can't take that up the hill.",
      },
      on: {
        home: on("There's a cushion in the hill chapel with a dent in it. We've kept it dusted.", "If it came home for half the time, I'd know that my granddaughter would see it. I'm seventy-one. I do think about that."),
        label: on("\"Acquired.\" I've had that word up on the blackboard. I asked the class what was wrong with it. They were eight, and they knew.", "If everyone's story's on the glass then ours has to be too. All of ours. I've been thinking about that."),
        case: on("We asked nicely for sixty years. Then we asked a judge, and everybody came running.", "I'd drop it in a minute, for something that I could hold."),
        smiths: on("Dorrin's always claimed the smiths. Perhaps. Somebody made it.", "They may be right about the smiths, you know. I've never said so at home."),
        crates: on("There were forty-one. Forty of them have never been on show. We'd like to know what we've lost.", "There were children's shoes in one. My grandmother told me that. Ask them about crate nineteen."),
        show: on("Let them open. I'd like people to see it.", "If it's to be shown, I want to be standing next to it."),
        watch: on("Those are my old pupils out there. I recognise the coats.", "Let them walk with it. They've earned that, and they'll carry it better than any van."),
        ban: on("They won't lend things any more. They never lent us anything.", "It hurts small museums. I'd like it lifted, though I won't say so first."),
      },
    }),
    seat({
      id: "hal", name: "Halvane", capital: "Great Halvane", line: "Rich, old, and the owner of a very large museum.",
      about: ["It used to run a good part of the world, and it kept the receipts for some of it.", "Six million people a year come to see the Museum. The Crown's on the tea towels."],
      envoy: { name: "Dame Honor Pellow", post: "Director of the National Museum", manner: "Loves the Crown more than she ought to. Has an expensive coat and wet shoes." },
      brief: {
        open: ["Director, the trustees want it back by the weekend. They've read you the 1883 Act over the telephone, twice.", "You've also read the green notebook. It belonged to Lieutenant Aldous Wray, and it's been in the basement since 1931 with \"Do not circulate\" on it. He was at the chapel. They'd gone up under a white flag. He wrote down what they did then, and he wrote that he couldn't sleep."],
        interests: ["The Crown, or at least a way to go on showing it.", "Nobody asking for the other ten thousand things.", "Not being the Director who lost it. Not being the Director who hid it, either."],
        weak: ["There's a green notebook. Four directors have read it, and you're the fourth.", "Nobody under thirty thinks that you should keep it. That includes your own guides."],
        home: "A newspaper's printed a photograph of an empty plinth, with the word SHAME. It didn't say who should be ashamed, and both sides have been using it.",
        secret: "The Museum's had an officer's notebook since 1931 that says the Crown was taken under a white flag.",
        caught: "A green notebook from the Museum's basement is in the papers. The soldiers had gone up under a white flag. Four directors had read it.",
      },
      objectives: aims(["must home=stay,share,loan :: Not to lose it outright", "must case=drop,pause :: The judge's order lifted", "want home=share,stay :: To go on showing it", "want crates=list,none :: No promise to hand back everything else", "want show=with :: The Exhibition to open with the Crown in it", "give label=both,taken :: You could change the label. You've wanted to for years"]),
      worth: worth(`
        home -3 6 3 5 -8
        label 1 2 2 -2
        case -5 6 4 -6
        smiths 0 2 2 0
        crates 2 1 -2
        show -1 4 0 -1
        watch 0 1 1
        ban 0 1 0`),
      also: [{ if: "out.flag & label=taken", n: 6 }, { if: "out.flag & home=loan,share", n: 2 }, { if: "ban=now & case=drop", n: 2 }], floor: 12, never: [never("home=back", "out.flag & label=taken & case=drop")],
      talk: {
        hello: "How do you do. I'm so sorry about the lounge. I did ask about tea.",
        want: "I want it safe. I know how that sounds. I've looked after it for eleven years, and I've never once been allowed to touch it without gloves.",
        like: ["{O}. Oh, that would be civilised.", "I could take {o} to the trustees and keep my shoes on."],
        could: ["{O}. There's precedent. There's always precedent if you go down far enough.", "I shan't pretend that I love {o}. I can defend it."],
        dislike: ["{O}. They'd have my portrait facing the wall.", "I'm afraid that {o} would be read as an admission."],
        never: ["I can't. It's an Act of Parliament. {O} would take another one.", "No. If I agreed to {o} there'd be a queue at the door by Monday, and every one of them would have a point."],
        threat: "I've been shouted at by donors. You'll find me quite waterproof.",
        paper: "May I? Oh. This is in beautiful condition. Oh dear. I see what it says.",
        lost: "I'm so sorry, I was thinking about humidity. The Crown, the label, the court, or the Exhibition?",
        deny: "The Crown was acquired in 1897. That's what the record shows. That's what the label says.",
        signs: "Yes. Yes, I think so. Would somebody hold my coat?", near: "It's very nearly something that I could read aloud.", no: "The trustees would simply send somebody else, and he'd be worse.",
      },
      on: {
        home: on("It's been seen by three hundred million people. In the chapel it was seen by a priest.", "If it went to and fro I could bear it. I'd go with it. I'd carry the box."),
        label: on("The label's accurate, as far as it goes.", "I've written a new label eleven times. They're all in my desk. I'd like to be made to use one."),
        case: on("There's a law about loans. If it can be broken at two in the morning then nobody will ever lend anything again.", "Get the order lifted and I can be generous. I can't be generous in handcuffs."),
        smiths: on("Dorrin may well be right about the workmanship. The goldwork's quite distinctive.", "Put the smiths' names on it. Nobody ever does, and somebody sat there and did it."),
        crates: on("There's a great deal in store. We're working through it.", "If I publish a list, I'll be asked for everything on the list. I know what's on the list."),
        show: on("It ought to be seen on Saturday. That's what it came for.", "It'll look wonderful. I chose the cloth."),
        watch: on("They've been very well behaved. One of them asked me about the clasps.", "Let them walk with it. It's never had an honour guard with rucksacks."),
        ban: on("It was the trustees. I read about it on my phone.", "It's a wicked thing to do to small museums. I'd lift it tonight."),
      },
    }),
    seat({
      id: "dor", name: "Dorrin", capital: "Dorr", line: "Ilmar's neighbour. Says that it made the Crown, and that nobody ever mentions it.",
      about: ["Famous for metalwork, poetry and taking offence.", "It fought Ilmar in 1958 over a hill. Nobody won, and the hill's still there."],
      envoy: { name: "Yevane Kost", post: "Poet Laureate and Special Envoy", manner: "Magnificent. Wears a great deal of silver, and all of it's been made by somebody she can name." },
      brief: {
        open: ["Yevane, they'll talk about your inscription. Every child in Dorrin can recite it. \"Made by Orsolo of Dorr, for a queen who left.\" It's inside the band.", "Our own laboratory looked at the photographs in May. The letters were cut with a steel tool that didn't exist before 1900. Somebody in the Museum's own workshop did it, in about 1911. We don't know why. It may have been a Dorrin workman who wanted to go home. The goldwork's ours. We can prove that. We can't prove it with the inscription, and we've been proving it with the inscription."],
        interests: ["The smiths named, wherever it goes.", "To see it in Dorr, once.", "Not to look foolish in front of Ilmar."],
        weak: ["The inscription's false. We've a report that says so.", "We'd rather that Halvane had it than Ilmar. We've never said so, and everyone's noticed."],
        home: "There's a play opening in Dorr on Friday about Orsolo the smith. It's three hours long. You wrote it.",
        secret: "Our own laboratory has told us that the Dorrin inscription was cut in about 1911.",
        caught: "Dorrin's own laboratory has reported that the famous inscription was cut in about 1911. Dorrin had known since May.",
      },
      objectives: aims(["must smiths=name,panel,summer :: Dorrin's smiths to be recognised", "must home=stay,share,loan :: Not to see Ilmar get it for good", "want smiths=summer :: To have it in Dorr for a summer", "want label=both,taken :: A label with your side on it", "want show=with,without :: The Exhibition to open. Your silver's in it", "give crates=talks :: You could back Ilmar on the crates. It would surprise them"]),
      worth: worth(`
        home 0 2 1 5 -6
        label -1 -3 5 2
        case 0 1 1 -1
        smiths -7 4 3 9
        crates 0 0 1
        show 0 3 1 -1
        watch -1 0 2
        ban -1 0 2`),
      also: [{ if: "out.steel & smiths=panel", n: 5 }, { if: "out.steel & smiths=name", n: 3 }, { if: "home=back & smiths=summer", n: 4 }], floor: 12, never: [never("home=back", "smiths=summer,name")],
      talk: {
        hello: "You may kiss the ring. No? Good. Nobody should. It was a gift from my second husband.",
        want: "A name. One name, on one card. A man sat in a shed in Dorr for two years and ruined his eyes, and they say \"Ilmari, sixteenth century\".",
        like: ["{O}! Somebody write down the time.", "I shall put {o} in a poem, and I shall spell your name correctly."],
        could: ["{O}. It scans.", "I've heard worse than {o}. I've written worse."],
        dislike: ["{O}. And Dorrin stands at the back again, holding the coats.", "You say {o} as if it were nothing. It's always nothing, when it's ours."],
        never: ["Never. I'd sooner eat the thing. {O}, no.", "You ask a Dorrin to go home with {o}? I've a play opening."],
        threat: "Darling, I've been banned in four countries. Do try harder.",
        paper: "Is it well written? No. They never are. But it's true, and that's something.",
        lost: "You mumble. Is it the smiths, the Crown, the label or the opening?",
        deny: "The inscription's the inscription. Every child in Dorrin can say it. Shall I say it?",
        signs: "Yes! Give me that pen. No, not that pen. A proper pen.", near: "It has rhythm. It hasn't an ending yet.", no: "No. It has no heart, and the grammar's weak.",
      },
      on: {
        home: on("It should go where it was made. I don't expect anyone to agree. I just like to have said it.", "If Ilmar had it half of the time, I'd complain in public and sleep perfectly well."),
        label: on("They write \"Ilmari\". He was called Orsolo.", "Everyone's story, side by side. There's room. It's a big crown."),
        case: on("Ilmar went to a judge. We'd have gone to a priest. Or a knife.", "Let it drop. A judge will only say who owns it. She won't say who made it."),
        smiths: on("Two years he sat there. You can see where he changed his mind about the seventh leaf.", "If somebody were to look properly at the gold, and not at the letters, they'd find us all over it. At the gold, I said."),
        crates: on("There were Dorrin cups in those crates too.", "I'd stand beside Ilmar on that. It'd be worth it for his face."),
        show: on("My silver's in the second room. People will walk through the first.", "Open it. An empty case would be rather fine, if the card were any good. I could write the card."),
        watch: on("Our students brought drums. I told them not to. I didn't tell them very firmly.", "Last night I saw one of ours giving one of theirs a sock. Leave them alone."),
        ban: on("How small. How very like them.", "We've nine things on loan to five museums. I'd like the door open."),
      },
    }),
    seat({
      id: "ser", name: "Serrat", capital: "Serrat", line: "The host. Wanted a nice exhibition and has got this.",
      about: ["Sunny, friendly and heavily in debt to a firm that builds exhibition halls.", "It's sold eleven million tickets with a picture of the Crown on them."],
      envoy: { name: "Bruno Callis", post: "Minister for the Exhibition", manner: "Warm, loud and sweating slightly. Hugs people before they can stop him." },
      brief: {
        open: ["Bruno, about the shed. You'll remember that on Tuesday night the forklift was being driven by the nephew. He's very sorry.", "The box fell a metre and a half. One of the points is bent and the third stone's in an envelope in your pocket. Nobody knows except you, the nephew, and the man who was looking after the racehorse. We've told everyone that it's in perfect condition."],
        interests: ["The doors to open at ten on Saturday.", "Nobody to look in the box until somebody who can mend things has been.", "To stay friends with everybody. It's a very small country."],
        weak: ["There's a stone in your pocket.", "If the Exhibition doesn't open, we owe the builders more than we've got."],
        home: "The hotels are full. The ice cream's been delivered. Your mother's invited forty people.",
        secret: "We dropped the Crown. One point's bent, and a stone came out.",
        caught: "A stable lad has talked. Serrat dropped the Crown off a forklift on Tuesday night, and told everybody that it was in perfect condition.",
      },
      objectives: aims(["must show=with,without :: The doors to open on Saturday", "must case=drop,pause :: The judge out of your airport", "want show=with :: The Crown in the first room", "want home=loan,share,back :: Ilmar happy. Your cooks are all from Ilmar", "want ban=now,none :: Museums lending to you again", "give label=both,taken :: You'll print any card that they like"]),
      worth: worth(`
        home -1 0 3 4 1
        label 0 0 2 1
        case -4 5 4 -5
        smiths 0 1 2 1
        crates 0 0 1
        show -9 6 3 -8
        watch 0 -1 3
        ban -3 -1 3`),
      also: [{ if: "out.drop & show=without", n: 6 }, { if: "out.drop & show=with", n: -1 }, { if: "out.drop & home=loan,share", n: 1 }], floor: 11, never: [never("show=late")],
      talk: {
        hello: "My friend! Come here. There. You look terrible. Have you eaten? There's a racehorse, did they tell you?",
        want: "Ten o'clock on Saturday, the doors open, the band plays, and everyone's in the photograph. I don't ask for anything else. I've never asked for anything else.",
        like: ["{O}! I could kiss you. I'm going to.", "With {o} I can ring my mother."],
        could: ["{O}. Fine. Good. We'll get some flowers.", "We could manage {o}. We'll put some bunting on it."],
        dislike: ["{O}. Oh, don't. I've sold eleven million tickets.", "You say {o}, and I hear the sound of builders asking for money."],
        never: ["No no no no. {O}? I'd have to leave the country, and I love this country.", "I can't. {O}. I've ice cream for two million people."],
        threat: "Don't be like that. Have a biscuit. They're from my mother.",
        paper: "What's this? Is it bad? It's got a stamp on it. It's always bad when there's a stamp.",
        lost: "Too fast, my friend. The opening? The judge? The Crown?",
        deny: "Perfect condition! I saw it myself. It was perfect. It was in its box, in perfect condition.",
        signs: "Yes! Yes! Somebody ring the band!", near: "It's so close that I can smell the ice cream.", no: "I can't open a door with that. I need a door to open.",
      },
      on: {
        home: on("Wherever it goes, let it go through the front door, with music.", "My cook's from Ilmar. She hasn't spoken to me since Wednesday. Let them have it for a while."),
        label: on("I'll print it. I'll print it in gold. Just tell me what it says.", "Whatever makes the four of you stop standing in different corners."),
        case: on("There's a judge's order stuck on a box in my airport. People are taking photographs with it.", "If the order's lifted tonight, we can... have a look at it. Somebody could have a look at it. Somebody good."),
        smiths: on("Dorrin sent us two rooms of silver. Be nice to Dorrin.", "A panel, a summer, a name. Give her all three. She frightens me."),
        crates: on("I don't know about the crates. I've got my own box to worry about.", "It was a long time ago. But so was the first thing, and here we are."),
        show: on("It has to open. I can't explain to you how much it has to open.", "You know, an empty case, with a good card, people would cry. I'd cry. It might even be better. From some points of view."),
        watch: on("They've made a kitchen out there. It's better than the one in here.", "Let them walk in with it. I'll give them hats."),
        ban: on("Since that ban, two museums have rung me. They want their things back. I've hidden in the lavatory.", "Please. Get it lifted. I've got a hundred and forty rooms and I'll have a hundred and forty hooks."),
      },
    }),
  ],
  secrets: [
    secret("pawn", "ilm", 4, "receipt|pawn*|rifles|regent|1896|sold it|signed it away|signed something", "i3 i4 i16", "Ilmar's own Regent had pawned the Crown to a Halvane company for four hundred rifles, the year before it was taken.", "Ah. You've found it. It was behind the organ. I read it standing up, and then I sat down on the chapel floor. He was frightened, the Regent. He could see what was coming, and he'd nothing to stop it with except a crown. I wrote the textbook, you know. I've started on the new edition. What do you suggest that we do?"),
    secret("flag", "hal", 5, "white flag|truce|notebook|lieutenant|wray|do not circulate|basement|how it was taken", "i5 i6 i16", "The Museum had known since 1931 that the Crown was taken under a white flag.", "Yes. It's a small green book and his handwriting's very neat. They went up under a white flag and the priest came out to give them water. I've read it once a year, on the date. I thought that if I read it, that was a way of not hiding it. It isn't, is it? Help me to do this properly. I've got eleven labels in my desk."),
    secret("steel", "dor", 4, "inscription false|false inscription|steel tool|1911|laborator*|letters were cut|forged|fake inscription|cut later|not original", "i7 i8 i16", "Dorrin's own laboratory had found that the inscription was cut in about 1911.", "So. You've read it. A steel tool. I've recited that line at two weddings and a hanging. Do you know what I think? I think he was one of ours, working at a bench in their basement, and he'd found our gold, and nobody would believe him. So he signed it for us. It's a lie, and it's the truest thing on the whole crown. But I can't use it any more, can I? Then we'll have to look at the gold."),
    secret("drop", "ser", 4, "dropped|forklift|bent|broken|stone came out|damaged|third stone|envelope|fell", "i9 i10 i16", "Serrat had dropped the Crown off a forklift. A point was bent and a stone had come out.", "Shh. Shh! Not so loud. Here. Look. Here's the stone. I've had it in my pocket since Tuesday, I keep checking that it's there, I've made a hole in the lining. He's a good boy, he's only had the licence since March. What do I do? Do I tell her? She'll kill me. She'll be so polite, and then she'll kill me."),
  ],
  docs: [
    doc("i1", "The Museum's entry for the Crown", "National Museum of Halvane, catalogue", "Last revised 1954", "paper", "all", 0, "mixed", [
      "Crown, gold, eleven stones of an original twelve. Ilmari, sixteenth century. Acquired 1897.",
      "How acquired: see file. (The file isn't in its place.)"], "\"Acquired\" was covering a good deal.", { bears: "label home", settled: settledBy("i5 i6 i16", "contradicted") }),
    doc("i2", "Lesson 14: The Crown", "History for Ilmari Schools, by T. Solunn", "9th edition", "paper", "all", 0, "mixed", [
      "The Crown was never sold, never given and never promised to anyone. In 1897 foreign soldiers took it from the hill chapel.",
      "Exercise: draw the Crown. Don't forget the hole."], "The second sentence is true. The first isn't.", { bears: "home", settled: settledBy("i3 i4 i16", "contradicted") }),
    doc("i3", "Receipt", "Found behind the chapel organ, Ilm Saran", "2 November 1896", "letter", "ilm", 0, "reliable", [
      "Received of the Regent of Ilmar, one crown, as surety, against four hundred rifles to be delivered in the spring. To be redeemed in gold at the harvest of 1897. For the Eastern Company of Halvane.",
      "In another hand: \"God forgive me. They will come whether I do this or not.\""], "Genuine.", { bears: "home label", weighs: "hal" }),
    doc("i4", "Day book of the Eastern Company", "Halvane Public Archive, shelf 88", "1896 to 1897", "table", "", "ask", "reliable", ["The Company went bankrupt in 1902. Nobody had asked for this volume since."], "Right, and it shows that the rifles never came.", { bears: "home", weighs: "ilm hal", table: { head: ["Date", "Entry", "State"], rows: [["2 Nov 1896", "Ilmar. 400 rifles against 1 crown", "Agreed"], ["4 Mar 1897", "Rifles", "Not sent. See Colonial Office"], ["19 May 1897", "Crown", "\"Obtained by other means\""]] } }),
    doc("i5", "The green notebook", "Lieutenant Aldous Wray. Marked \"Do not circulate\"", "19 May 1897", "letter", "hal", 0, "reliable", [
      "We went up under the white flag. The priest came out with a jug of water for us. The Colonel drank and then gave the order.",
      "It took until dark to fill the crates. I have the priest's jug. I don't know why I took it. I cannot sleep."], "Genuine. The jug's in the Museum too, in a drawer.", { bears: "label home crates", weighs: "ser dor" }),
    doc("i6", "Letters home, 7th Hill Company", "A family in Halvane, clearing an attic", "1897", "letter", "", "ask", "unknown", [
      "Dear Mother, they came out to greet us and we had the white flag up. I wish that I could tell you it was a battle. The papers will say that it was a battle."], "Right. Four other families had letters like it.", { bears: "label", weighs: "hal", settled: settledBy("i5 i16", "confirmed") }),
    doc("i7", "Report on photographs of the inner band", "Dorrin State Laboratory. For the Laureate only", "14 May", "paper", "dor", 0, "reliable", [
      "The letters were cut with a high-speed steel graver. No such tool existed before about 1900. The lettering copies a poster of 1909.",
      "The gold's another matter. The seventh leaf has a mistake in it that we've seen in three Dorrin cups of the same date. That can't be faked."], "Genuine, and the second paragraph's the one that matters.", { bears: "smiths", weighs: "ilm hal" }),
    doc("i8", "Workshop wages, 1911", "National Museum of Halvane, accounts", "1911", "table", "", "ask", "reliable", ["He's the only one on the list who signed with a full name."], "Right. He was a Dorrin silversmith, and he'd been dismissed a week after the Crown was cleaned.", { bears: "smiths", weighs: "dor", table: { head: ["Name", "From", "Work"], rows: [["J. Parrish", "Halvane", "Cases"], ["Mikel Orsolo", "Dorr", "Cleaning of the Ilmar crown"], ["T. Bly", "Halvane", "Glue"]] } }),
    doc("i9", "Note to the Minister", "Ground crew, shed nine", "Tuesday, 23:50", "letter", "ser", 0, "reliable", [
      "Boss it fell off the forks. About a metre and a half. One of the spikes has gone over and there was a red stone on the floor. I have put the stone in an envelope. I have not told anyone. The man with the horse saw. I am so sorry. Nico"], "Genuine.", { bears: "show home", weighs: "hal" }),
    doc("i10", "A word with the stable lad", "Your own driver, over a cigarette", "Thursday", "cable", "", "ask", "unknown", [
      "He's sleeping in the shed with the racehorse. He says that on Tuesday night something went bang, a boy started crying, and a fat man in a good suit came and got down on his hands and knees with a torch."], "Right in every particular.", { bears: "show", weighs: "ser hal", settled: settledBy("i9 i16", "confirmed") }),
    doc("i11", "Condition of the Crown", "Ministry for the Exhibition, Serrat", "Wednesday", "press", "all", 1, "mixed", ["The Crown arrived safely and is in perfect condition. It is being kept in accordance with the highest standards, at a suitable temperature."], "It was bent, and it was next to some cheese.", { bears: "show", settled: settledBy("i9 i10 i16", "contradicted") }),
    doc("i12", "\"Made by Orsolo of Dorr\"", "Dorrin Embassy, leaflet", "Wednesday", "press", "all", 1, "mixed", ["Inside the band, where no Halvane curator has troubled to look, are the words: MADE BY ORSOLO OF DORR, FOR A QUEEN WHO LEFT. What further proof is wanted?"], "A good deal more, since the words were cut in 1911. The goldwork did come from Dorr.", { bears: "smiths label", settled: settledBy("i7 i8 i16", "contradicted") }),
    doc("i13", "Crate list, 1897", "Shipping office, Port Halvane", "June 1897", "table", "all", 2, "reliable", ["Forty-one crates. One's been on show."], "True. The other forty are in a store outside the city, and nine of them have never been opened.", { bears: "crates", weighs: "hal ser", table: { head: ["Crate", "Contents"], rows: [["1", "Crown"], ["2 to 12", "Books, in Ilmari"], ["13 to 18", "Plate. \"Some Dorrin work\""], ["19", "Shoes, small. Various"], ["20 to 41", "Not listed"]] } }),
    doc("i14", "When two museums shared a mask", "A paper for curators", "2016", "paper", "all", 2, "reliable", [
      "The mask has spent five years in each place since 1998. Visitors went up in both. Nobody's dropped it yet.",
      "The argument about who owned it stopped mattering in about the third year. Nobody could say exactly when."], "Sound. Invented, like the mask.", { bears: "home", weighs: "hal ilm dor" }),
    doc("i15", "What an empty case does", "Visitors' survey, a museum in Moru", "2022", "paper", "all", 3, "reliable", [
      "For four months the first case was empty, with a card that explained why. People spent an average of six minutes in front of it. They'd spent forty seconds in front of the object."], "True, and it's what made the difference in Serrat.", { bears: "show label", weighs: "ser hal" }),
    doc("i16", "What was said round the stove", "The night watch, shed nine", "Saturday, 2 am", "paper", "all", "mission", "reliable", [
      "We've all been talking. Somebody's gran in Ilm Saran cleans the chapel and she's seen a receipt. Lin's a guide at the Museum, and she's seen a green book. Petar works at the laboratory in Dorr and he says to look at the gold, not at the writing. The boy with the forklift came over at one and told us everything, and then he had some soup.",
      "We don't want anybody to be sacked. We'd just like you to know that we know."], "Right in every line.", { bears: "home label smiths show", weighs: "ilm hal dor ser" }),
    doc("i17", "Cable: the ban", "Your embassy in Great Halvane", "Friday, 23:00", "cable", "all", "clash", "reliable", [
      "The trustees have stopped all loans, to everyone, as from tonight. Nineteen museums have been rung up and told to pack. A school in Moru had borrowed a dinosaur."], "True. The dinosaur was collected on the Monday.", { bears: "ban", weighs: "hal ser" }),
  ],
  pairs: [
    pair("never", "i2", "i4", "The textbook says that it was never promised to anyone. The Company's day book has it down against four hundred rifles."),
    pair("acquired", "i1", "i6", "The catalogue says \"acquired\". A soldier wrote home that they'd had a white flag up."),
    pair("tool", "i12", "i8", "The leaflet says that Orsolo signed it five hundred years ago. There was an Orsolo cleaning it in 1911."),
    pair("perfect", "i10", "i11", "The Ministry says that it's in perfect condition. Somebody was looking for a piece of it with a torch."),
    pair("means", "i3", "i4", "The receipt says that the rifles would come in the spring. The day book says that they were never sent, and the Crown was \"obtained by other means\"."),
  ],
  inquiries: [
    inquiry("r-company", "An archivist in Great Halvane", "Did anybody from Halvane have dealings with Ilmar before 1897?", "i4", { not: "ilm" }),
    inquiry("r-attic", "Families of the 7th Hill Company", "Did anybody write home from the chapel?", "i6", { not: "hal" }),
    inquiry("r-wages", "The Museum's accounts office", "Who's ever had the Crown out of its case?", "i8", { not: "dor" }),
    inquiry("r-stable", "The man with the racehorse", "Did you see anything on Tuesday night?", "i10", { not: "ser" }),
  ],
  first: [
    approach("tone", "home", 1, "There are forty cameras at the end of the corridor. You've got to walk past them to get to the lavatory. What do you say?", ["That it's a beautiful thing, and it's made four countries sit down together :: A cameraman says \"Aww\". It's on the evening news with music. :: all+2 tension-5", "That you'll be standing up for your own country :: They like that at home. In the lounge somebody moves their bag off the seat next to yours, and then puts it back. :: tension+3", "That some people in there ought to be ashamed :: There are only four of you, so that doesn't take long to work out. :: all-5 tension+9"]),
    approach("books", "home", 1, "The judge has asked each of you for anything in writing that bears on this. You know what's in our drawer.", ["Send her a copy :: She rings you up. \"Well,\" she says. \"You're the first.\" :: all+6 tension-4", "Say that you're still searching :: She says that they're all still searching. :: all-1", "Swear that there's nothing :: You sign it. It's got a red seal and a ribbon. :: lied all+1"]),
  ],
  news: [
    news(1, "Shed nine", "The racehorse has been given a blanket. Nobody's allowed to give the Crown one."),
    news(2, "The runway", "There are three thousand students now. The Dorrin ones have brought drums.", "tension+2"),
    news(2, "Great Halvane", "Somebody's put a cardboard crown on the empty plinth. The guards have left it there.", "", { not: "hal" }),
    news(3, "Ilm Saran", "The bells in the hill chapel have been rung every hour since Wednesday. The ringer's eighty.", "tension+2", { not: "ilm" }),
    news(3, "The runway", "A bottle was thrown, and then a shoe. The shoe was returned.", "tension+3"),
    news(4, "The lounge", "Pellow was seen showing Solunn something on her phone. It was a photograph of the clasps. He put his glasses on.", "tension-3", { if: "trust>52" }),
    news(4, "The lounge", "Two delegations have asked for a screen to be put up between the sofas.", "tension+3", { if: "trust<50" }),
    news("mission", "Shed nine", "They've strung up lights. Somebody's teaching somebody a song, and it seems to be the same song."),
    news("clash", "The runway", "The police have moved the students back with hoses. It was four degrees.", "tension+2"),
    news("late", "Shed nine", "The judge has been down to look. She stayed for some soup.", "tension-2", { if: "mission" }),
    news("summit", "The Exhibition", "The band's tuning up. There's a queue at the gate that goes back to the ring road."),
  ],
  approaches: [
    approach("c-callis", "ser", 2, "My friend, quickly, before the others come. Do you know anybody who mends things? Small things. Gold things. I'm asking for a cousin.", ["I know somebody, and she doesn't talk :: You're a saint. My cousin will be so relieved. :: ser+8", "What's your cousin broken? :: Nothing! He's very careful. It was a hypothetical cousin. :: ser-1 lever.ser+2", "I don't get involved with cousins :: No. No, very wise. :: ser-4"]),
    approach("c-kost", "dor", 2, "I need a word that means \"made by\" and doesn't mean \"belongs to\". They keep thinking that I want the thing. I want the verb.", ["Wrought :: Wrought. Oh, that's good. You may sit with me at dinner. :: dor+8", "Why not simply say \"made by\"? :: Because nobody's listened to it for five hundred years. But thank you for trying. :: dor+3", "Perhaps you do want the thing :: Get out. No, stay. But get out in spirit. :: dor-5"]),
    approach("c-pellow", "hal", 3, "May I ask you something that isn't official? If you'd read something dreadful, every year, for eleven years, and never told a soul, would you say that you'd been keeping it safe, or keeping it quiet?", ["Quiet. But you could stop today :: Yes. I rather thought that was the answer. I'd hoped that you might have another. :: hal+6 lever.hal+2", "It depends on who it would have helped :: It would have helped everyone except me. :: hal+2 lever.hal+1", "I'd say that you'd better get a lawyer :: I've got nine. They're all very well dressed. :: hal-3"]),
    approach("c-solunn", "ilm", 3, "I've got twenty-six letters here from a class of seven-year-olds. I can't answer them by myself. Would you take one? Any one.", ["Give me three :: This one's drawn the hole. They always draw the hole. Thank you. :: ilm+8 tension-2", "What do they want to know? :: When. They all want to know when. :: ilm+4", "I don't think that's appropriate :: No. Quite right. I'll do them tonight. :: ilm-5"]),
    approach("c-police", "ser", 4, "The chief of police wants to clear the runway tonight. With hoses. I said that I'd ask somebody sensible. I thought of you first and then I couldn't think of anyone else.", ["Give them a stove and a shed roof. They'll guard it better than he will :: A stove! Of course. My mother's got a stove. :: ser+6 ilm+3 dor+3 tension-8", "It'll be on every screen in the world by midnight :: With my face on it. No. No, you're right. :: ser+2 tension-3", "He may have to :: I was afraid that you'd say that. :: ilm-6 dor-4 tension+9"], { to: "ilm hal dor" }),
    approach("c-soup", "ilm", "mission", "The young people have asked if the four of us would take the two o'clock watch. It's only an hour. They'd like to sleep.", ["I'll bring a coat :: Bring two. Honor hasn't got a proper one. :: ilm+3 hal+1 dor+1 ser+1", "I'll send them some food :: They'll be very pleased. They're twenty. They'd eat the cheese. :: ilm+1"], { to: "hal dor ser" }),
    approach("c-dino", "hal", "clash", "They've recalled a dinosaur from a primary school. I didn't authorise it. I've had a drawing from a boy called Teo, and the dinosaur's crying.", ["Ring the trustees with me now, on speaker :: I'd rather like that. I'd like there to be a witness. :: hal+8 tension-3", "You could say in public that you disagree :: I'd be out by lunch. Perhaps I ought to be out by lunch. :: hal+1", "It's your museum :: Yes. It is, isn't it. :: hal-5"], { to: "ilm dor ser" }),
  ],
  publics: [
    open("calm", "Go and talk to the students", "Went out to the runway with a tray of tea and listened for an hour.", "all+2 tension-6"),
    open("song", "Ask the band to play both anthems", "Asked for Ilmar's anthem and Dorrin's, one after the other. They turn out to share a chorus.", "ilm+3 dor+3 ser+2 tension-4"),
    open("photo", "Ask for the Crown to be looked at by somebody who mends things", "Asked for a restorer to be let into the shed.", "hal+5 ilm+1 tension-1", "ilm hal dor"),
    open("bells", "Say that Ilmar won't leave without it", "Said that Ilmar would \"sit on this runway until the Crown gets up and walks\".", "hal-7 ser-4 tension+7 lever.hal+2", "ilm"),
    open("recall", "Say that Halvane may never lend again", "Said that the Museum was \"reviewing its generosity\".", "ser-8 ilm-5 tension+7 lever.ser+3", "hal"),
    open("queen", "Recite the inscription on live television", "Recited it, with gestures. Four million people watched.", "ilm-5 hal-4 tension+5 lever.hal+2", "dor"),
    open("gates", "Say that the airport might have to close", "Said that the airport could close \"for sweeping\". Two governments have aeroplanes there.", "hal-5 dor-3 tension+5 lever.hal+2 lever.dor+1", "ser"),
  ],
  branch: {
    mission: { title: "The night watch", body: ["At midnight it began to sleet. The Ilmari students had the shed and the Dorrin students had the firewood, and after about ten minutes of looking at each other somebody said that this was stupid. By one o'clock there was a stove going, and a rota on the wall with names from four countries on it. Two hours each, in pairs, and never two from the same place.", "Nobody asked them to. You've got until nine tomorrow. Whether they go on doing it's now on the table."] },
    clash: { title: "Hoses", body: ["At eleven the police cleared the runway. At ten past eleven a drum rolled under a fuel lorry, and somebody went after it. He's going to be all right. By midnight Halvane had stopped every loan it had, to everybody, and there were men in Moru with a van, outside a school.", "The judge has given you until the morning. The ban's on the table with everything else."] },
  },
  needs: ["ilm", "hal"],
  meters: [
    meter("seen", "People who see it in a year", "million", 1, 1, 6, "6 0 2 3 3 3", "home:stay 3 0, home:loan 1 1, home:share 5 3, home:back 1 1, show:with 1 0, show:without 2 0, label:both 1 1, label:taken 1 1"),
    meter("lent", "Things that museums lend each other", "thousand a year", 0, 1, 24, "40 22 18 16 17 18", "case:drop 9 5, case:pause 5 2, home:share 9 6, home:loan 6 4, home:stay 2 0, crates:list 2 1, crates:talks 5 3, ban:now 8 4, ban:later 2 0"),
    meter("sore", "Angry letters to embassies", "hundred a month", 0, -1, 50, "90 84 76 74 72 70", "label:taken -16 -10, label:both -18 -14, label:plain 8 6, home:back -14 -6, home:share -18 -12, home:loan -12 -6, home:stay 16 12, smiths:name -8 -4, smiths:panel -7 -4, smiths:summer -14 -8, crates:talks -10 -8, crates:list -5 -3, watch:keep -4 -3"),
  ],
  badYear: "In the third year somebody finds the twelfth stone.",
  after: [
    { year: 1, if: "!signed", good: false, text: "The judge rules in June. Everybody appeals. The Crown spends the year in shed nine, with a policeman. The racehorse wins at Dorr." },
    { year: 2, if: "!signed", good: false, text: "The Exhibition closes early. Serrat's still paying for the building. They use it for weddings." },
    { year: 3, if: "!signed", good: false, text: "The twelfth stone turns up at an auction. All four countries bid against each other, and it's bought by a man who makes mattresses." },
    { year: 1, if: "label=taken", good: true, text: "The new label's forty words long. Dame Honor wrote it. School parties stop talking when they get to the second line." },
    { year: 1, if: "label=both", good: true, text: "There are four cards on the glass and they don't agree. People read all four. Some of them go back and read the first one again." },
    { year: 1, if: "signed & show=without", good: true, text: "The first room has an empty case in it and a card by Yevane Kost. There's a queue to look at nothing. Somebody leaves a cushion." },
    { year: 1, if: "signed & show=with", good: null, text: "It's in the first room at ten o'clock, slightly turned, so that the left side's towards the wall. Only a few people notice, and one of them's Dame Honor." },
    { year: 2, if: "home=share", good: true, text: "It goes up the hill on a Tuesday. The road's lined for eleven miles. The old bell-ringer puts it on the cushion himself, and it fits the dent." },
    { year: 2, if: "home=loan", good: true, text: "On paper it's a loan. Nobody in Ilm Saran has read the paper." },
    { year: 2, if: "home=back", good: true, text: "It goes home for good. The Museum puts a photograph on the plinth, of a class of seven-year-olds looking at it." },
    { year: 2, if: "signed & home=stay", good: false, text: "It goes back to its case. The guides have started telling people how it got there. They've been asked to stop, and they haven't." },
    { year: 3, if: "signed & crates=talks", good: true, text: "Crate nineteen's opened in a room with four chairs in it. It's shoes. In the toe of one of them, wrapped in a page from a prayer book, is the twelfth stone." },
    { year: 3, if: "signed & crates=none,list", good: null, text: "The twelfth stone turns up in a dealer's window. It takes four governments to buy it, and they very nearly manage it without a row." },
    { year: 4, if: "smiths=summer", good: true, text: "It spends the summer in Dorr. People queue to look at the seventh leaf. An old man says that his grandfather made the same mistake." },
    { year: 4, if: "smiths=panel", good: true, text: "The historians report. The gold's from Dorrin, the design's from Ilmar, and the inscription's by a homesick man called Mikel. There's a play about him. It's only two hours." },
    { year: 5, if: "signed", good: true, text: "A museum three thousand miles away rings Dame Honor's successor. It's got something in its basement as well. It would like to know how you begin." },
  ],
  epilogue: "Everybody had a piece of paper in a drawer. None of the four pieces was the whole story, and none of them would have been nearly as dangerous if somebody had simply read it out. What people minded about most wasn't who had the Crown. They minded being told that nothing had happened.",
});
