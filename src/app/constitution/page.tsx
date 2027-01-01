import type { Metadata } from "next";
import { Frame } from "@/ui/parts";
import { Library } from "@/ui/screens/court/library";

export const metadata: Metadata = { title: "The Constitution Challenge" };
export default function Page() {
  return <Frame room="court"><Library /></Frame>;
}
