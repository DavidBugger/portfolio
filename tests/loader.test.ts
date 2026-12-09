import test from "node:test";
import assert from "node:assert/strict";
import { computeLoaderProgress, formatLoaderPercent } from "../src/lib/loader.ts";

test("computeLoaderProgress eases smoothly from 0 to 100 when document is ready", () => {
  assert.equal(computeLoaderProgress(0, 1000, true), 0);
  const quarter = computeLoaderProgress(250, 1000, true);
  const half = computeLoaderProgress(500, 1000, true);
  const full = computeLoaderProgress(1000, 1000, true);

  assert.ok(quarter > 25 && quarter < 70, `Expected ease-out progress at 25%, got ${quarter}`);
  assert.ok(half > quarter && half < 95, `Expected monotonic progress at 50%, got ${half}`);
  assert.equal(full, 100);
  assert.equal(computeLoaderProgress(1500, 1000, true), 100);
});

test("computeLoaderProgress caps at 92% while waiting for document readiness until failsafe", () => {
  assert.equal(computeLoaderProgress(1150, 1150, false, 2400), 92);
  assert.equal(computeLoaderProgress(2000, 1150, false, 2400), 92);
  // Hard failsafe guarantees loader never stalls indefinitely
  assert.equal(computeLoaderProgress(2400, 1150, false, 2400), 100);
});

test("computeLoaderProgress handles negative, zero, and non-finite inputs safely", () => {
  assert.equal(computeLoaderProgress(-50, 1000, true), 0);
  assert.equal(computeLoaderProgress(Number.NaN, 1000, true), 0);
  assert.equal(computeLoaderProgress(100, 0, true), 100);
  assert.equal(computeLoaderProgress(100, -500, true), 100);
});

test("formatLoaderPercent pads single digits and clamps out-of-range values", () => {
  assert.equal(formatLoaderPercent(0), "00");
  assert.equal(formatLoaderPercent(7), "07");
  assert.equal(formatLoaderPercent(42.4), "42");
  assert.equal(formatLoaderPercent(100), "100");
  assert.equal(formatLoaderPercent(-10), "00");
  assert.equal(formatLoaderPercent(150), "100");
  assert.equal(formatLoaderPercent(Number.NaN), "00");
});
