import type { Metadata } from "next";
import { WhoSaidIt } from "@/ui/screens/pages";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Who Said It?" };
export default function Page() {
  return <Frame room="reading"><WhoSaidIt /></Frame>;
}
