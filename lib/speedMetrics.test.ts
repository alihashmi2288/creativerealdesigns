import test from "node:test";
import assert from "node:assert/strict";
import { clamp01, easeOutCubic, computeSpeedFrame } from "./speedMetrics";

test("clamp01 clamps out-of-range and non-finite inputs", () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test("easeOutCubic eases smoothly from 0 to 1", () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);
});

test("computeSpeedFrame returns accurate start, midpoint, and final states", () => {
  const start = computeSpeedFrame(0);
  assert.equal(start.phoneScore, 42);
  assert.equal(start.phoneScoreLabel, "42");
  assert.equal(start.loadTimeLabel, "4.2s");
  assert.equal(start.speedMultiplierLabel, "1.0×");
  assert.equal(start.fastBarPercent, 0);
  assert.equal(start.slowBarPercent, 0);
  assert.equal(start.fastBuildReady, false);
  assert.equal(start.slowBuildDroppedOff, false);

  const early = computeSpeedFrame(0.25);
  assert.equal(early.fastBuildReady, true);
  assert.equal(early.slowBuildDroppedOff, false);
  assert.equal(early.fastBarPercent, 19);
  assert.equal(early.slowBarPercent, 25);

  const end = computeSpeedFrame(1);
  assert.equal(end.phoneScore, 98);
  assert.equal(end.phoneScoreLabel, "98+");
  assert.equal(end.loadTimeLabel, "<0.8s");
  assert.equal(end.speedMultiplierLabel, "5.2×");
  assert.equal(end.fastBarPercent, 19);
  assert.equal(end.slowBarPercent, 100);
  assert.equal(end.fastBuildReady, true);
  assert.equal(end.slowBuildDroppedOff, true);
});
