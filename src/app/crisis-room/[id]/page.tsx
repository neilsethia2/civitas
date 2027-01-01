import { notFound } from "next/navigation";
import { crisisOf } from "@/content/crisis";
import { Frame } from "@/ui/parts";
import { CrisisPage } from "@/ui/screens/crisis/room";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  return { title: crisisOf((await params).id)?.title ?? "No such crisis" };
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!crisisOf(id)) notFound();
  return <Frame room="wall"><CrisisPage id={id} /></Frame>;
}
