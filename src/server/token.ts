/** Signs a saved game so it can live in the player's browser without being edited there. */
import { createHmac, timingSafeEqual } from "node:crypto";
import type { Keeper, Save } from "./service";

const sign = (body: string, secret: string) => createHmac("sha256", secret).update(body).digest();

export function signedKeeper(secret: string): Keeper {
  return {
    seal(save: Save) {
      const body = Buffer.from(JSON.stringify(save)).toString("base64url");
      return `${body}.${sign(body, secret).toString("base64url")}`;
    },
    open(token: string) {
      const [body, mac] = token.split(".");
      if (!body || !mac) return null;
      const given = Buffer.from(mac, "base64url");
      const wanted = sign(body, secret);
      if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) return null;
      try {
        const save = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Save;
        return save.v === 1 ? save : null;
      } catch {
        return null;
      }
    },
  };
}
