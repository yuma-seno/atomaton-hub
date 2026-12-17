import type { StaleThresholds } from "../model/derive";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const SETTINGS_KEY = "hub.settings.v1";
const THEME_KEY = "hub.theme";
const VIEW_KEY = "hub.view";

export type ThemeChoice = "auto" | "light" | "dark";

/** 画面に出す単位（running は時間、open は日）で持つ。 */
export interface Settings {
  runningHours: number;
  openDays: number;
}

export const DEFAULT_SETTINGS: Settings = { runningHours: 2, openDays: 3 };

export const toThresholds = (s: Settings): StaleThresholds => ({ runningMs: s.runningHours * HOUR, openMs: s.openDays * DAY });

const positive = (v: unknown, fallback: number) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : fallback);

export function loadSettings(): Settings {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "null");
    return { runningHours: positive(raw?.runningHours, 2), openDays: positive(raw?.openDays, 3) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(s: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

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
