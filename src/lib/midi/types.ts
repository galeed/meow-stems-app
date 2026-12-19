export type Tone = "ginger" | "phosphor" | "ivory" | "clay";

export type MidiNote = {
  id: string;
  pitch: number;
  start: number;
  duration: number;
  velocity: number;
};

export type MidiTrack = {
  id: string;
  name: string;
  program: number;
  channel: number;
  notes: MidiNote[];
  mute: boolean;
  solo: boolean;
  volume: number;
  tone: Tone;
};

export type Project = {
  name: string;
  bpm: number;
  bars: number;
  tracks: MidiTrack[];
};

export type StemId = "vocals" | "drums" | "bass" | "other";

export const STEM_ORDER: StemId[] = ["vocals", "drums", "bass", "other"];

export const STEM_LABEL: Record<StemId, string> = {
  vocals: "Voces",
  drums: "Batería",
  bass: "Bajo",
  other: "Otros",
};

const TONES: Tone[] = ["ginger", "phosphor", "ivory", "clay"];

let seq = 0;

export function uid(prefix = "id"): string {
  seq += 1;
  return `${prefix}-${seq.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function toneAt(index: number): Tone {
  return TONES[index % TONES.length] ?? "ginger";
}

export function songBeats(bars: number): number {
  return Math.max(1, bars) * 4;
}

export function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}
