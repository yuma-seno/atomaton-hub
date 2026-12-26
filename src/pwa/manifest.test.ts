import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import source from "../../public/manifest.webmanifest?raw";

/** PNG の IHDR を読む。colorType 2 は RGB で、透明になりようがない。 */
function png(path: string) {
  const bytes = readFileSync(`public${path}`);
  return { size: `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`, colorType: bytes[25] };
}

const manifest = JSON.parse(source);

describe("manifest.webmanifest", () => {
  it("describes an installable standalone app", () => {
    expect(manifest).toMatchObject({ name: "atomaton hub", start_url: "/", display: "standalone" });
  });

  it("offers 192px, 512px and maskable icons", () => {
    const offered = manifest.icons.map((i: { sizes: string; purpose?: string }) => `${i.sizes} ${i.purpose ?? "any"}`);
    expect(offered).toEqual(expect.arrayContaining(["192x192 any", "512x512 any", "512x512 maskable"]));
  });

  it("uses only opaque PNGs of the declared size", () => {
    for (const icon of manifest.icons) expect(png(icon.src)).toEqual({ size: icon.sizes, colorType: 2 });
    expect(png("/apple-touch-icon.png")).toEqual({ size: "180x180", colorType: 2 });
  });
});
