import type { Metadata } from "next";
import { Frame } from "@/ui/parts";
import { Crises } from "@/ui/screens/crisis/library";

export const metadata: Metadata = { title: "Crisis Room" };
export default function Page() {
  return <Frame room="wall"><Crises /></Frame>;
}
