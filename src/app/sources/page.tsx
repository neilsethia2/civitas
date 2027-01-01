import type { Metadata } from "next";
import { Sources } from "@/ui/screens/pages";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Sources" };
export default function Page() {
  return <Frame room="reading"><Sources /></Frame>;
}
