import type { Metadata } from "next";
import { Practice } from "@/ui/screens/pages";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Practise" };
export default function Page() {
  return <Frame room="reading"><Practice /></Frame>;
}
