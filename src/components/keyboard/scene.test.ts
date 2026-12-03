import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createKeyboardScene, descriptionArtwork, type KeyboardSkill } from "./scene";

const skill = (overrides: Partial<KeyboardSkill> = {}): KeyboardSkill => ({
  name: "js",
  label: "JavaScript",
  shortDescription: "The base language for both the page and the API.",
  color: "#f0db4f",
  icon: "",
  ...overrides,
});

test("descriptionArtwork rasterizes a string caption", () => {
  const artwork = descriptionArtwork("Hover, tap, or press a key");
  assert.match(artwork, /^data:image\/svg\+xml,/);
  assert.match(decodeURIComponent(artwork), /Hover, tap, or press a key/);
});

test("descriptionArtwork does not throw when a Localized object slips through", () => {
  const localized = { zh: "基础语言。", en: "The base language." };
  // This used to throw TypeError: text.replace is not a function
  const artwork = descriptionArtwork(localized);
  assert.match(artwork, /^data:image\/svg\+xml,/);
});

test("createKeyboardScene uses provided default labels and survives a Localized slip-through", () => {
  const scene = createKeyboardScene(
    [skill({ shortDescription: { zh: "基础语言。", en: "The base language." } as unknown as string })],
    6,
    { explore: "浏览技能", hint: "将鼠标移到按键上，点按，或按下键盘" },
  );
  const headings = Object.values(scene.document.nodes).flatMap((node) => {
    if (node.type !== "mesh" || !("geometry" in node) || !node.geometry) return [];
    const geometry = node.geometry as { kind?: string; params?: { text?: string } };
    return geometry.kind === "text3d" && typeof geometry.params?.text === "string"
      ? [geometry.params.text]
      : [];
  });
  assert.ok(headings.includes("浏览技能"), `expected localized default title, got ${headings.join(", ")}`);
  assert.ok(!headings.includes("Explore my skills"));

  const captions = Object.values(scene.document.assets).flatMap((asset) =>
    asset.kind === "texture" && asset.name.startsWith("data:image/svg+xml,")
      ? [decodeURIComponent(asset.name)]
      : [],
  );
  assert.ok(captions.some((caption) => caption.includes("将鼠标移到按键上，点按，或按下键盘")));
});
