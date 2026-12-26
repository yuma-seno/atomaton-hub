// 画面の状態と URL のクエリの往復。既定値は書かない。
import { VIEWS, type View } from "./tree";

export interface Screen {
  page: "tree" | "settings";
  /** 選んでいるリポ。null は All。 */
  repo: string | null;
  view: View;
  q: string;
}

export function parseScreen(search: string): Screen {
  const p = new URLSearchParams(search);
  return {
    page: p.get("page") === "settings" ? "settings" : "tree",
    repo: p.get("repo") || null,
    view: VIEWS.find(([v]) => v === p.get("view"))?.[0] ?? "active",
    q: p.get("q") ?? "",
  };
}

export function screenSearch(s: Screen): string {
  const p = new URLSearchParams();
  if (s.page !== "tree") p.set("page", s.page);
  if (s.repo) p.set("repo", s.repo);
  if (s.view !== "active") p.set("view", s.view);
  if (s.q) p.set("q", s.q);
  // owner/name の "/" はクエリでは区切りにならないので、読める形で残す。
  const query = p.toString().replace(/%2F/g, "/");
  return query ? `?${query}` : "";
}
