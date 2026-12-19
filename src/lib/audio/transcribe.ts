import { fft, hann } from "./fft.ts";
import { uid, type MidiNote } from "../midi/types.ts";

const N = 2048;
const WINDOW = hann(N);

export type TranscribeMode = "mono" | "poly" | "drums";

function downsampleMono(channels: Float32Array[], sampleRate: number, target = 22050): Float32Array {
  const length = channels[0]?.length ?? 0;
  const count = Math.max(1, channels.length);
  const mono = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    let sum = 0;
    for (let c = 0; c < count; c++) sum += channels[c]?.[i] ?? 0;
    mono[i] = sum / count;
  }
  if (Math.abs(sampleRate - target) < 1) return mono;
  const ratio = sampleRate / target;
  const outLen = Math.max(1, Math.floor(length / ratio));
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    const a = Math.floor(i * ratio);
    const b = Math.min(length, Math.floor((i + 1) * ratio));
    let acc = 0;
    for (let j = a; j < b; j++) acc += mono[j] ?? 0;
    out[i] = acc / Math.max(1, b - a);
  }
  return out;
}

function hzToMidi(freq: number): number {
  return Math.round(69 + 12 * Math.log2(freq / 440));
}

function detectPitch(frame: Float32Array, sampleRate: number, minHz: number, maxHz: number): { midi: number; conf: number } | null {
  const re = new Float32Array(N);
  const im = new Float32Array(N);
  let rms = 0;
  for (let i = 0; i < N; i++) {
    const s = (frame[i] ?? 0) * (WINDOW[i] ?? 0);
    re[i] = s;
    rms += s * s;
  }
  rms = Math.sqrt(rms / N);
  if (rms < 0.01) return null;
  fft(re, im, false);
  for (let i = 0; i < N; i++) {
    const p = (re[i] ?? 0) ** 2 + (im[i] ?? 0) ** 2;
    re[i] = p;
    im[i] = 0;
  }
  fft(re, im, true);
  const ac0 = re[0] ?? 0;
  if (ac0 < 1e-8) return null;
  const minLag = Math.max(2, Math.floor(sampleRate / maxHz));
  const maxLag = Math.min(N / 2 - 2, Math.ceil(sampleRate / minHz));
  let bestLag = -1;
  let best = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    const v = re[lag] ?? 0;
    if (v > best && v >= (re[lag - 1] ?? 0) && v >= (re[lag + 1] ?? 0)) {
      best = v;
      bestLag = lag;
    }
  }
  const conf = best / ac0;
  if (bestLag < 0 || conf < 0.42) return null;
  const midi = hzToMidi(sampleRate / bestLag);
  if (midi < 24 || midi > 108) return null;
  return { midi, conf };
}

function quantize(value: number, grid: number | null): number {
  if (!grid || grid <= 0) return value;
  return Math.max(0, Math.round(value / grid) * grid);
}

function toNotes(
  segments: { midi: number; start: number; end: number; vel: number }[],
  bpm: number,
  grid: number | null,
): MidiNote[] {
  const spb = 60 / bpm;
  const notes: MidiNote[] = [];
  for (const seg of segments) {
    const durSec = seg.end - seg.start;
    if (durSec < 0.07) continue;
    const start = quantize(seg.start / spb, grid);
    const duration = Math.max(grid ?? 0.125, quantize(durSec / spb, grid) || grid || 0.25);
    notes.push({
      id: uid("n"),
      pitch: seg.midi,
      start,
      duration,
      velocity: Math.max(1, Math.min(127, Math.round(seg.vel))),
    });
  }
  notes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
  return notes.slice(0, 2400);
}

export async function transcribeFloat(
  channels: Float32Array[],
  sampleRate: number,
  mode: TranscribeMode,
  bpm: number,
  grid: number | null,
  onProgress?: (progress: number, label: string) => void,
): Promise<MidiNote[]> {
  const targetRate = 22050;
  const mono = downsampleMono(channels, sampleRate, targetRate);
  const hop = mode === "drums" ? 256 : 512;
  const frames = Math.max(1, Math.floor((mono.length - N) / hop));
  onProgress?.(0.1, "Transcribiendo notas…");

  if (mode === "drums") return transcribeDrums(mono, targetRate, hop, frames, bpm, grid, onProgress);
  if (mode === "poly") return transcribePoly(mono, targetRate, hop, frames, bpm, grid, onProgress);

  const minHz = mode === "mono" ? 70 : 80;
  const maxHz = 1100;
  const segments: { midi: number; start: number; end: number; vel: number }[] = [];
  let current: { midi: number; start: number; end: number; vel: number; misses: number } | null = null;
  const frame = new Float32Array(N);

  for (let f = 0; f < frames; f++) {
    if (f % 80 === 0) {
      onProgress?.(0.1 + 0.85 * (f / frames), "Transcribiendo notas…");
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    const start = f * hop;
    let rms = 0;
    for (let i = 0; i < N; i++) {
      const s = mono[start + i] ?? 0;
      frame[i] = s;
      rms += s * s;
    }
    rms = Math.sqrt(rms / N);
    const found = detectPitch(frame, targetRate, minHz, maxHz);
    const time = start / targetRate;
    const vel = Math.max(36, Math.min(120, Math.round(40 + rms * 420)));
    if (current && found && found.midi === current.midi) {
      current.end = time + hop / targetRate;
      current.vel = Math.max(current.vel, vel);
      current.misses = 0;
    } else if (current && current.misses < 2 && (!found || Math.abs(found.midi - current.midi) <= 0)) {
      current.misses += 1;
      current.end = time;
    } else {
      if (current) segments.push(current);
      current = found ? { midi: found.midi, start: time, end: time + hop / targetRate, vel, misses: 0 } : null;
    }
  }
  if (current) segments.push(current);
  onProgress?.(1, "Notas listas");
  return toNotes(segments, bpm, grid);
}

function transcribePoly(
  mono: Float32Array,
  sampleRate: number,
  hop: number,
  frames: number,
  bpm: number,
  grid: number | null,
  onProgress?: (progress: number, label: string) => void,
): Promise<MidiNote[]> {
  const active = new Map<number, { start: number; end: number; vel: number; misses: number }>();
  const segments: { midi: number; start: number; end: number; vel: number }[] = [];
  const re = new Float32Array(N);
  const im = new Float32Array(N);
  const bins = N / 2;

  const flush = (midi: number, item: { start: number; end: number; vel: number }) => {
    segments.push({ midi, start: item.start, end: item.end, vel: item.vel });
  };

  return (async () => {
    for (let f = 0; f < frames; f++) {
      if (f % 40 === 0) {
        onProgress?.(0.1 + 0.85 * (f / frames), "Buscando acordes…");
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const start = f * hop;
      re.fill(0);
      im.fill(0);
      let rms = 0;
      for (let i = 0; i < N; i++) {
        const s = (mono[start + i] ?? 0) * (WINDOW[i] ?? 0);
        re[i] = s;
        rms += s * s;
      }
      rms = Math.sqrt(rms / N);
      const time = start / sampleRate;
      const present = new Set<number>();
      if (rms > 0.012) {
        fft(re, im, false);
        const peaks: { freq: number; mag: number }[] = [];
        for (let k = 2; k < bins - 1; k++) {
          const mag = Math.hypot(re[k] ?? 0, im[k] ?? 0);
          const prev = Math.hypot(re[k - 1] ?? 0, im[k - 1] ?? 0);
          const next = Math.hypot(re[k + 1] ?? 0, im[k + 1] ?? 0);
          if (mag > prev && mag >= next && mag > rms * N * 0.08) {
            peaks.push({ freq: (k * sampleRate) / N, mag });
          }
        }
        peaks.sort((a, b) => b.mag - a.mag);
        const chosen: { freq: number; mag: number }[] = [];
        for (const peak of peaks) {
          if (chosen.length >= 4) break;
          if (peak.freq < 70 || peak.freq > 1800) continue;
          const harmonic = chosen.some((c) => {
            const ratio = peak.freq / c.freq;
            const nearest = Math.round(ratio);
            return nearest >= 2 && nearest <= 6 && Math.abs(ratio - nearest) < 0.045 && peak.mag < c.mag * 1.6;
          });
          if (!harmonic) chosen.push(peak);
        }
        for (const peak of chosen) {
          const midi = hzToMidi(peak.freq);
          if (midi >= 36 && midi <= 96) present.add(midi);
        }
      }
      const vel = Math.max(40, Math.min(118, Math.round(42 + rms * 380)));
      for (const midi of present) {
        const item = active.get(midi);
        if (item) {
          item.end = time + hop / sampleRate;
          item.vel = Math.max(item.vel, vel);
          item.misses = 0;
        } else {
          active.set(midi, { start: time, end: time + hop / sampleRate, vel, misses: 0 });
        }
      }
      for (const [midi, item] of active) {
        if (present.has(midi)) continue;
        item.misses += 1;
        if (item.misses > 2) {
          flush(midi, item);
          active.delete(midi);
        }
      }
    }
    for (const [midi, item] of active) flush(midi, item);
    onProgress?.(1, "Notas listas");
    return toNotes(segments, bpm, grid);
  })();
}

function transcribeDrums(
  mono: Float32Array,
  sampleRate: number,
  hop: number,
  frames: number,
  bpm: number,
  grid: number | null,
  onProgress?: (progress: number, label: string) => void,
): Promise<MidiNote[]> {
  const re = new Float32Array(N);
  const im = new Float32Array(N);
  const flux: number[] = [];
  let prev = new Float32Array(N / 2);
  return (async () => {
    for (let f = 0; f < frames; f++) {
      if (f % 60 === 0) {
        onProgress?.(0.1 + 0.7 * (f / frames), "Detectando golpes…");
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      const start = f * hop;
      re.fill(0);
      im.fill(0);
      for (let i = 0; i < N; i++) re[i] = (mono[start + i] ?? 0) * (WINDOW[i] ?? 0);
      fft(re, im, false);
      let sum = 0;
      const mag = new Float32Array(N / 2);
      for (let k = 0; k < mag.length; k++) {
        mag[k] = Math.hypot(re[k] ?? 0, im[k] ?? 0);
        sum += Math.max(0, (mag[k] ?? 0) - (prev[k] ?? 0));
      }
      prev = mag;
      flux.push(sum);
    }
    let mean = 0;
    for (const v of flux) mean += v;
    mean /= Math.max(1, flux.length);
    const notes: { midi: number; start: number; end: number; vel: number }[] = [];
    let last = -1;
    for (let f = 2; f < flux.length - 1; f++) {
      const v = flux[f] ?? 0;
      if (v < mean * 1.35) continue;
      if (v < (flux[f - 1] ?? 0) || v < (flux[f + 1] ?? 0)) continue;
      const time = (f * hop) / sampleRate;
      if (last >= 0 && time - last < 0.07) continue;
      last = time;
      const start = f * hop;
      re.fill(0);
      im.fill(0);
      for (let i = 0; i < N; i++) re[i] = mono[start + i] ?? 0;
      fft(re, im, false);
      let low = 0;
      let mid = 0;
      let high = 0;
      for (let k = 1; k < N / 2; k++) {
        const freq = (k * sampleRate) / N;
        const e = (re[k] ?? 0) ** 2 + (im[k] ?? 0) ** 2;
        if (freq < 160) low += e;
        else if (freq < 2800) mid += e;
        else high += e;
      }
      let midi = 38;
      if (low > mid * 0.8 && low > high) midi = 36;
      else if (high > mid * 0.9 && high > low * 1.2) midi = 42;
      const vel = Math.max(48, Math.min(124, Math.round(50 + (v / (mean + 1e-6)) * 18)));
      notes.push({ midi, start: time, end: time + 0.12, vel });
    }
    onProgress?.(1, "Golpes listos");
    return toNotes(notes, bpm, grid);
  })();
}

export function detectBpm(channels: Float32Array[], sampleRate: number): number {
  const mono = downsampleMono(channels, sampleRate, 11025);
  const sr = 11025;
  const hop = Math.floor(sr / 100);
  const env: number[] = [];
  let prev = 0;
  for (let i = 0; i + hop < mono.length; i += hop) {
    let e = 0;
    for (let j = 0; j < hop; j += 2) e += (mono[i + j] ?? 0) ** 2;
    e = Math.sqrt(e / hop);
    env.push(Math.max(0, e - prev));
    prev = e * 0.8 + prev * 0.2;
  }
  const minLag = Math.round((100 * 60) / 180);
  const maxLag = Math.round((100 * 60) / 70);
  let bestLag = minLag;
  let best = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let acc = 0;
    for (let i = 0; i + lag < env.length; i++) acc += (env[i] ?? 0) * (env[i + lag] ?? 0);
    if (acc > best) {
      best = acc;
      bestLag = lag;
    }
  }
  const bpm = Math.round(60 / (bestLag / 100));
  return Math.max(70, Math.min(180, bpm));
}
