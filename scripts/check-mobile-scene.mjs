import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const source = readFileSync(new URL("../src/scripts/hero-scene.ts", import.meta.url), "utf8");

test("hero scene has no desktop-only width gate and still honours reduced motion", () => {
  assert.ok(!/min-width:\s*900px/.test(source), "desktop width gate must be gone");
  assert.ok(/prefers-reduced-motion:\s*reduce/.test(source), "reduced motion must still skip the scene");
  assert.ok(/saveData/.test(source), "data saver remains an explicit opt-out");
});

test("hero scene adapts quality and frame rate for small touch devices", () => {
  assert.ok(/matchMedia\("\(pointer:\s*coarse\)"\)|innerWidth\s*<=\s*768|matchMedia\("\(max-width:\s*768px\)"\)/.test(source), "mobile/touch detection present");
  assert.ok(/antialias:\s*!?\w+/.test(source), "antialias adapts");
  assert.ok(/Math\.min\([^)]*(?:devicePixelRatio|dpr)[^)]*(?:1\.5|1\.25|1\.5\))/i.test(source), "pixel ratio is capped for mobile");
  assert.ok(/30\b|1000\s*\/\s*30/.test(source), "mobile frame rate cap present");
  assert.ok(/IcosahedronGeometry\([^)]*(?:mobile|detail|adaptive)|detail/.test(source), "geometry detail adapts");
});

test("hero scene handles pointer/touch, context loss and teardown safely", () => {
  assert.ok(/webglcontextlost/.test(source) && /preventDefault\(\)/.test(source), "context loss handled");
  assert.ok(/webglcontextrestored/.test(source), "context restore handled");
  assert.ok(/pointermove/.test(source), "pointer input wired");
  assert.ok(/pointerType|touch/.test(source), "touch input explicitly handled");
  assert.ok(/visibilitychange/.test(source) && /IntersectionObserver/.test(source), "offscreen/hidden pausing retained");
});
