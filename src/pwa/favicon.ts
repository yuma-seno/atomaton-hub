/**
 * ファビコンを OS・ブラウザのテーマに合わせる。
 * SVG 内の media query は開いたままのタブで描き直されないので、テーマごとに URL を分けて差し替える。
 * 隠れたタブには change が届かないことがあるので、表示に戻ったときにも合わせる。
 */
export function followTheme(): void {
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    document.querySelector('link[rel="icon"]')?.setAttribute("href", `/favicon-${dark.matches ? "dark" : "light"}.svg`);
  };
  dark.addEventListener("change", apply);
  document.addEventListener("visibilitychange", apply);
  apply();
}
