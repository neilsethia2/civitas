/** What the platform can say about each game. `open` decides whether a card can be clicked. */
export type GameId = "who-said-it" | "constitution" | "detective" | "prime-minister" | "crisis-room";

export interface Game {
  id: GameId;
  name: string;
  line: string;
  emblem: "quote" | "scales" | "thread" | "lectern" | "compass";
  open: boolean;
  /** Where its front page lives. */
  to: string;
  state: string;
}

export const GAMES: Game[] = [
  {
    id: "who-said-it",
    name: "Who Said It?",
    line: "Five quotations a day. Type who said them, or where, or why.",
    emblem: "quote",
    open: true,
    to: "/who-said-it",
    state: "Open",
  },
  {
    id: "constitution",
    name: "The Constitution Challenge",
    line: "Read a case file, hear both sides, and write the judgment yourself.",
    emblem: "scales",
    open: true,
    to: "/constitution",
    state: "Open",
  },
  {
    id: "detective",
    name: "Political Detective",
    line: "Twenty documents, several liars, and a board to pin it all on.",
    emblem: "thread",
    open: false,
    to: "/detective",
    state: "Next",
  },
  {
    id: "prime-minister",
    name: "The Prime Minister Simulator",
    line: "Run a country month by month and live with what you signed.",
    emblem: "lectern",
    open: false,
    to: "/prime-minister",
    state: "Fourth",
  },
  {
    id: "crisis-room",
    name: "Crisis Room",
    line: "Represent one state, know things the others don't, and get a deal.",
    emblem: "compass",
    open: false,
    to: "/crisis-room",
    state: "Fifth",
  },
];
