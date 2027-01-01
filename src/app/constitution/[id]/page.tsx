import { notFound } from "next/navigation";
import { caseOf } from "@/content/constitution";
import { Frame } from "@/ui/parts";
import { CasePage } from "@/ui/screens/court/case";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  return { title: caseOf((await params).id)?.short ?? "No such case" };
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!caseOf(id)) notFound();
  return <Frame room="court"><CasePage id={id} /></Frame>;
}
