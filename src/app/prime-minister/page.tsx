import type { Metadata } from "next";
import { Frame } from "@/ui/parts";
import { Countries } from "@/ui/screens/pm/countries";

export const metadata: Metadata = { title: "The Prime Minister Simulator" };
export default function Page() {
  return <Frame room="office"><Countries /></Frame>;
}
