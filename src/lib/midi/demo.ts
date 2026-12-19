import { note } from "./smf.ts";
import { toneAt, uid, type MidiTrack, type Project } from "./types.ts";

function track(
  index: number,
  name: string,
  program: number,
  channel: number,
  volume: number,
  notes: ReturnType<typeof note>[],
): MidiTrack {
  return {
    id: uid("trk"),
    name,
    program,
    channel,
    notes,
    mute: false,
    solo: false,
    volume,
    tone: toneAt(index),
  };
}

function drums(): ReturnType<typeof note>[] {
  const notes: ReturnType<typeof note>[] = [];
  for (let bar = 0; bar < 8; bar++) {
    const b = bar * 4;
    notes.push(note(36, b, 0.18, 120));
    notes.push(note(36, b + (bar % 2 === 0 ? 2.5 : 2), 0.14, 104));
    notes.push(note(38, b + 1, 0.16, 112));
    notes.push(note(38, b + 3, 0.16, 100));
    for (let step = 0; step < 8; step++) {
      const open = step === 7;
      notes.push(note(open ? 46 : 42, b + step * 0.5, 0.1, step % 2 === 0 ? 86 : 58));
    }
  }
  return notes;
}

function bass(): ReturnType<typeof note>[] {
  const sections = [
    { root: 36, third: 3, bars: [0, 1] },
    { root: 44, third: 4, bars: [2, 3] },
    { root: 46, third: 4, bars: [4, 5] },
    { root: 43, third: 3, bars: [6, 7] },
  ];
  const notes: ReturnType<typeof note>[] = [];
  for (const section of sections) {
    for (const bar of section.bars) {
      const b = bar * 4;
      notes.push(note(section.root, b, 0.85, 114));
      notes.push(note(section.root, b + 1, 0.35, 88));
      notes.push(note(section.root + 7, b + 1.5, 0.4, 98));
      notes.push(note(section.root + section.third, b + 2.25, 0.45, 104));
      notes.push(note(section.root + 10, b + 3, 0.35, 92));
      notes.push(note(section.root + 12, b + 3.5, 0.3, 84));
    }
  }
  return notes;
}

function keys(): ReturnType<typeof note>[] {
  const chords = [
    { start: 0, tones: [60, 63, 67] },
    { start: 8, tones: [56, 60, 63] },
    { start: 16, tones: [58, 62, 65] },
    { start: 24, tones: [55, 58, 62] },
  ];
  const notes: ReturnType<typeof note>[] = [];
  for (const chord of chords) {
    for (let bar = 0; bar < 2; bar++) {
      for (const off of [0, 2]) {
        for (const pitch of chord.tones) notes.push(note(pitch, chord.start + bar * 4 + off, 1.35, 70));
      }
    }
  }
  return notes;
}

function melody(): ReturnType<typeof note>[] {
  const phrase: [number, number, number][] = [
    [67, 0, 0.5],
    [70, 0.5, 0.5],
    [72, 1, 1],
    [70, 2, 0.5],
    [67, 2.5, 0.5],
    [63, 3, 1],
    [60, 4, 0.5],
    [63, 4.5, 0.5],
    [67, 5, 1],
    [65, 6, 0.5],
    [63, 6.5, 0.5],
    [60, 7, 1],
  ];
  const shifts = [0, 3, 5, -2];
  const notes: ReturnType<typeof note>[] = [];
  shifts.forEach((shift, index) => {
    for (const [pitch, start, duration] of phrase) {
      notes.push(note(pitch + shift, start + index * 8, duration, index === 3 ? 108 : 96));
    }
  });
  notes.push(note(72, 30, 1.5, 110));
  notes.push(note(67, 31.5, 0.4, 90));
  return notes;
}

export function demoProject(): Project {
  return {
    name: "Gato Nocturno",
    bpm: 96,
    bars: 8,
    tracks: [
      track(0, "Batería", 0, 9, 0.72, drums()),
      track(1, "Bajo", 33, 0, 0.86, bass()),
      track(2, "Teclas", 4, 1, 0.52, keys()),
      track(3, "Flauta", 73, 2, 0.7, melody()),
    ],
  };
}

/** Synthetic mix so stem split can be tried without a file. 8 seconds, 120 BPM. */
export function demoMix(sampleRate = 44100): { channels: Float32Array[]; sampleRate: number } {
  const duration = 8;
  const length = Math.floor(sampleRate * duration);
  const left = new Float32Array(length);
  const right = new Float32Array(length);

  const addTone = (freq: number, amp: number, start: number, dur: number, pan: number) => {
    const a0 = Math.floor(start * sampleRate);
    const a1 = Math.min(length, Math.floor((start + dur) * sampleRate));
    const gl = Math.cos(((pan + 1) * Math.PI) / 4);
    const gr = Math.sin(((pan + 1) * Math.PI) / 4);
    for (let i = a0; i < a1; i++) {
      const t = (i - a0) / sampleRate;
      const env = Math.min(1, t / 0.02) * Math.min(1, (dur - t) / 0.08);
      const s = Math.sin(2 * Math.PI * freq * (i / sampleRate)) * amp * env;
      left[i] = (left[i] ?? 0) + s * gl;
      right[i] = (right[i] ?? 0) + s * gr;
    }
  };

  const burst = (start: number, dur: number, amp: number, low: boolean) => {
    const a0 = Math.floor(start * sampleRate);
    const a1 = Math.min(length, Math.floor((start + dur) * sampleRate));
    for (let i = a0; i < a1; i++) {
      const t = (i - a0) / sampleRate;
      const env = Math.exp(-t * (low ? 18 : 46));
      const noise = Math.random() * 2 - 1;
      const body = low ? Math.sin(2 * Math.PI * (90 - t * 400) * (i / sampleRate)) * 0.8 : 0;
      const s = (noise * (low ? 0.25 : 0.55) + body) * amp * env;
      left[i] = (left[i] ?? 0) + s;
      right[i] = (right[i] ?? 0) + s * (low ? 1 : 0.92);
    }
  };

  addTone(65.41, 0.28, 0, duration, 0);
  addTone(98.0, 0.12, 4, 4, 0);
  const melody = [392, 466.16, 523.25, 466.16, 392, 349.23, 311.13, 392];
  melody.forEach((freq, i) => addTone(freq, 0.16, i, 0.82, 0));
  addTone(311.13, 0.11, 0, duration, -0.9);
  addTone(392.0, 0.11, 0, duration, 0.9);
  addTone(466.16, 0.06, 0, duration, 0.45);

  for (let step = 0; step < 16; step++) {
    const t = step * 0.5;
    if (step % 4 === 0) burst(t, 0.22, 0.85, true);
    else if (step % 4 === 2) burst(t, 0.16, 0.55, false);
    else burst(t, 0.05, 0.28, false);
  }

  return { channels: [left, right], sampleRate };
}
