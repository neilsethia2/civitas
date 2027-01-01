import type { Metadata } from "next";
import { Frame } from "@/ui/parts";
import { Files } from "@/ui/screens/detective/files";

export const metadata: Metadata = { title: "Political Detective" };
export default function Page() {
  return <Frame room="night"><Files /></Frame>;
}
