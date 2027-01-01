/**
 * Signs a saved game so it can live in the player's browser without being edited there.
 * `game` is mixed into the signature, so a save from one game can't be handed to another.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import type { Keeper, Save } from "./service";

const mac = (body: string, secret: string, game: string) => createHmac("sha256", secret).update(game ? `${game}:${body}` : body).digest();

export function signedKeeper<T extends { v: number } = Save>(secret: string, game = ""): Keeper<T> {
  const sign = (body: string) => mac(body, secret, game);
  return {
    seal(save: T) {
      const body = Buffer.from(JSON.stringify(save)).toString("base64url");
      return `${body}.${sign(body).toString("base64url")}`;
    },
    open(token: string) {
      const [body, signature] = token.split(".");
      if (!body || !signature) return null;
      const given = Buffer.from(signature, "base64url");
      const wanted = sign(body);
      if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) return null;
      try {
        const save = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T;
        return save.v === 1 ? save : null;
      } catch {
        return null;
      }
    },
  };
}
