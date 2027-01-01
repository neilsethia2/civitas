/** The part every game's route shares: the secret, the size limit, and saying what went wrong in plain words. */
import { NextResponse } from "next/server";
import { Refusal } from "./service";

const DEV_SECRET = "civitas-development-only";

export async function respond(request: Request, limit: number, answer: (body: unknown, secret: string) => unknown) {
  const secret = process.env.CIVITAS_SESSION_SECRET ?? (process.env.NODE_ENV === "production" ? null : DEV_SECRET);
  if (!secret) {
    return NextResponse.json({ error: "This deployment is missing CIVITAS_SESSION_SECRET. Add it in the project's environment variables and redeploy." }, { status: 503 });
  }
  const text = await request.text();
  if (text.length > limit) return NextResponse.json({ error: "That was too much to send." }, { status: 413 });
  try {
    return NextResponse.json(answer(JSON.parse(text), secret), { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof Refusal || e instanceof SyntaxError) {
      return NextResponse.json({ error: e instanceof Refusal ? e.message : "That request didn't make sense to the server." }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "Something broke on our side. Your game is saved, so try again in a minute." }, { status: 500 });
  }
}
export const requireApproval = () => process.env.CIVITAS_REQUIRE_APPROVAL === "true";
