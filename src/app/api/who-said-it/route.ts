import { requireApproval, respond } from "@/server/respond";
import { handle } from "@/server/service";
import { signedKeeper } from "@/server/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = (request: Request) => respond(request, 60_000, (body, secret) => handle(body, {
  keeper: signedKeeper(secret),
  serverDate: new Date().toISOString().slice(0, 10),
  random: Math.random,
  requireApproval: requireApproval(),
}));
