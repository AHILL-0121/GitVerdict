const KEY = 'gv:sound';

export const soundOn = () => {
  try { return localStorage.getItem(KEY) === 'on'; } catch { return false; }
};
export const setSound = (on: boolean) => {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* storage blocked */ }
};

/**
 * One wooden knock: a bright noise "crack" over a short mid-pitched thud.
 * Kept above ~150 Hz, because laptop and phone speakers barely play lower.
 */
export function knock(ctx: BaseAudioContext, at: number) {
  const envelope = (peak: number, length: number) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
    gain.connect(ctx.destination);
    return gain;
  };

  const thud = ctx.createOscillator();
  thud.type = 'triangle';
  thud.frequency.setValueAtTime(420, at);
  thud.frequency.exponentialRampToValueAtTime(160, at + 0.18);
  thud.connect(envelope(0.7, 0.25));
  thud.start(at);
  thud.stop(at + 0.26);

  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.06), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const crack = ctx.createBufferSource();
  crack.buffer = buffer;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 1800;
  crack.connect(band).connect(envelope(0.8, 0.06));
  crack.start(at);
}

/** A short burst of filtered noise: the building block for the other effects. */
function burst(ctx: BaseAudioContext, at: number, length: number, frequency: number, peak: number) {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = frequency;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(peak, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  source.connect(band).connect(gain).connect(ctx.destination);
  source.start(at);
}

/** The ROASTED stamp hitting paper: a heavier, duller slap than the gavel. */
export function thump(ctx: BaseAudioContext, at: number) {
  const body = ctx.createOscillator();
  body.type = 'square';
  body.frequency.setValueAtTime(220, at);
  body.frequency.exponentialRampToValueAtTime(110, at + 0.15);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.35, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.2);
  body.connect(gain).connect(ctx.destination);
  body.start(at);
  body.stop(at + 0.22);
  burst(ctx, at, 0.14, 700, 0.9);
}

/** One beat of deliberation: two pencil taps and a little flame crackle. */
export function ponder(ctx: BaseAudioContext, at: number) {
  burst(ctx, at, 0.03, 2600, 0.35);
  burst(ctx, at + 0.22, 0.03, 2000, 0.25);
  for (let i = 0; i < 5; i++) burst(ctx, at + 0.4 + Math.random() * 0.5, 0.012, 3500 + Math.random() * 2000, 0.18);
}

let context: AudioContext | undefined;

async function play(effect: (ctx: AudioContext, now: number) => void) {
  if (!soundOn()) return;
  context ??= new AudioContext();
  // Browsers keep audio suspended until the visitor has interacted with the page.
  await context.resume();
  effect(context, context.currentTime + 0.05);
}

/** Two gavel knocks, synthesised so no audio file is needed. Silent unless enabled. */
export const gavel = () => play((ctx, now) => { knock(ctx, now); knock(ctx, now + 0.28); });

/**
 * Gavel as the mascot's swing lands, then the stamp as it hits.
 * The delays match the CSS animations. Returns a cancel function.
 */
export function verdictSounds() {
  const timers = [
    setTimeout(() => play(knock), 300),
    setTimeout(() => play(thump), 650),
  ];
  return () => timers.forEach(clearTimeout);
}

/** Loops while the court is busy. Returns a function that stops it. */
export function deliberate() {
  const beat = () => play(ponder);
  const first = setTimeout(beat, 150);
  const loop = setInterval(beat, 1100);
  return () => { clearTimeout(first); clearInterval(loop); };
}
