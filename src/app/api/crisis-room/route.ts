import { handleCrisis, type CrisisSave } from "@/server/crisis";
import { requireApproval, respond } from "@/server/respond";
import { signedKeeper } from "@/server/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = (request: Request) => respond(request, 200_000, (body, secret) => handleCrisis(body, { keeper: signedKeeper<CrisisSave>(secret, "crisis-room"), requireApproval: requireApproval() }));
