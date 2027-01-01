import { handleCourt, type CourtSave } from "@/server/court";
import { requireApproval, respond } from "@/server/respond";
import { signedKeeper } from "@/server/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = (request: Request) => respond(request, 250_000, (body, secret) => handleCourt(body, {
  keeper: signedKeeper<CourtSave>(secret, "constitution"),
  requireApproval: requireApproval(),
}));
