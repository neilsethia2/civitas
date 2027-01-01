import { randomInt } from "node:crypto";
import { handleTerm, type TermSave } from "@/server/pm";
import { requireApproval, respond } from "@/server/respond";
import { signedKeeper } from "@/server/token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = (request: Request) => respond(request, 200_000, (body, secret) => handleTerm(body, { keeper: signedKeeper<TermSave>(secret, "prime-minister"), seed: () => randomInt(2 ** 31), requireApproval: requireApproval() }));
