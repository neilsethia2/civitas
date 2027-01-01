import type { Metadata } from "next";
import { Preferences } from "@/ui/screens/pages";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Preferences" };
export default function Page() {
  return <Frame room="reading"><Preferences /></Frame>;
}
