import { NextResponse } from "next/server";
import { handle, Refusal } from "@/server/service";
import { signedKeeper } from "@/server/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEV_SECRET = "civitas-development-only";

export async function POST(request: Request) {
  const secret = process.env.CIVITAS_SESSION_SECRET ?? (process.env.NODE_ENV === "production" ? null : DEV_SECRET);
  if (!secret) {
    return NextResponse.json({ error: "This deployment is missing CIVITAS_SESSION_SECRET. Add it in the project's environment variables and redeploy." }, { status: 503 });
  }
  const text = await request.text();
  if (text.length > 60_000) return NextResponse.json({ error: "That was too much to send." }, { status: 413 });
  try {
    const reply = handle(JSON.parse(text), {
      keeper: signedKeeper(secret),
      serverDate: new Date().toISOString().slice(0, 10),
      random: Math.random,
      requireApproval: process.env.CIVITAS_REQUIRE_APPROVAL === "true",
    });
    return NextResponse.json(reply, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof Refusal || e instanceof SyntaxError) {
      return NextResponse.json({ error: e instanceof Refusal ? e.message : "That request didn't make sense to the server." }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "Something broke on our side. Your game is saved, so try again in a minute." }, { status: 500 });
  }
}
