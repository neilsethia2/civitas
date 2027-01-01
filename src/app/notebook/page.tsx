import type { Metadata } from "next";
import { Notebook } from "@/ui/screens/pages";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Notebook" };
export default function Page() {
  return <Frame room="reading"><Notebook /></Frame>;
}
