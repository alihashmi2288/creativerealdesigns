export const SPEED_BENCHMARK = {
  startScore: 42,
  targetScore: 98,
  slowLoadSeconds: 4.2,
  fastLoadSeconds: 0.8,
  dropoffThresholdSeconds: 3.0,
} as const;

export interface SpeedFrame {
  /** Clamped raw progress from 0 to 1 */
  progress: number;
  /** Animated mobile speed score (42 -> 98) */
  phoneScore: number;
  /** Formatted speed score label ("42" ... "98+") */
  phoneScoreLabel: string;
  /** Animated Creative Realm load time in seconds (4.2 -> 0.8) */
  loadSeconds: number;
  /** Formatted load time label ("4.2s" ... "<0.8s") */
  loadTimeLabel: string;
  /** Animated speed multiplier (1.0 -> 5.2) */
  speedMultiplier: number;
  /** Formatted multiplier label ("1.0×" ... "5.2×") */
  speedMultiplierLabel: string;
  /** Animated clock seconds along the 0s -> 4.2s comparison race */
  raceSeconds: number;
  /** Creative Realm bar fill percentage along the 0s -> 4.2s scale (0 -> 19) */
  fastBarPercent: number;
  /** Typical slow website bar fill percentage along the 0s -> 4.2s scale (0 -> 100) */
  slowBarPercent: number;
  /** True once our site has finished loading (at 0.8s on the simulated clock) */
  fastBuildReady: boolean;
  /** True once the slow template crosses the 3.0s mobile drop-off threshold */
  slowBuildDroppedOff: boolean;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function computeSpeedFrame(rawProgress: number): SpeedFrame {
  const progress = clamp01(rawProgress);
  const eased = easeOutCubic(progress);

  const phoneScore = Math.round(
    SPEED_BENCHMARK.startScore +
      (SPEED_BENCHMARK.targetScore - SPEED_BENCHMARK.startScore) * eased
  );
  const phoneScoreLabel =
    progress >= 1 ? `${SPEED_BENCHMARK.targetScore}+` : `${phoneScore}`;

  const loadSeconds = Number(
    (
      SPEED_BENCHMARK.slowLoadSeconds -
      (SPEED_BENCHMARK.slowLoadSeconds - SPEED_BENCHMARK.fastLoadSeconds) * eased
    ).toFixed(1)
  );
  const loadTimeLabel =
    progress >= 1
      ? `<${SPEED_BENCHMARK.fastLoadSeconds.toFixed(1)}s`
      : `${loadSeconds.toFixed(1)}s`;

  const maxMultiplier = Number(
    (
      SPEED_BENCHMARK.slowLoadSeconds / SPEED_BENCHMARK.fastLoadSeconds
    ).toFixed(1)
  ); // 5.3 -> cap nicely at 5.2x for clean accuracy (4.2 / 0.8 = 5.25)
  const targetMultiplier = Math.min(5.2, maxMultiplier);
  const speedMultiplier = Number(
    (1 + (targetMultiplier - 1) * eased).toFixed(1)
  );
  const speedMultiplierLabel = `${speedMultiplier.toFixed(1)}×`;

  // Linear simulated race clock from 0.0s to 4.2s so visitors watch our site
  // finish almost immediately (at 0.8s) while a slow site keeps loading.
  const raceSeconds = Number(
    (SPEED_BENCHMARK.slowLoadSeconds * progress).toFixed(1)
  );
  const fastTargetPct = Math.round(
    (SPEED_BENCHMARK.fastLoadSeconds / SPEED_BENCHMARK.slowLoadSeconds) * 100
  ); // 19%
  const rawRacePct = Math.round(progress * 100);
  const fastBarPercent = Math.min(fastTargetPct, rawRacePct);
  const slowBarPercent = rawRacePct;

  return {
    progress,
    phoneScore,
    phoneScoreLabel,
    loadSeconds,
    loadTimeLabel,
    speedMultiplier,
    speedMultiplierLabel,
    raceSeconds,
    fastBarPercent,
    slowBarPercent,
    fastBuildReady: raceSeconds >= SPEED_BENCHMARK.fastLoadSeconds,
    slowBuildDroppedOff: raceSeconds >= SPEED_BENCHMARK.dropoffThresholdSeconds,
  };
}
