import { notFound } from "next/navigation";
import { investigationOf } from "@/content/detective";
import { Frame } from "@/ui/parts";
import { ProbePage } from "@/ui/screens/detective/case";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  return { title: investigationOf((await params).id)?.title ?? "No such file" };
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!investigationOf(id)) notFound();
  return <Frame room="night"><ProbePage id={id} /></Frame>;
}
