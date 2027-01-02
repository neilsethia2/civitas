/**
 * The people the numbers are about, and the threads between decisions. Everybody here is invented.
 * A citizen says the first thing on their list that's true at the moment.
 */
import type { Happening, Look } from "./types";
import { choice } from "./write";

export type StreetMood = "glad" | "calm" | "wary" | "cross" | "furious";
export interface Citizen { id: string; name: string; does: string; says: [when: (l: Look) => boolean, mood: StreetMood, line: string][] }
const always = () => true;
const up = (l: Look, k: Parameters<Look["v"]>[0], by: number) => l.v(k) > l.start(k) + by;
const down = (l: Look, k: Parameters<Look["v"]>[0], by: number) => l.v(k) < l.start(k) - by;
const fresh = (l: Look, m: string, within = 4) => l.did(m) && (l.since(m) ?? 99) <= within;

export const STREET: Record<string, Citizen[]> = {
  india: [
    { id: "st.lata", name: "Lata", does: "Sells onions in Dadar", says: [
      [(l) => l.v("prices") > 15, "furious", "Twelve rupees a kilo. I don't set it. They shout at me as if I grew the thing."],
      [(l) => fresh(l, "ration"), "glad", "The ration shop had rice two weeks running. I went back to check that I hadn't dreamt it."],
      [(l) => down(l, "prices", 4), "glad", "People have stopped squeezing every onion before they buy it. That's how you know."],
      [(l) => l.v("prices") > 11, "cross", "They ask the price, and then they ask for half a kilo."],
      [always, "calm", "Prices are behaving. Touch wood. Touch that bit of wood, this bit's rotten."]] },
    { id: "st.harpal", name: "Harpal Singh", does: "Farms eleven acres near Moga", says: [
      [(l) => fresh(l, "fertiliser", 6) && !l.did("wheat"), "furious", "Forty per cent on urea. Shall I ask the wheat to manage without?"],
      [(l) => l.did("wheat"), "glad", "They've put the wheat price up. My wife's choosing a fan."],
      [(l) => l.had("monsoon") && l.month < 30, "wary", "The rain came in the wrong week. Nobody in Delhi can fix that, so for once I'm not cross with Delhi."],
      [always, "calm", "Same as last year. The tube well's broken and my son wants to go to Canada."]] },
    { id: "st.desai", name: "Mr Desai", does: "Makes pump valves in Rajkot", says: [
      [(l) => l.weeks < 3, "furious", "My casting's been sitting on a ship since June. No dollars, no casting. Forty men are playing cards."],
      [(l) => fresh(l, "licence", 8), "glad", "I don't need anyone's permission. I sat in the office and I didn't know what to do with my hands."],
      [(l) => l.did("tariffs"), "wary", "There's a German valve in the market at my price. It's a good valve. I've taken it apart."],
      [(l) => !l.did("licence"), "cross", "I've a form here to ask if I may ask for a form."],
      [always, "calm", "Orders are steady. I've bought a second telephone. It rang."]] },
    { id: "st.farida", name: "Farida", does: "Teaches forty-eight children in Kanpur", says: [
      [(l) => down(l, "services", 4), "cross", "We've one box of chalk until April. I cut the sticks in half, and then in half again."],
      [(l) => up(l, "services", 4), "glad", "We've got a roof, a handpump, and a second teacher who turns up."],
      [(l) => up(l, "poverty", 0.6), "wary", "Nine of them come without having eaten. I can tell by eleven o'clock."],
      [always, "calm", "Forty-eight on the register. Thirty-five today. It's the wedding season."]] },
    { id: "st.raju", name: "Raju", does: "Drives a taxi in Delhi", says: [
      [(l) => fresh(l, "fuel"), "furious", "Petrol's gone up and the meter hasn't. Shall I push it?"],
      [(l) => l.v("approval") < 28, "furious", "Nobody in my cab voted for you. I ask all of them. Not one."],
      [(l) => l.v("approval") > 52, "glad", "I had a fellow in the back who said something nice about a politician. I nearly hit a cow."],
      [(l) => l.v("party") < 40, "wary", "I drove two of your MPs last night. They weren't saying nice things. They didn't tip, either."],
      [always, "calm", "You want to know how the country's doing? Look at who takes the front seat to save on the back."]] },
  ],
  uk: [
    { id: "st.denise", name: "Denise", does: "Works on the till in Stockport", says: [
      [(l) => fresh(l, "vat", 7), "cross", "Everyone blames me for the two and a half per cent. I've had it off a woman buying one potato."],
      [(l) => l.v("prices") > 4.3, "furious", "They put it all through and then they ask me to take three things off again."],
      [(l) => fresh(l, "allowance", 10), "glad", "There's an extra seventeen quid in my pay. I rang up to check that it was mine."],
      [(l) => l.v("prices") < 2.5, "glad", "I've seen a man buy steak on a Tuesday."],
      [always, "calm", "It's all own-brand. They turn the label to the back, as if I can't see."]] },
    { id: "st.kwame", name: "Kwame", does: "Nurse, Birmingham", says: [
      [(l) => fresh(l, "nhs", 14), "furious", "There's a new logo on the door, and a man in a suit who wants to know what we do in here."],
      [(l) => down(l, "services", 8), "furious", "Eleven hours on a trolley. I said sorry so many times that it stopped sounding like a word."],
      [(l) => l.did("payfreeze") && l.month < 30, "cross", "Second year with no rise. My landlord hasn't heard about the freeze."],
      [always, "calm", "We're managing. Don't put \"managing\" on a poster."]] },
    { id: "st.megan", name: "Megan", does: "Wants to go to university, Swansea", says: [
      [(l) => fresh(l, "fees", 14), "furious", "Nine thousand pounds. A year. My dad thought that I'd said ninety."],
      [(l) => l.did("apprentice"), "glad", "My brother's got an apprenticeship. He's insufferable. He's got a hard hat."],
      [(l) => up(l, "jobs", 0.3), "cross", "Two hundred people went for the job in the shoe shop. I came fourth."],
      [(l) => l.v("jobs") < 6.8, "glad", "I've got two offers of work. I read them both out to the cat."],
      [always, "calm", "I've done the form. I've done it in blue, and now it says black."]] },
    { id: "st.alan", name: "Alan", does: "Retired from a bank, Kent", says: [
      [(l) => l.v("party") < 42, "furious", "I've voted for you lot since 1966. I've written. I've had a card back with a picture of a door on it."],
      [(l) => l.did("age"), "wary", "My wife's just been told that it's another eighteen months. She'd bought the garden chairs."],
      [(l) => l.v("rate") < 1 && l.month > 14, "cross", "Half a per cent. I've got more out of the back of the sofa."],
      [(l) => down(l, "deficit", 4), "glad", "You spend less than you did. I've been saying it to the wireless for thirty years."],
      [always, "calm", "I'll give you a year. I said that about decimal coins."]] },
    { id: "st.iqbal", name: "Iqbal", does: "Twelve builders and a van, Leicester", says: [
      [(l) => l.did("build") || l.did("housing"), "glad", "We've got work until the spring after next. I had to buy another van. I named it."],
      [(l) => l.v("growth") < 0.6, "cross", "The phone's stopped. I ring it myself from my mobile, to see if it's working."],
      [(l) => l.v("lenders") < 45, "wary", "I asked the bank for eight thousand. They asked if I'd thought about having less."],
      [(l) => l.v("growth") > 2, "glad", "I've got more jobs than plasterers. You can't get a plasterer. If you hear of a plasterer."],
      [always, "calm", "Two kitchens and a loft. It's not a boom, but it's not nothing."]] },
  ],
  ambara: [
    { id: "st.nene", name: "Nene", does: "Sells rice by the bowl, Vesper market", says: [
      [(l) => l.had("ricestop") && l.month < 24, "furious", "I've still got the bowl. I'm keeping it by the door."],
      [(l) => l.did("rice") && (l.since("rice") ?? 99) < 12, "glad", "Nineteen crowns! I've sold out by nine. I don't know who's eating it all. I've got an idea."],
      [(l) => l.v("prices") > 9, "furious", "Forty crowns a kilo. I wrote the sign small because I was ashamed of it."],
      [(l) => l.v("prices") < 5, "glad", "Nobody's asked me for credit since Sunday week."],
      [always, "wary", "It goes up a crown, it comes down half. You can't build a kitchen on half."]] },
    { id: "st.pol", name: "Young Pol", does: "Watches the mountain, like his father", says: [
      [(l) => l.had("smoke") && l.v("approval") < 30, "furious", "They asked my dad what he thought. He had a pair of binoculars. What did they think that he'd think?"],
      [(l) => l.had("smoke"), "calm", "It's gone back to white. I don't take my shoes off, though."],
      [(l) => l.did("watch"), "glad", "They've put a mast up. It beeps when I'm asleep. I've stopped sleeping badly."],
      [always, "wary", "It's greyer than it was on Monday. I've written it in the book. Nobody asks for the book."]] },
    { id: "st.amadou", name: "Amadou", does: "Three boats, Amber Point", says: [
      [(l) => l.did("fish", "forty") && (l.since("fish") ?? 0) > 2, "furious", "I went out for nine hours and came back with a boot. It wasn't even my size."],
      [(l) => l.did("reef") && (l.since("reef") ?? 0) > 13, "glad", "They're back. I put my hand in the water and something bit it. I cried."],
      [(l) => l.did("reef"), "cross", "I know why you've shut it. I told my boys why you've shut it. They're still hungry."],
      [(l) => l.did("lease.t") || l.did("lease.s"), "wary", "There's a grey ship where I used to drop my anchor. They wave. I don't know what they want me to do."],
      [always, "calm", "Two good days and a bad one. That's fishing. That's only fishing."]] },
    { id: "st.rosa", name: "Rosa", does: "Cleaned rooms at the Lagoon Hotel", says: [
      [(l) => l.did("hotels") && (l.since("hotels") ?? 0) > 6, "glad", "A hundred and ten guests. One of them's left me a hat."],
      [(l) => l.did("roofs") && (l.since("roofs") ?? 0) > 3, "glad", "It's tin, and it's loud, and when it rains I lie there and listen to it not coming in."],
      [(l) => !l.did("roofs") && l.month > 6, "furious", "The tarpaulin's got a bank's name on it. I lie there and read it."],
      [(l) => l.had("brochure"), "cross", "They've taken us off a list. I didn't know that there was a list."],
      [always, "wary", "They say that it's opening again. They said that about the last time as well."]] },
    { id: "st.capt", name: "Captain Oyelaran", does: "Runs the ferry between the islands", says: [
      [(l) => l.weeks < 2.5, "furious", "I've fuel for four crossings. I'm choosing which island gets its post."],
      [(l) => l.had("song"), "glad", "They sing it on the top deck. I've turned off the engine twice so that I could hear the words."],
      [(l) => l.v("allies") < 38, "wary", "I had four of your ministers on board, in four different corners."],
      [(l) => up(l, "services", 5), "glad", "On time eleven days running. An old woman asked me if I was well."],
      [(l) => l.v("approval") < 30, "cross", "There's a picture of you in the saloon. I've had to put it up higher."],
      [always, "calm", "You hear everything on a ferry. Today it's mostly goats."]] },
  ],
};

/** What leads to what. Each event points back at the decisions, talks or other events that can bring it on. */
export const FROM: Record<string, Record<string, string[]>> = {
  india: { fertrevolt: ["m:fertiliser"], goldleak: ["m:gold"], strike: ["m:sell", "m:exit", "m:banks"], reward: ["m:licence"], praise: ["m:budget", "t:imf"], bazaar: ["m:devalue"], cola: ["m:foreign"], milkwar: ["m:tariffs"], queue: ["m:licence", "e:reward"], sarpanch: ["m:panchayat"] },
  uk: { students: ["m:fees"], avresult: ["m:avref", "t:coalition"], downgrade: ["m:budget"], pasty: ["m:budget"], recover: ["m:build", "m:housing"], hipster: ["m:police", "e:riots"], trolley: ["m:nhs"], bedroom: ["m:cap"], hs2: ["m:rail"], deposit: ["m:housing"] },
  ambara: { ricerun: ["m:rice"], ricestop: ["m:rice", "e:ricerun"], netwar: ["m:fish"], sailor: ["m:lease.t", "m:lease.s"], debtcall: ["m:lease.t", "m:neutral"], brochure: ["m:lease.s", "m:neutral", "e:sailor"], gascurse: ["e:gas"], barracks: ["m:police", "m:lease.s"], secondstorm: ["m:roofs"], smoke: ["m:watch"], song: ["e:smoke", "m:neutral", "m:roofs"], speaker: ["e:gas"] },
};

/** More that follows from what's been decided. All of it is invented, and it says so. */
const MADE = (s: string) => `${s} This one's invented.`;
export const MORE: Record<string, Happening[]> = {
  india: [
    { id: "bazaar", title: "The shutters are down", odds: 0.6, because: MADE("This follows from devaluing the rupee."), when: (l) => l.did("devalue") && (l.since("devalue") ?? 99) <= 3,
      body: "Every cloth merchant in Chandni Chowk has shut up shop. They aren't protesting. They're waiting for the price to go up. You can hear them in there, playing cards on the stock.", silent: "wait",
      choices: [choice("raid", "Send the inspectors in", "The inspectors find eleven thousand bales and a very good poker school. The shutters go up. Somebody rings somebody in your party.", "approval 2 @0/2 l", "party -3 @0/1 l"), choice("wait", "Wait for them to get bored", "It takes nine days. Cloth's gone up by a tenth, and everybody knows whose fault that is.", "approval -2 @0/2 l")] },
    { id: "cola", title: "A bottle of fizzy drink", odds: 0.45, because: MADE("This follows from letting foreign companies in."), when: (l) => l.did("foreign") && (l.since("foreign") ?? 99) >= 3 && (l.since("foreign") ?? 99) <= 14,
      body: "The first foreign bottling plant is opening near Agra. There's a crowd outside with a bonfire, and another crowd, slightly bigger, with their mouths open.", silent: "busy",
      choices: [choice("drink", "Go and drink one", "You drink it in front of eleven cameras. It goes up your nose. For a week it's the most famous sneeze in Asia.", "approval 2 @0/2 l", "bloc:left -4 @0/1 l", "rel:us:trust 2 @0/2 l"), choice("lassi", "Go, and ask for a lassi", "It's printed on a T-shirt. The company's very polite about it.", "approval 3 @0/2 l", "bloc:right 2 @0/1 l", "rel:us:trust -1 @0/2 l"), choice("busy", "Be busy that day", "They light the bonfire. It's mostly posters of you.", "approval -2 @0/2 l")] },
    { id: "milkwar", title: "Milk powder at the docks", odds: 0.4, because: MADE("This follows from cutting import duties."), when: (l) => l.did("tariffs") && (l.since("tariffs") ?? 99) >= 4 && (l.since("tariffs") ?? 99) <= 18,
      body: "There's cheap milk powder coming in from Europe. In Anand they've poured four thousand litres of the real thing down the steps of the customs house. It's thirty-nine degrees.", silent: "market",
      choices: [choice("co-op", "Keep the duty on milk, and only on milk", "Ten million small farmers stop walking towards Delhi.", "approval 3 @0/2 l", "bloc:janata 3 @0/1 l", "lenders -1 @0/1 l"), choice("market", "Say that this is what a market is", "It is. It smells for a fortnight.", "approval -3 @0/2 l", "bloc:janata -4 @0/1 l", "lenders 1 @0/1 l")] },
    { id: "queue", title: "Nobody in the corridor", odds: 0.3, because: MADE("This follows from ending the licences."), when: (l) => l.did("licence") && (l.since("licence") ?? 99) >= 10 && (l.since("licence") ?? 99) <= 24,
      body: "The Industry Minister's sent you a photograph. It's the corridor outside the licensing section, with all the chairs in it, and nobody on them. There are six hundred clerks behind the doors. They'd like to know what to do.", silent: "tea",
      choices: [choice("train", "Send them to collect the taxes", "It turns out that people who've spent thirty years finding reasons to say no are very good at it.", "deficit -0.1 @4/10 l", "party 1 @0/1 l"), choice("tea", "Let them be", "They write a history of the department. It's in four volumes, and the best bit's the index.", "approval -1 @0/1 l")] },
    { id: "sarpanch", title: "She's been elected", odds: 0.5, because: MADE("This follows from giving the villages a council."), when: (l) => l.did("panchayat") && (l.since("panchayat") ?? 99) >= 4,
      body: "A woman called Phulmati has been elected head of her village council in Bundelkhand. Her first act was to ask where the money for the well went. The man who had the well money has taken her chair home with him.", silent: "local",
      choices: [choice("chair", "Send her a chair", "It's from your own office. It arrives on a bullock cart. He brings the other one back the same evening, and some of the money.", "approval 3 @0/2 l", "services 1 @1/4 l", "party -1 @0/1 l"), choice("local", "Say that it's a local matter", "It is. She holds the meetings standing up. They last half as long.", "services 1 @2/6 l")] },
  ],
  uk: [
    { id: "trolley", title: "A woman in a corridor", odds: 0.35, because: MADE("This follows from reorganising the health service."), when: (l) => l.did("nhs") && (l.since("nhs") ?? 99) >= 5 && (l.since("nhs") ?? 99) <= 22,
      body: "Her name's Jean, and she's eighty-four. She was on a trolley in a corridor in Barnsley for nineteen hours. Her grandson took a picture. In the picture, over her head, there's a poster about the reorganisation.", silent: "figures",
      choices: [choice("visit", "Go and see her", "She tells you to sit down, because you look tired. Then she tells you what's wrong with the place. She was a matron there for twenty years.", "approval 2 @0/2 l", "services 1 @1/5 l", "deficit 0.03 @1/4 c"), choice("figures", "Point out that average waits are down", "They are. Nobody's ever been on an average trolley.", "approval -4 @0/2 l", "allies -2 @0/1 l")] },
    { id: "bedroom", title: "A letter about a bedroom", odds: 0.4, because: MADE("This follows from capping benefits."), when: (l) => l.did("cap") && (l.since("cap") ?? 99) >= 3 && (l.since("cap") ?? 99) <= 16,
      body: "A man in Hartlepool's been told that he's got a room too many. It's got his son's things in it. The son's in Helmand, with the army. The letter says that the room would count as occupied if he came home.", silent: "rules",
      choices: [choice("fix", "Change the rule by teatime", "You ring him yourself. He asks if you can do anything about the bus.", "approval 1 @0/2 l", "deficit 0.02 @0/3 c", "allies 2 @0/1 l"), choice("rules", "Say that there have to be rules", "The regiment writes to you. All of it.", "approval -5 @0/2 l", "party -3 @0/1 l", "allies -3 @0/1 l")] },
    { id: "hs2", title: "A tunnel through a field", odds: 0.35, because: MADE("This follows from the new railway."), when: (l) => l.did("rail") && (l.since("rail") ?? 99) >= 3 && (l.since("rail") ?? 99) <= 20,
      body: "It goes through nineteen constituencies, and seventeen of them are yours. There's a retired colonel in Buckinghamshire who's chained himself to a badger. To be exact, he's chained himself to a tree with a badger under it. The badger hasn't been asked.", silent: "route",
      choices: [choice("tunnel", "Put more of it in tunnels", "It adds a good deal to the bill, and nobody thanks you, including the badger.", "deficit 0.05 @4/20 c", "party 6 @0/1 l", "approval 1 @0/2 l"), choice("route", "Keep the route", "The colonel's still there in the spring. He's got a stove.", "party -6 @0/1 l", "approval -1 @0/2 l")] },
    { id: "deposit", title: "The price of a flat", odds: 0.35, because: MADE("This follows from helping people to buy houses, without there being any more of them."), when: (l) => l.did("housing") && !l.did("build") && (l.since("housing") ?? 99) >= 6 && (l.since("housing") ?? 99) <= 24,
      body: "You helped people to find the deposit. So they all turned up with a deposit, and the price went up by about a deposit. There's a cupboard in Clapham on the market for two hundred thousand. It's got a window.", silent: "rising",
      choices: [choice("build", "Let councils borrow to build", "Cranes, in places that haven't seen one since 1979. Your Chancellor says that it isn't really borrowing if you don't look at it.", "deficit 0.15 @2/12 c", "push 0.15 @3/8:16 l", "poverty -0.1 @10/14 l", "allies 4 @0/1 l", "party -3 @0/1 l"), choice("rising", "Point out that prices are rising", "People who've got a house are delighted.", "approval 1 @0/3 l", "poverty 0.1 @8/12 l", "party 3 @0/1 l")] },
    { id: "hipster", title: "Nobody answered the phone", odds: 0.3, because: MADE("This follows from cutting the police grant."), when: (l) => l.did("police") && (l.since("police") ?? 99) >= 6 && (l.since("police") ?? 99) <= 22,
      body: "A shopkeeper in Derby caught a burglar by himself and then rang the police for three hours. In the end they both got hungry, and he made the burglar some toast. They were on breakfast television together this morning.", silent: "commissioner",
      choices: [choice("desks", "Get officers out from behind desks", "It turns out that somebody does need to be behind the desk. That's who answers the phone.", "services 1 @1/4 u", "approval 1 @0/2 l"), choice("commissioner", "Say that it's a matter for the local commissioner", "Nobody in Derby knew that they had one. Fifteen per cent of them voted for him, and he's surprised as well.", "approval -3 @0/2 l", "allies -2 @0/1 l")] },
  ],
};
