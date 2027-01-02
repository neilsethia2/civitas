/** The whole site as one page, for trying it without a server. Same screens, same rules, answers included. */
import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { localDate } from "../src/engine/progress";
import { handleCourt, type CourtSave } from "../src/server/court";
import { handle, type Keeper } from "../src/server/service";
import { Frame } from "../src/ui/parts";
import { handleCrisis, type CrisisSave } from "../src/server/crisis";
import { handleTerm, type TermSave } from "../src/server/pm";
import { handleProbe, type ProbeSave } from "../src/server/detective";
import { PlatformContext, type Api, type CourtApi, type Platform, type ProbeApi, type TermApi, type CrisisApi } from "../src/ui/platform";
import { Home } from "../src/ui/screens/home";
import { Notebook, Practice, Preferences, Profile, Sources, WhoSaidIt } from "../src/ui/screens/pages";
import { CasePage } from "../src/ui/screens/court/case";
import { Library } from "../src/ui/screens/court/library";
import { Crises } from "../src/ui/screens/crisis/library";
import { CrisisPage } from "../src/ui/screens/crisis/room";
import { Countries } from "../src/ui/screens/pm/countries";
import { TermPage } from "../src/ui/screens/pm/term";
import { Files } from "../src/ui/screens/detective/files";
import { ProbePage } from "../src/ui/screens/detective/case";
import { Daily } from "../src/ui/screens/play";

const keeperFor = <T,>(): Keeper<T> => ({ seal: (s) => JSON.stringify(s), open: (t) => { try { return JSON.parse(t) as T; } catch { return null; } } });
const keeper = keeperFor<never>() as Keeper;
const court = (async (request: unknown) => handleCourt(request, { keeper: keeperFor<CourtSave>(), requireApproval: false })) as unknown as CourtApi;
const probe = (async (request: unknown) => handleProbe(request, { keeper: keeperFor<ProbeSave>(), requireApproval: false })) as unknown as ProbeApi;
const crisis = (async (request: unknown) => handleCrisis(request, { keeper: keeperFor<CrisisSave>(), requireApproval: false })) as unknown as CrisisApi;
const term = (async (request: unknown) => handleTerm(request, { keeper: keeperFor<TermSave>(), seed: () => Math.floor(Math.random() * 2 ** 31), requireApproval: false })) as unknown as TermApi;
const api = (async (request: unknown) =>
  handle(request, { keeper, serverDate: localDate(new Date()), random: Math.random, requireApproval: false })) as unknown as Api;

const toHash = (path: string) => (path === "/" ? "#home" : `#${path.slice(1).replace("/", "-")}`);
function fromHash(hash: string): string {
  const name = hash.replace(/^#/, "");
  if (!name || name === "home") return "/";
  const day = /^daily-(\d{4}-\d{2}-\d{2})$/.exec(name);
  const room = /^(constitution|detective|prime-minister|crisis-room)-([a-z]+)$/.exec(name);
  return day ? `/daily/${day[1]}` : room ? `/${room[1]}/${room[2]}` : `/${name}`;
}

function Screen({ path }: { path: string }) {
  if (path.startsWith("/daily/")) return <Daily date={path.slice(7)} />;
  if (path.startsWith("/constitution/")) return <CasePage id={path.slice(14)} />;
  if (path.startsWith("/detective/")) return <ProbePage id={path.slice(11)} />;
  if (path.startsWith("/crisis-room/")) return <CrisisPage id={path.slice(13)} />;
  if (path.startsWith("/prime-minister/")) return <TermPage id={path.slice(16)} />;
  switch (path) {
    case "/crisis-room": return <Crises />;
    case "/prime-minister": return <Countries />;
    case "/detective": return <Files />;
    case "/constitution": return <Library />;
    case "/who-said-it": return <WhoSaidIt />;
    case "/daily": return <Daily />;
    case "/practice": return <Practice />;
    case "/notebook": return <Notebook />;
    case "/profile": return <Profile />;
    case "/preferences": return <Preferences />;
    case "/sources": return <Sources />;
    default: return <Home />;
  }
}

function App() {
  const [path, setPath] = useState(() => fromHash(location.hash));
  useEffect(() => {
    const read = () => { setPath(fromHash(location.hash)); window.scrollTo(0, 0); };
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);
  const platform = useMemo<Platform>(() => ({ path, href: toHash, go: (p) => { location.hash = toHash(p); }, api, court, probe, term, crisis, preview: true }), [path]);
  const known = ["/who-said-it", "/practice", "/notebook", "/profile", "/preferences", "/sources"].includes(path) || path.startsWith("/daily");
  return <PlatformContext.Provider value={platform}><Frame room={path.startsWith("/constitution") ? "court" : path.startsWith("/detective") ? "night" : path.startsWith("/prime-minister") ? "office" : path.startsWith("/crisis-room") ? "wall" : /^\/(who|daily|practice)/.test(path) ? "rostrum" : known ? "reading" : "chamber"}><Screen key={path} path={path} /></Frame></PlatformContext.Provider>;
}
createRoot(document.getElementById("root")!).render(<App />);
