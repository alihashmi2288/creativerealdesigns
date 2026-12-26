/**
 * Synthesized Web Audio interaction sounds for the Portfolio Bookshelf
 * and Studio Vault Cupboard Footer.
 * Zero external audio files; lazy-initializes AudioContext after user gesture.
 */

export const SOUND_PREF_KEY = "crd_bookshelf_sound";

let sharedAudioCtx: AudioContext | null = null;
let sharedMasterOut: AudioNode | null = null;

export function isSiteSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(SOUND_PREF_KEY) !== "off";
  } catch {
    return true;
  }
}

function getAudioEngine(): { ctx: AudioContext; out: AudioNode } | null {
  if (typeof window === "undefined") return null;
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return null;
  }

  try {
    if (!sharedAudioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      sharedAudioCtx = new AudioCtx();

      // Gentle master limiter keeps sounds full and present without ever clipping.
      const compressor = sharedAudioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, sharedAudioCtx.currentTime);
      compressor.knee.setValueAtTime(16, sharedAudioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, sharedAudioCtx.currentTime);
      compressor.attack.setValueAtTime(0.003, sharedAudioCtx.currentTime);
      compressor.release.setValueAtTime(0.14, sharedAudioCtx.currentTime);
      compressor.connect(sharedAudioCtx.destination);
      sharedMasterOut = compressor;
    }

    if (sharedAudioCtx.state === "suspended") {
      void sharedAudioCtx.resume();
    }

    if (!sharedMasterOut) return null;
    return { ctx: sharedAudioCtx, out: sharedMasterOut };
  } catch {
    return null;
  }
}

function createPaperNoiseBuffer(
  ctx: AudioContext,
  durationSec: number
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    // Warm pink-filtered noise for natural paper & wood friction
    lastOut = (lastOut + 0.1 * white) / 1.1;
    data[i] = Math.max(-1, Math.min(1, lastOut * 3.1));
  }
  return buffer;
}

/** Crisp woody spine tap when hovering an unselected book. */
export function playSpineHover(enabled: boolean): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  if (ctx.state !== "running") return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(155, now + 0.032);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1250, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + 0.042);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Rich paper-slide swoosh + hardcover settle thump when pulling a book out. */
export function playBookPull(enabled: boolean): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;

    // 1. Textured paper-against-paper slide
    const noise = ctx.createBufferSource();
    noise.buffer = createPaperNoiseBuffer(ctx, 0.16);

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(880, now);
    bandpass.frequency.exponentialRampToValueAtTime(1900, now + 0.11);
    bandpass.Q.setValueAtTime(0.95, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.linearRampToValueAtTime(0.28, now + 0.024);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.155);

    noise.connect(bandpass);
    bandpass.connect(noiseGain);
    noiseGain.connect(out);

    noise.start(now);
    noise.stop(now + 0.16);

    // 2. Crisp hardcover settle body thump
    const tapOsc = ctx.createOscillator();
    const tapGain = ctx.createGain();

    tapOsc.type = "sine";
    tapOsc.frequency.setValueAtTime(185, now + 0.058);
    tapOsc.frequency.exponentialRampToValueAtTime(68, now + 0.145);

    tapGain.gain.setValueAtTime(0.0001, now + 0.058);
    tapGain.gain.linearRampToValueAtTime(0.24, now + 0.066);
    tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    tapOsc.connect(tapGain);
    tapGain.connect(out);

    tapOsc.start(now + 0.058);
    tapOsc.stop(now + 0.17);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Warm wooden shelf return tap when pressing an active book. */
export function playBookShelve(enabled: boolean): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(215, now);
    osc.frequency.exponentialRampToValueAtTime(82, now + 0.075);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(gain);
    gain.connect(out);

    osc.start(now);
    osc.stop(now + 0.09);
  } catch {
    // Ignore audio errors silently.
  }
}

/**
 * Synced to the Studio Vault double-door opening physics:
 * - 0ms: tactile push-latch press click
 * - 230ms: warm heavy-paper/cabinet double-door swing whoosh
 * - 330ms: luminous, understated studio harmonic chord bloom as the vault lights up
 */
export function playVaultOpen(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;

    // 1. Tactile magnetic push-latch release click (0ms)
    const latchOsc = ctx.createOscillator();
    const latchGain = ctx.createGain();
    latchOsc.type = "triangle";
    latchOsc.frequency.setValueAtTime(420, now);
    latchOsc.frequency.exponentialRampToValueAtTime(140, now + 0.045);

    latchGain.gain.setValueAtTime(0.0001, now);
    latchGain.gain.linearRampToValueAtTime(0.18, now + 0.005);
    latchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    latchOsc.connect(latchGain);
    latchGain.connect(out);
    latchOsc.start(now);
    latchOsc.stop(now + 0.06);

    // 2. Heavy letterpress / architectural double-door air whoosh (230ms - 680ms)
    const swingStart = now + 0.22;
    const noise = ctx.createBufferSource();
    noise.buffer = createPaperNoiseBuffer(ctx, 0.48);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(260, swingStart);
    filter.frequency.exponentialRampToValueAtTime(980, swingStart + 0.16);
    filter.frequency.exponentialRampToValueAtTime(380, swingStart + 0.44);
    filter.Q.setValueAtTime(0.85, swingStart);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.0001, swingStart);
    whooshGain.gain.linearRampToValueAtTime(0.32, swingStart + 0.09);
    whooshGain.gain.exponentialRampToValueAtTime(0.0001, swingStart + 0.46);

    noise.connect(filter);
    filter.connect(whooshGain);
    whooshGain.connect(out);
    noise.start(swingStart);
    noise.stop(swingStart + 0.48);

    // 3. Warm studio vault illumination chime (Dmaj9 airy bloom at 310ms)
    const chordStart = now + 0.31;
    const notes = [293.66, 440.0, 554.37, 659.25]; // D4, A4, C#5, E5
    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = "lowpass";
    chordFilter.frequency.setValueAtTime(1900, chordStart);
    chordFilter.frequency.exponentialRampToValueAtTime(780, chordStart + 0.95);
    chordFilter.connect(out);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const onset = chordStart + idx * 0.038;

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, onset);

      const peak = idx === 0 ? 0.09 : idx === 1 ? 0.075 : 0.05;
      noteGain.gain.setValueAtTime(0.0001, onset);
      noteGain.gain.linearRampToValueAtTime(peak, onset + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, onset + 0.88);

      osc.connect(noteGain);
      noteGain.connect(chordFilter);
      osc.start(onset);
      osc.stop(onset + 0.92);
    });
  } catch {
    // Ignore audio errors silently.
  }
}

/**
 * Synced to the Studio Vault double-door closing physics:
 * - 0-370ms: smooth inward air rush
 * - 375ms: warm resonant cabinet door close thud + magnetic catch click
 */
export function playVaultClose(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;

    // 1. Inward rushing air sweep
    const noise = ctx.createBufferSource();
    noise.buffer = createPaperNoiseBuffer(ctx, 0.38);

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(720, now);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.34);
    filter.Q.setValueAtTime(0.9, now);

    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, now);
    sweepGain.gain.linearRampToValueAtTime(0.22, now + 0.18);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.37);

    noise.connect(filter);
    filter.connect(sweepGain);
    sweepGain.connect(out);
    noise.start(now);
    noise.stop(now + 0.38);

    // 2. Solid cabinet thud + soft latch settle right at door contact (370ms)
    const impact = now + 0.37;
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = "sine";
    thudOsc.frequency.setValueAtTime(140, impact);
    thudOsc.frequency.exponentialRampToValueAtTime(48, impact + 0.13);

    thudGain.gain.setValueAtTime(0.0001, impact);
    thudGain.gain.linearRampToValueAtTime(0.32, impact + 0.008);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, impact + 0.16);

    thudOsc.connect(thudGain);
    thudGain.connect(out);
    thudOsc.start(impact);
    thudOsc.stop(impact + 0.17);

    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = "triangle";
    clickOsc.frequency.setValueAtTime(340, impact + 0.015);
    clickOsc.frequency.exponentialRampToValueAtTime(125, impact + 0.05);

    clickGain.gain.setValueAtTime(0.0001, impact + 0.015);
    clickGain.gain.linearRampToValueAtTime(0.14, impact + 0.02);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, impact + 0.055);

    clickOsc.connect(clickGain);
    clickGain.connect(out);
    clickOsc.start(impact + 0.015);
    clickOsc.stop(impact + 0.06);
  } catch {
    // Ignore audio errors silently.
  }
}

let lastDeliveryHoverTs = 0;

/**
 * Ascending tactile milestone sounds for the 3-Step Delivery Process
 * (harmonically tuned to D major to match the Studio Vault):
 * - Step 1 (Plan & Clear Quote): crisp blueprint detent + warm D5 root tone
 * - Step 2 (Design & Build): precision click + ascending F#5 -> A5 craft interval
 * - Step 3 (Go Live & Handover): clean launch confirmation chime (A5 -> D6)
 */
export function playDeliveryStep(
  stepIndex: number,
  mode: "hover" | "select" = "select",
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;

  if (mode === "hover") {
    const perfNow =
      typeof performance !== "undefined" ? performance.now() : Date.now();
    if (perfNow - lastDeliveryHoverTs < 95) return;
    lastDeliveryHoverTs = perfNow;
  }

  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  // Never queue hover ticks while the browser AudioContext is still locked before first click
  if (mode === "hover" && ctx.state !== "running") return;

  try {
    const now = ctx.currentTime;
    const clamped = Math.max(0, Math.min(2, Math.floor(stepIndex)));
    const isSelect = mode === "select";
    const level = isSelect ? 1 : 0.48;

    // 1. Tactile timeline detent click (pitches subtly upward per step)
    const detentFreqs = [360, 430, 510];
    const detentOsc = ctx.createOscillator();
    const detentGain = ctx.createGain();
    const detentFilter = ctx.createBiquadFilter();

    detentOsc.type = "triangle";
    detentOsc.frequency.setValueAtTime(detentFreqs[clamped], now);
    detentOsc.frequency.exponentialRampToValueAtTime(
      detentFreqs[clamped] * 0.44,
      now + 0.032
    );

    detentFilter.type = "lowpass";
    detentFilter.frequency.setValueAtTime(1600, now);

    detentGain.gain.setValueAtTime(0.0001, now);
    detentGain.gain.linearRampToValueAtTime(0.14 * level, now + 0.004);
    detentGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);

    detentOsc.connect(detentFilter);
    detentFilter.connect(detentGain);
    detentGain.connect(out);
    detentOsc.start(now);
    detentOsc.stop(now + 0.044);

    // 2. Step-specific warm acoustic milestone tone(s) in D major
    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.setValueAtTime(isSelect ? 2600 : 1900, now);
    toneFilter.connect(out);

    const scheduleBell = (
      freq: number,
      delaySec: number,
      peak: number,
      decaySec: number,
      wave: OscillatorType = "sine"
    ) => {
      const onset = now + delaySec;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(freq, onset);

      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(peak * level, onset + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, onset + decaySec);

      osc.connect(gain);
      gain.connect(toneFilter);
      osc.start(onset);
      osc.stop(onset + decaySec + 0.02);
    };

    if (clamped === 0) {
      // Step 1: Plan & Clear Quote — grounded D5 root + warm octave body
      scheduleBell(587.33, 0.006, 0.16, isSelect ? 0.24 : 0.14, "sine");
      if (isSelect) {
        scheduleBell(293.66, 0.006, 0.08, 0.22, "triangle");
      }
    } else if (clamped === 1) {
      // Step 2: Design & Build — ascending craft interval (F#5 -> A5)
      scheduleBell(739.99, 0.006, 0.15, isSelect ? 0.22 : 0.14, "sine");
      if (isSelect) {
        scheduleBell(880.0, 0.048, 0.12, 0.26, "triangle");
      }
    } else {
      // Step 3: Go Live & Handover — luminous launch confirmation (A5 -> D6 + warm D5)
      scheduleBell(880.0, 0.006, 0.14, isSelect ? 0.26 : 0.16, "sine");
      if (isSelect) {
        scheduleBell(1174.66, 0.058, 0.14, 0.42, "sine");
        scheduleBell(587.33, 0.058, 0.075, 0.38, "triangle");
      } else {
        scheduleBell(1174.66, 0.042, 0.08, 0.22, "sine");
      }
    }
  } catch {
    // Ignore audio errors silently.
  }
}

/**
 * Ultra-subtle warm mechanical detent tick for currency selection,
 * FAQ toggles, and interactive tab switches.
 */
export function playSoftDetent(
  pitch: number = 1,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(460 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(175 * pitch, now + 0.024);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1700, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.095, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.032);
  } catch {
    // Ignore audio errors silently.
  }
}

/**
 * Warm ascending D-major pentatonic harmonic for the About page ValuesMeltShowcase
 * (Direct -> Fast -> Yours -> Visible). Called only on explicit user click/key action,
 * never on background auto-cycling.
 */
export function playStudioValueTone(
  index: number,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    // D5, E5, F#5, A5 — warm, restrained D-major pentatonic steps
    const freqs = [587.33, 659.25, 739.99, 880.0];
    const freq = freqs[Math.max(0, Math.min(freqs.length - 1, Math.floor(index)))];

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(980, now + 0.34);
    filter.connect(out);

    // Crisp soft pluck attack
    const tick = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tick.type = "triangle";
    tick.frequency.setValueAtTime(freq * 0.5, now);
    tick.frequency.exponentialRampToValueAtTime(freq * 0.25, now + 0.028);
    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(0.09, now + 0.004);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    tick.connect(tickGain);
    tickGain.connect(filter);
    tick.start(now);
    tick.stop(now + 0.04);

    // Warm harmonic bell tone
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + 0.005);
    gain.gain.setValueAtTime(0.0001, now + 0.005);
    gain.gain.linearRampToValueAtTime(0.145, now + 0.016);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(now + 0.005);
    osc.stop(now + 0.38);

    // Subtle fifth shimmer
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 1.5, now + 0.014);
    overtoneGain.gain.setValueAtTime(0.0001, now + 0.014);
    overtoneGain.gain.linearRampToValueAtTime(0.042, now + 0.028);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    overtone.start(now + 0.014);
    overtone.stop(now + 0.28);
  } catch {
    // Ignore audio errors silently.
  }
}

/**
 * Tactile wooden studio pod focus click for switching between
 * UI/UX Design Lead, Web & Mobile Engineering Lead, and SEO & AI Search Lead.
 */
export function playPodSelectTone(
  index: number,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const baseFreqs = [392.0, 440.0, 523.25]; // G4, A4, C5 woody marimba focus
    const freq = baseFreqs[Math.max(0, Math.min(2, Math.floor(index)))];

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1750, now);
    filter.connect(out);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.075);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(filter);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Crisp navigation tap for navbar links, mobile drawer, and project detail navigation. */
export function playNavTap(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(560, now);
    osc.frequency.exponentialRampToValueAtTime(235, now + 0.028);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2000, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.038);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Musical pill switch sound for Portfolio tabs, industry filters, and Pricing categories. */
export function playFilterSwitch(
  index: number = 0,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const notes = [587.33, 659.25, 739.99, 880.0, 987.77]; // D5, E5, F#5, A5, B5
    const freq = notes[Math.abs(Math.floor(index)) % notes.length];

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.connect(out);

    // Tight mechanical switch click
    const click = ctx.createOscillator();
    const clickGain = ctx.createGain();
    click.type = "triangle";
    click.frequency.setValueAtTime(420, now);
    click.frequency.exponentialRampToValueAtTime(160, now + 0.022);
    clickGain.gain.setValueAtTime(0.0001, now);
    clickGain.gain.linearRampToValueAtTime(0.1, now + 0.003);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
    click.connect(clickGain);
    clickGain.connect(filter);
    click.start(now);
    click.stop(now + 0.03);

    // Clear tonal bell pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + 0.004);
    gain.gain.setValueAtTime(0.0001, now + 0.004);
    gain.gain.linearRampToValueAtTime(0.125, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(now + 0.004);
    osc.stop(now + 0.16);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Airy two-note lift chime when expanding a portfolio mockup, mobile screen, or SEO chart. */
export function playLightboxOpen(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2600, now);
    filter.connect(out);

    [
      { freq: 587.33, delay: 0, peak: 0.11, decay: 0.16 },
      { freq: 880.0, delay: 0.042, peak: 0.12, decay: 0.24 },
    ].forEach(({ freq, delay, peak, decay }) => {
      const onset = now + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, onset);
      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(peak, onset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, onset + decay);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(onset);
      osc.stop(onset + decay + 0.02);
    });
  } catch {
    // Ignore audio errors silently.
  }
}

/** Soft descending settle tone when closing a lightbox preview. */
export function playLightboxClose(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.1);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.14);
  } catch {
    // Ignore audio errors silently.
  }
}

let lastSliderTickTs = 0;

/** Subtle precision ruler tick when dragging the Before/After SEO comparison slider. */
export function playSliderTick(
  progress01: number = 0.5,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const perfNow =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  if (perfNow - lastSliderTickTs < 55) return;
  lastSliderTickTs = perfNow;

  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const p = Math.max(0, Math.min(1, progress01));
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(420 + p * 320, now);
    osc.frequency.exponentialRampToValueAtTime(220 + p * 120, now + 0.018);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.026);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Warm studio modal bloom when opening the strategy call / proposal dialog. */
export function playDialogOpen(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1850, now);
    filter.connect(out);

    [
      { freq: 293.66, delay: 0, peak: 0.1, wave: "sine" as OscillatorType },
      { freq: 440.0, delay: 0.032, peak: 0.095, wave: "triangle" as OscillatorType },
    ].forEach(({ freq, delay, peak, wave }) => {
      const onset = now + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, onset);
      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(peak, onset + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, onset + 0.24);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(onset);
      osc.stop(onset + 0.26);
    });
  } catch {
    // Ignore audio errors silently.
  }
}

/** Clear 3-note ascending D-major confirmation chord when a form or newsletter succeeds. */
export function playSuccessChime(enabled: boolean = isSiteSoundEnabled()): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;

  try {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2600, now);
    filter.connect(out);

    [
      { freq: 587.33, delay: 0, peak: 0.12, decay: 0.28 }, // D5
      { freq: 739.99, delay: 0.065, peak: 0.12, decay: 0.32 }, // F#5
      { freq: 880.0, delay: 0.13, peak: 0.14, decay: 0.44 }, // A5
    ].forEach(({ freq, delay, peak, decay }) => {
      const onset = now + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, onset);
      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(peak, onset + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, onset + decay);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(onset);
      osc.stop(onset + decay + 0.02);
    });
  } catch {
    // Ignore audio errors silently.
  }
}

let lastRowHoverTs = 0;

/** Refined soft woody hover tap for Homepage service rows (only fires once audio is unlocked). */
export function playRowHoverTick(
  index: number = 0,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const perfNow =
    typeof performance !== "undefined" ? performance.now() : Date.now();
  if (perfNow - lastRowHoverTs < 85) return;
  lastRowHoverTs = perfNow;

  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;
  if (ctx.state !== "running") return;

  try {
    const now = ctx.currentTime;
    const base = 300 + (Math.abs(index) % 6) * 34;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 0.52, now + 0.028);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1350, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.038);
  } catch {
    // Ignore audio errors silently.
  }
}

/** Tactile airy double-tone pop when opening the dark Services command dropdown. */
export function playMenuOpen(
  fromHover: boolean = false,
  enabled: boolean = isSiteSoundEnabled()
): void {
  if (!enabled) return;
  const engine = getAudioEngine();
  if (!engine) return;
  const { ctx, out } = engine;
  if (fromHover && ctx.state !== "running") return;

  try {
    const now = ctx.currentTime;
    const level = fromHover ? 0.65 : 1;

    // 1. Crisp soft latch release tick
    const tick = ctx.createOscillator();
    const tickGain = ctx.createGain();
    const tickFilter = ctx.createBiquadFilter();

    tick.type = "triangle";
    tick.frequency.setValueAtTime(520, now);
    tick.frequency.exponentialRampToValueAtTime(220, now + 0.025);
    tickFilter.type = "lowpass";
    tickFilter.frequency.setValueAtTime(1900, now);

    tickGain.gain.setValueAtTime(0.0001, now);
    tickGain.gain.linearRampToValueAtTime(0.095 * level, now + 0.003);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    tick.connect(tickFilter);
    tickFilter.connect(tickGain);
    tickGain.connect(out);
    tick.start(now);
    tick.stop(now + 0.036);

    // 2. Gentle D5 -> A5 airy bloom
    const bellFilter = ctx.createBiquadFilter();
    bellFilter.type = "lowpass";
    bellFilter.frequency.setValueAtTime(2300, now);
    bellFilter.connect(out);

    [
      { freq: 587.33, delay: 0.005, peak: 0.075 * level, decay: 0.14 },
      { freq: 880.0, delay: 0.042, peak: 0.068 * level, decay: 0.19 },
    ].forEach(({ freq, delay, peak, decay }) => {
      const onset = now + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, onset);
      gain.gain.setValueAtTime(0.0001, onset);
      gain.gain.linearRampToValueAtTime(peak, onset + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, onset + decay);
      osc.connect(gain);
      gain.connect(bellFilter);
      osc.start(onset);
      osc.stop(onset + decay + 0.02);
    });
  } catch {
    // Ignore audio errors silently.
  }
}
