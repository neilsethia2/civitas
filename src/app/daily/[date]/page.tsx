import { notFound } from "next/navigation";
import { isDate } from "@/engine/progress";
import { Frame } from "@/ui/parts";
import { Daily } from "@/ui/screens/play";

export default async function Page({ params }: { params: Promise<{ date: string }> }) {
  const { date } = await params;
  if (!isDate(date)) notFound();
  return <Frame room="rostrum"><Daily date={date} /></Frame>;
}
