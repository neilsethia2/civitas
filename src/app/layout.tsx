import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@/ui/styles.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: { default: "Civitas", template: "%s, Civitas" },
  description: "Five games about how power works. Two are open: five quotations a day to place, and twenty-three court cases to decide.",
};
export const viewport: Viewport = { themeColor: "#0A111C" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-GB" data-look="auto" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>;
}
