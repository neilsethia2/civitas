import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "@fontsource-variable/baloo-2/index.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@/ui/styles.css";
import "@/ui/theme.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: { default: "Civitas", template: "%s, Civitas" },
  description: "Five games about how power works. Place five quotations a day, decide a court case, work through a folder of papers, run a country, and settle a crisis.",
};
export const viewport: Viewport = { themeColor: "#F8EBD0" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-GB" data-look="auto" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>;
}
