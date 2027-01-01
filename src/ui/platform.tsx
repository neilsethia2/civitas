"use client";
/** The few things that differ between the website and the single-page preview. */
import { createContext, useContext, type AnchorHTMLAttributes } from "react";
import type { CourtReply, CourtRequest, Listing, Reading } from "../server/court";
import type { ProbeListing, ProbeReply, ProbeRequest } from "../server/detective";
import type { Pack, TermReply, TermRequest } from "../server/pm";
import type { CrisisReply, CrisisRequest, Dossier } from "../server/crisis";
import type { Deal } from "../engine/crisis";
import type { Request, Today, View } from "../server/service";

export interface Api {
  (r: Extract<Request, { op: "today" }>): Promise<Today>;
  (r: Exclude<Request, { op: "today" }>): Promise<{ token: string; view: View }>;
}
export interface CourtApi {
  (r: Extract<CourtRequest, { op: "list" }>): Promise<{ cases: Listing[] }>;
  (r: Extract<CourtRequest, { op: "read" }>): Promise<Reading>;
  (r: Extract<CourtRequest, { op: "open" | "resume" | "act" }>): Promise<CourtReply>;
}
export interface ProbeApi {
  (r: Extract<ProbeRequest, { op: "list" }>): Promise<{ cases: ProbeListing[] }>;
  (r: Exclude<ProbeRequest, { op: "list" }>): Promise<ProbeReply>;
}
export interface TermApi {
  (r: Extract<TermRequest, { op: "list" }>): Promise<{ packs: Pack[] }>;
  (r: Exclude<TermRequest, { op: "list" }>): Promise<TermReply>;
}
export interface CrisisApi {
  (r: Extract<CrisisRequest, { op: "list" }>): Promise<{ crises: Dossier[] }>;
  (r: Extract<CrisisRequest, { op: "read" }>): Promise<{ deal: Deal }>;
  (r: Exclude<CrisisRequest, { op: "list" | "read" }>): Promise<CrisisReply>;
}
export interface Platform {
  path: string;
  href: (path: string) => string;
  go: (path: string) => void;
  api: Api;
  court: CourtApi;
  probe: ProbeApi;
  term: TermApi;
  crisis: CrisisApi;
  preview: boolean;
}
export const PlatformContext = createContext<Platform | null>(null);
export function usePlatform(): Platform {
  const p = useContext(PlatformContext);
  if (!p) throw new Error("PlatformContext is missing");
  return p;
}

export function Go({ to, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href, go, path } = usePlatform();
  return (
    <a
      href={href(to)}
      aria-current={path === to ? "page" : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(to);
      }}
      {...rest}
    />
  );
}
