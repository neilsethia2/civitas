"use client";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, type ReactNode } from "react";
import { PlatformContext, type Api, type Platform } from "@/ui/platform";

const api = (async (request: unknown) => {
  let response: Response;
  try {
    response = await fetch("/api/who-said-it", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(request) });
  } catch {
    throw new Error("Can't reach the server. Your game is saved, so check your connection and try again.");
  }
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.error ?? "The server didn't answer properly. Try again in a minute.");
  return body;
}) as Api;

export function Providers({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const value = useMemo<Platform>(() => ({ path, href: (p) => p, go: (p) => router.push(p), api, preview: false }), [path, router]);
  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}
