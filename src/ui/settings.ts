const THEME_KEY = "hub.theme";
const VIEW_KEY = "hub.view";

export type ThemeChoice = "auto" | "light" | "dark";

export function loadTheme(): ThemeChoice {
  const v = localStorage.getItem(THEME_KEY);
  return v === "light" || v === "dark" ? v : "auto";
}

export function saveTheme(t: ThemeChoice): void {
  if (t === "auto") localStorage.removeItem(THEME_KEY);
  else localStorage.setItem(THEME_KEY, t);
}

export const nextTheme = (t: ThemeChoice): ThemeChoice => (t === "auto" ? "dark" : t === "dark" ? "light" : "auto");

/** 手動指定のときだけ data-theme を付ける。auto は CSS の prefers-color-scheme に任せる。 */
export function applyTheme(t: ThemeChoice): void {
  if (t === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = t;
}

export type ViewChoice = "list" | "card";

export function loadView(): ViewChoice {
  return localStorage.getItem(VIEW_KEY) === "card" ? "card" : "list";
}

export function saveView(v: ViewChoice): void {
  localStorage.setItem(VIEW_KEY, v);
}
