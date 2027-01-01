import { handleProbe, type ProbeSave } from "@/server/detective";
import { requireApproval, respond } from "@/server/respond";
import { signedKeeper } from "@/server/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = (request: Request) => respond(request, 300_000, (body, secret) => handleProbe(body, {
  keeper: signedKeeper<ProbeSave>(secret, "detective"),
  requireApproval: requireApproval(),
}));
