"use client";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { PlatformContext, type Api, type CourtApi, type Platform, type ProbeApi, type TermApi, type CrisisApi } from "@/ui/platform";

const sendTo = (path: string) => async (request: unknown) => {
  let response: Response;
  try {
    response = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(request) });
  } catch {
    throw new Error("Can't reach the server. Your game is saved, so check your connection and try again.");
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.error ?? "The server didn't answer properly. Try again in a minute.");
  return body;
};
const api = sendTo("/api/who-said-it") as Api;
const court = sendTo("/api/constitution") as CourtApi;
const probe = sendTo("/api/detective") as ProbeApi;
const term = sendTo("/api/prime-minister") as TermApi;
const crisis = sendTo("/api/crisis-room") as CrisisApi;

export function Providers({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const value = useMemo<Platform>(() => ({ path, href: (p) => p, go: (p) => router.push(p), api, court, probe, term, crisis, preview: false }), [path, router]);
  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}
