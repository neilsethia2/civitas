import type { Metadata } from "next";
import { Daily } from "@/ui/screens/play";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Today's five" };
export default function Page() {
  return <Frame room="rostrum"><Daily /></Frame>;
}
