import { notFound } from "next/navigation";
import { scenarioOf } from "@/content/pm";
import { Frame } from "@/ui/parts";
import { TermPage } from "@/ui/screens/pm/term";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  return { title: scenarioOf((await params).id)?.title ?? "No such country" };
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!scenarioOf(id)) notFound();
  return <Frame room="office"><TermPage id={id} /></Frame>;
}
