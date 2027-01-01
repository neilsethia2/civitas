import type { Metadata } from "next";
import { Profile } from "@/ui/screens/pages";
import { Frame } from "@/ui/parts";

export const metadata: Metadata = { title: "Profile" };
export default function Page() {
  return <Frame room="reading"><Profile /></Frame>;
}
