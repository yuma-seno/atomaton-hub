import { describe, expect, it } from "vitest";
import source from "../../public/manifest.webmanifest?raw";

describe("manifest.webmanifest", () => {
  it("describes an installable standalone app", () => {
    const manifest = JSON.parse(source);
    expect(manifest).toMatchObject({ name: "atomaton hub", start_url: "/", display: "standalone" });
    expect(manifest.icons?.map((i: { src: string }) => i.src).sort()).toEqual(["/apple-touch-icon.png", "/favicon.svg"]);
  });
});
