import { fft, hann } from "./fft.ts";
import type { StemId } from "../midi/types.ts";

const N = 2048;
const WINDOW = hann(N);

export type StemChannels = Record<StemId, Float32Array[]>;

export type SeparateOptions = {
  onProgress?: (progress: number, label: string) => void;
  shouldCancel?: () => boolean;
  maxSeconds?: number;
};

function medianSorted(values: Float64Array, count: number): number {
  for (let i = 1; i < count; i++) {
    const v = values[i] ?? 0;
    let j = i - 1;
    while (j >= 0 && (values[j] ?? 0) > v) {
      values[j + 1] = values[j] ?? 0;
      j -= 1;
    }
    values[j + 1] = v;
  }
  return values[count >> 1] ?? 0;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

function vocalWeight(freq: number): number {
  const inLo = smoothstep(180, 340, freq);
  const inHi = 1 - smoothstep(4200, 7600, freq);
  return inLo * inHi;
}

function bassWeight(freq: number): number {
  return 1 - smoothstep(110, 260, freq);
}

async function yieldNow(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Spectral stem split:
 * harmonic vs percussive (median HPSS), then bass / centered vocal band / residual.
 * Summing the four stems reconstructs the source (residual takes whatever the masks leave).
 */
export async function separateFloat(
  input: Float32Array[],
  sampleRate: number,
  options: SeparateOptions = {},
): Promise<{ stems: StemChannels; sampleRate: number; trimmed: boolean }> {
  const report = options.onProgress ?? (() => undefined);
  const cancel = options.shouldCancel ?? (() => false);
  const maxSeconds = options.maxSeconds ?? 180;
  const full = Math.max(1, input[0]?.length ?? 1);
  const cap = Math.min(full, Math.floor(maxSeconds * sampleRate));
  const trimmed = cap < full;
  const channels = input.map((ch) => ch.subarray(0, cap));
  const length = cap;
  const count = Math.max(1, channels.length);
  const hop = length > sampleRate * 75 ? 1024 : 512;
  const frames = Math.max(1, Math.floor((length - N) / hop) + 1);
  const bins = N / 2 + 1;
  const mag = new Float32Array(frames * bins);
  const center = new Float32Array(frames);
  const re = new Float32Array(N);
  const im = new Float32Array(N);

  report(0.04, "Leyendo el espectro…");
  for (let f = 0; f < frames; f++) {
    if (f % 48 === 0) {
      if (cancel()) throw new Error("Cancelado");
      report(0.04 + 0.28 * (f / frames), "Leyendo el espectro…");
      await yieldNow();
    }
    const start = f * hop;
    re.fill(0);
    im.fill(0);
    let midE = 0;
    let sideE = 0;
    const left = channels[0]!;
    const right = channels[Math.min(1, count - 1)] ?? left;
    for (let i = 0; i < N; i++) {
      const at = start + i;
      const l = at < length ? (left[at] ?? 0) : 0;
      const r = at < length ? (right[at] ?? 0) : 0;
      const mid = (l + r) * 0.5;
      const side = (l - r) * 0.5;
      midE += mid * mid;
      sideE += side * side;
      re[i] = mid * (WINDOW[i] ?? 0);
    }
    center[f] = midE / (midE + sideE + 1e-9);
    fft(re, im, false);
    for (let k = 0; k < bins; k++) mag[f * bins + k] = Math.hypot(re[k] ?? 0, im[k] ?? 0);
  }

  const harm = new Float32Array(mag.length);
  const perc = new Float32Array(mag.length);
  const scratch = new Float64Array(19);
  const radiusT = 8;
  const radiusF = 8;

  report(0.34, "Separando armónicos y golpes…");
  for (let k = 0; k < bins; k++) {
    if (k % 32 === 0) {
      if (cancel()) throw new Error("Cancelado");
      report(0.34 + 0.16 * (k / bins), "Separando armónicos y golpes…");
      await yieldNow();
    }
    for (let f = 0; f < frames; f++) {
      let n = 0;
      for (let o = -radiusT; o <= radiusT; o++) {
        const ff = Math.min(frames - 1, Math.max(0, f + o));
        scratch[n] = mag[ff * bins + k] ?? 0;
        n += 1;
      }
      harm[f * bins + k] = medianSorted(scratch, n);
    }
  }
  for (let f = 0; f < frames; f++) {
    if (f % 40 === 0) {
      if (cancel()) throw new Error("Cancelado");
      report(0.5 + 0.12 * (f / frames), "Separando armónicos y golpes…");
      await yieldNow();
    }
    for (let k = 0; k < bins; k++) {
      let n = 0;
      for (let o = -radiusF; o <= radiusF; o++) {
        const kk = Math.min(bins - 1, Math.max(0, k + o));
        scratch[n] = mag[f * bins + kk] ?? 0;
        n += 1;
      }
      perc[f * bins + k] = medianSorted(scratch, n);
    }
  }

  const freqV = new Float32Array(bins);
  const freqB = new Float32Array(bins);
  for (let k = 0; k < bins; k++) {
    const freq = (k * sampleRate) / N;
    freqV[k] = vocalWeight(freq);
    freqB[k] = bassWeight(freq);
  }

  const out: StemChannels = {
    vocals: channels.map(() => new Float32Array(length)),
    drums: channels.map(() => new Float32Array(length)),
    bass: channels.map(() => new Float32Array(length)),
    other: channels.map(() => new Float32Array(length)),
  };
  const norm = new Float32Array(length);
  const frame = new Float32Array(N);
  const maskV = new Float32Array(bins);
  const maskB = new Float32Array(bins);
  const maskD = new Float32Array(bins);
  const smoothV = new Float32Array(bins);
  const smoothB = new Float32Array(bins);

  const stemsToRender: StemId[] = ["vocals", "bass", "drums"];
  for (let s = 0; s < stemsToRender.length; s++) {
    const id = stemsToRender[s]!;
    smoothV.fill(0);
    smoothB.fill(0);
    norm.fill(0);
    for (let c = 0; c < count; c++) {
      const dest = out[id][c]!;
      dest.fill(0);
      smoothV.fill(0);
      smoothB.fill(0);
      const src = channels[c] ?? channels[0]!;
      for (let f = 0; f < frames; f++) {
        if (f % 36 === 0) {
          if (cancel()) throw new Error("Cancelado");
          const base = 0.64 + 0.28 * ((s + f / frames) / stemsToRender.length);
          report(base, "Reconstruyendo voces, bajo y batería…");
          await yieldNow();
        }
        const start = f * hop;
        re.fill(0);
        im.fill(0);
        for (let i = 0; i < N; i++) {
          const at = start + i;
          frame[i] = at < length ? (src[at] ?? 0) : 0;
          re[i] = (frame[i] ?? 0) * (WINDOW[i] ?? 0);
        }
        fft(re, im, false);
        const cW = Math.pow(center[f] ?? 0, 1.35);
        for (let k = 0; k < bins; k++) {
          const h = harm[f * bins + k] ?? 0;
          const p = perc[f * bins + k] ?? 0;
          const hp = (h * h) / (h * h + p * p + 1e-8);
          const pp = 1 - hp;
          const v = hp * (freqV[k] ?? 0) * (0.25 + 0.75 * cW);
          const b = hp * (freqB[k] ?? 0) * (0.45 + 0.55 * (center[f] ?? 0));
          const d = pp * (0.35 + 0.65 * (1 - (freqB[k] ?? 0) * 0.45));
          smoothV[k] = (smoothV[k] ?? 0) * 0.55 + v * 0.45;
          smoothB[k] = (smoothB[k] ?? 0) * 0.55 + b * 0.45;
          maskV[k] = smoothV[k] ?? 0;
          maskB[k] = smoothB[k] ?? 0;
          maskD[k] = d;
          const sum = (maskV[k] ?? 0) + (maskB[k] ?? 0) + (maskD[k] ?? 0);
          if (sum > 0.92) {
            const scale = 0.92 / sum;
            maskV[k] = (maskV[k] ?? 0) * scale;
            maskB[k] = (maskB[k] ?? 0) * scale;
            maskD[k] = (maskD[k] ?? 0) * scale;
          }
        }
        const chosen = id === "vocals" ? maskV : id === "bass" ? maskB : maskD;
        for (let k = 0; k < bins; k++) {
          const m = chosen[k] ?? 0;
          re[k] = (re[k] ?? 0) * m;
          im[k] = (im[k] ?? 0) * m;
          if (k > 0 && k < N / 2) {
            re[N - k] = (re[N - k] ?? 0) * m;
            im[N - k] = (im[N - k] ?? 0) * m;
          }
        }
        fft(re, im, true);
        for (let i = 0; i < N; i++) {
          const at = start + i;
          if (at >= length) break;
          const w = WINDOW[i] ?? 0;
          dest[at] = (dest[at] ?? 0) + (re[i] ?? 0) * w;
          if (c === 0) norm[at] = (norm[at] ?? 0) + w * w;
        }
      }
      for (let i = 0; i < length; i++) {
        const nrm = norm[i] ?? 0;
        if (nrm > 1e-6) dest[i] = (dest[i] ?? 0) / nrm;
      }
    }
  }

  for (let c = 0; c < count; c++) {
    const src = channels[c] ?? channels[0]!;
    const other = out.other[c]!;
    const vocals = out.vocals[c]!;
    const bass = out.bass[c]!;
    const drums = out.drums[c]!;
    for (let i = 0; i < length; i++) {
      const sample = (src[i] ?? 0) - (vocals[i] ?? 0) - (bass[i] ?? 0) - (drums[i] ?? 0);
      other[i] = Number.isFinite(sample) ? sample : 0;
      vocals[i] = clampSample(vocals[i] ?? 0);
      bass[i] = clampSample(bass[i] ?? 0);
      drums[i] = clampSample(drums[i] ?? 0);
      other[i] = clampSample(other[i] ?? 0);
    }
  }

  report(1, "Stems listos");
  return { stems: out, sampleRate, trimmed };
}

function clampSample(sample: number): number {
  if (!Number.isFinite(sample)) return 0;
  return Math.max(-1, Math.min(1, sample));
}

export function peakNormalize(channels: Float32Array[], target = 0.89): Float32Array[] {
  let peak = 0;
  for (const ch of channels) {
    for (let i = 0; i < ch.length; i++) peak = Math.max(peak, Math.abs(ch[i] ?? 0));
  }
  if (peak < 1e-5) return channels;
  const gain = target / peak;
  return channels.map((ch) => {
    const out = new Float32Array(ch.length);
    for (let i = 0; i < ch.length; i++) out[i] = (ch[i] ?? 0) * gain;
    return out;
  });
}

export function mixPeaks(channels: Float32Array[], buckets = 160): number[] {
  const length = channels[0]?.length ?? 0;
  if (length === 0) return [];
  const size = Math.max(1, Math.floor(length / buckets));
  const peaks: number[] = [];
  for (let b = 0; b < buckets; b++) {
    const start = b * size;
    const end = Math.min(length, start + size);
    let peak = 0;
    for (let i = start; i < end; i += 4) {
      for (const ch of channels) peak = Math.max(peak, Math.abs(ch[i] ?? 0));
    }
    peaks.push(peak);
  }
  return peaks;
}
