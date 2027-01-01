/** The whole site as one page, for trying it without a server. Same screens, same rules, answers included. */
import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { localDate } from "../src/engine/progress";
import { handle, type Keeper } from "../src/server/service";
import { Frame } from "../src/ui/parts";
import { PlatformContext, type Api, type Platform } from "../src/ui/platform";
import { Home, Notebook, Practice, Preferences, Profile, Sources, WhoSaidIt } from "../src/ui/screens/pages";
import { Daily } from "../src/ui/screens/play";

const keeper: Keeper = { seal: (s) => JSON.stringify(s), open: (t) => { try { return JSON.parse(t); } catch { return null; } } };
const api = (async (request: unknown) =>
  handle(request, { keeper, serverDate: localDate(new Date()), random: Math.random, requireApproval: false })) as unknown as Api;

const toHash = (path: string) => (path === "/" ? "#home" : `#${path.slice(1).replace("/", "-")}`);
function fromHash(hash: string): string {
  const name = hash.replace(/^#/, "");
  if (!name || name === "home") return "/";
  const day = /^daily-(\d{4}-\d{2}-\d{2})$/.exec(name);
  return day ? `/daily/${day[1]}` : `/${name}`;
}

function Screen({ path }: { path: string }) {
  if (path.startsWith("/daily/")) return <Daily date={path.slice(7)} />;
  switch (path) {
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
  const platform = useMemo<Platform>(() => ({ path, href: toHash, go: (p) => { location.hash = toHash(p); }, api, preview: true }), [path]);
  const known = ["/who-said-it", "/practice", "/notebook", "/profile", "/preferences", "/sources"].includes(path) || path.startsWith("/daily");
  return <PlatformContext.Provider value={platform}><Frame room={known ? "reading" : "chamber"}><Screen key={path} path={path} /></Frame></PlatformContext.Provider>;
}
createRoot(document.getElementById("root")!).render(<App />);
