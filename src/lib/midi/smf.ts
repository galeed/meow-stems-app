import { GM_PROGRAMS } from "./gm.ts";
import { songBeats, toneAt, uid, type MidiNote, type MidiTrack, type Project } from "./types.ts";

const PPQ = 480;

function readVarLen(data: Uint8Array, index: number): { value: number; index: number } {
  let value = 0;
  let b = 0;
  let i = index;
  do {
    if (i >= data.length) break;
    b = data[i] ?? 0;
    i += 1;
    value = (value << 7) | (b & 0x7f);
  } while (b & 0x80);
  return { value, index: i };
}

function writeVarLen(value: number): number[] {
  let n = Math.max(0, Math.floor(value));
  const bytes = [n & 0x7f];
  n >>= 7;
  while (n > 0) {
    bytes.unshift((n & 0x7f) | 0x80);
    n >>= 7;
  }
  return bytes;
}

type RawNote = { pitch: number; start: number; duration: number; velocity: number; channel: number };

function parseTrack(data: Uint8Array, ppq: number): {
  notes: RawNote[];
  name: string;
  programs: number[];
  tempo?: number;
} {
  let i = 0;
  let tick = 0;
  let status = 0;
  const programs = Array.from({ length: 16 }, () => 0);
  const open = new Map<string, { tick: number; vel: number }[]>();
  const notes: RawNote[] = [];
  let name = "";
  let tempo: number | undefined;

  const close = (channel: number, pitch: number, at: number) => {
    const key = `${channel}:${pitch}`;
    const stack = open.get(key);
    const first = stack?.shift();
    if (!first) return;
    const beats = Math.max(1 / 64, (at - first.tick) / ppq);
    notes.push({
      pitch,
      start: first.tick / ppq,
      duration: beats,
      velocity: first.vel,
      channel,
    });
  };

  while (i < data.length) {
    const delta = readVarLen(data, i);
    i = delta.index;
    tick += delta.value;
    if (i >= data.length) break;
    let byte = data[i] ?? 0;
    if (byte & 0x80) {
      status = byte;
      i += 1;
    } else {
      byte = status;
    }
    if (byte === 0xff) {
      const type = data[i] ?? 0;
      i += 1;
      const len = readVarLen(data, i);
      i = len.index;
      const payload = data.subarray(i, i + len.value);
      i += len.value;
      if (type === 0x2f) break;
      if (type === 0x03) name = new TextDecoder().decode(payload);
      if (type === 0x51 && payload.length >= 3) {
        tempo = ((payload[0] ?? 0) << 16) | ((payload[1] ?? 0) << 8) | (payload[2] ?? 0);
      }
      continue;
    }
    if (byte === 0xf0 || byte === 0xf7) {
      const len = readVarLen(data, i);
      i = len.index + len.value;
      continue;
    }
    const kind = byte & 0xf0;
    const channel = byte & 0x0f;
    const needsOne = kind === 0xc0 || kind === 0xd0;
    const d1 = data[i] ?? 0;
    i += 1;
    const d2 = needsOne ? 0 : (data[i] ?? 0);
    if (!needsOne) i += 1;
    if (kind === 0xc0) programs[channel] = d1;
    else if (kind === 0x90 && d2 > 0) {
      const key = `${channel}:${d1}`;
      const stack = open.get(key) ?? [];
      stack.push({ tick, vel: d2 });
      open.set(key, stack);
    } else if (kind === 0x80 || (kind === 0x90 && d2 === 0)) {
      close(channel, d1, tick);
    }
  }

  for (const [key, stack] of open) {
    const [channelText, pitchText] = key.split(":");
    const channel = Number(channelText);
    const pitch = Number(pitchText);
    for (const item of stack) close(channel, pitch, item.tick + ppq);
  }

  const channel = notes[0]?.channel ?? 0;
  return { notes, name, programs, tempo };
}

export function parseMidi(data: Uint8Array): Project {
  if (data.length < 14 || String.fromCharCode(data[0]!, data[1]!, data[2]!, data[3]!) !== "MThd") {
    throw new Error("Ese archivo no parece un MIDI estándar.");
  }
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const format = view.getUint16(8);
  const trackCount = view.getUint16(10);
  let division = view.getUint16(12);
  if (division & 0x8000) division = 480;
  const ppq = division || 480;
  let offset = 14;
  const chunks: Uint8Array[] = [];
  for (let t = 0; t < trackCount && offset + 8 <= data.length; t++) {
    const id = String.fromCharCode(data[offset]!, data[offset + 1]!, data[offset + 2]!, data[offset + 3]!);
    const length = view.getUint32(offset + 4);
    const body = data.subarray(offset + 8, offset + 8 + length);
    if (id === "MTrk") chunks.push(body);
    offset += 8 + length;
  }

  const parsed = chunks.map((chunk) => parseTrack(chunk, ppq));
  const tempoEventUs = parsed.find((p) => p.tempo)?.tempo ?? 500000;
  const bpm = Math.round(Math.min(240, Math.max(40, 60_000_000 / tempoEventUs)));
  let tracks: MidiTrack[] = [];

  if (format === 0 && parsed[0]) {
    const byChannel = new Map<number, RawNote[]>();
    for (const note of parsed[0].notes) {
      const list = byChannel.get(note.channel) ?? [];
      list.push(note);
      byChannel.set(note.channel, list);
    }
    let index = 0;
    for (const [channel, notes] of byChannel) {
      const name = channel === 9 ? "Batería" : `Canal ${channel + 1}`;
      tracks.push(toTrack(name, channel, parsed[0].programs[channel] ?? 0, notes, index));
      index += 1;
    }
  } else {
    parsed.forEach((track) => {
      if (track.notes.length === 0) return;
      const channel = track.notes[0]?.channel ?? 0;
      const name = track.name.trim() || (channel === 9 ? "Batería" : `Pista ${tracks.length + 1}`);
      tracks.push(toTrack(name, channel, track.programs[channel] ?? 0, track.notes, tracks.length));
    });
  }

  if (tracks.length === 0) {
    tracks = [toTrack("Pista 1", 0, 0, [], 0)];
  }
  let end = 8;
  for (const track of tracks) {
    for (const note of track.notes) end = Math.max(end, note.start + note.duration);
  }
  return {
    name: "MIDI importado",
    bpm,
    bars: Math.max(4, Math.ceil(end / 4)),
    tracks,
  };
}

function toTrack(name: string, channel: number, program: number, notes: RawNote[], index: number): MidiTrack {
  return {
    id: uid("trk"),
    name,
    program: channel === 9 ? 0 : program & 127,
    channel,
    mute: false,
    solo: false,
    volume: 0.82,
    tone: toneAt(index),
    notes: notes.map((note) => ({
      id: uid("n"),
      pitch: note.pitch & 127,
      start: Math.max(0, note.start),
      duration: Math.max(1 / 32, note.duration),
      velocity: Math.max(1, Math.min(127, note.velocity)),
    })),
  };
}

type Ev = { tick: number; order: number; data: number[] };

function encodeTrack(events: Ev[]): Uint8Array {
  const sorted = [...events].sort((a, b) => a.tick - b.tick || a.order - b.order);
  const bytes: number[] = [];
  let last = 0;
  for (const event of sorted) {
    const tick = Math.max(last, event.tick);
    bytes.push(...writeVarLen(tick - last), ...event.data);
    last = tick;
  }
  bytes.push(0, 0xff, 0x2f, 0);
  const body = new Uint8Array(bytes);
  const out = new Uint8Array(8 + body.length);
  out.set([0x4d, 0x54, 0x72, 0x6b], 0);
  new DataView(out.buffer).setUint32(4, body.length);
  out.set(body, 8);
  return out;
}

function textMeta(type: number, text: string): number[] {
  const bytes = Array.from(new TextEncoder().encode(text));
  return [0xff, type, ...writeVarLen(bytes.length), ...bytes];
}

function tempoEvent(bpm: number): number[] {
  const us = Math.max(1, Math.round(60_000_000 / bpm));
  return [0xff, 0x51, 0x03, (us >> 16) & 0xff, (us >> 8) & 0xff, us & 0xff];
}

function noteEvents(track: MidiTrack): Ev[] {
  const events: Ev[] = [];
  const channel = track.channel & 15;
  if (channel !== 9) {
    events.push({ tick: 0, order: 1, data: [0xc0 | channel, track.program & 127] });
  }
  for (const note of track.notes) {
    const on = Math.max(0, Math.round(note.start * PPQ));
    const off = Math.max(on + 1, Math.round((note.start + note.duration) * PPQ));
    const vel = Math.max(1, Math.min(127, Math.round(note.velocity)));
    events.push({ tick: on, order: 3, data: [0x90 | channel, note.pitch & 127, vel] });
    events.push({ tick: off, order: 2, data: [0x80 | channel, note.pitch & 127, 0] });
  }
  return events;
}

function header(format: number, tracks: number): Uint8Array {
  const out = new Uint8Array(14);
  const view = new DataView(out.buffer);
  out.set([0x4d, 0x54, 0x68, 0x64], 0);
  view.setUint32(4, 6);
  view.setUint16(8, format);
  view.setUint16(10, tracks);
  view.setUint16(12, PPQ);
  return out;
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

export function writeMidi(project: Project, mode: "multi" | "single", onlyId?: string): Uint8Array {
  const source = onlyId ? project.tracks.filter((track) => track.id === onlyId) : project.tracks;
  const tracks = source.length > 0 ? source : project.tracks.slice(0, 1);
  if (mode === "single") {
    const events: Ev[] = [
      { tick: 0, order: 0, data: tempoEvent(project.bpm) },
      { tick: 0, order: 0, data: textMeta(0x03, project.name || "Meow Stems") },
    ];
    for (const track of tracks) events.push(...noteEvents(track));
    return concat([header(0, 1), encodeTrack(events)]);
  }
  const tempo = encodeTrack([
    { tick: 0, order: 0, data: textMeta(0x03, "Tempo") },
    { tick: 0, order: 0, data: tempoEvent(project.bpm) },
  ]);
  const bodies = tracks.map((track) =>
    encodeTrack([{ tick: 0, order: 0, data: textMeta(0x03, track.name) }, ...noteEvents(track)]),
  );
  return concat([header(1, bodies.length + 1), tempo, ...bodies]);
}

export function emptyTrack(index: number, name?: string): MidiTrack {
  let channel = index;
  if (channel >= 9) channel += 1;
  return {
    id: uid("trk"),
    name: name ?? `Pista ${index + 1}`,
    program: 0,
    channel: channel & 15,
    notes: [],
    mute: false,
    solo: false,
    volume: 0.84,
    tone: toneAt(index),
  };
}

export function projectEndBeats(project: Pick<Project, "tracks" | "bars">): number {
  let end = songBeats(project.bars);
  for (const track of project.tracks) {
    for (const note of track.notes) end = Math.max(end, note.start + note.duration);
  }
  return end;
}

export function describeProgram(program: number): string {
  return GM_PROGRAMS[program & 127] ?? "Piano";
}

export function note(pitch: number, start: number, duration: number, velocity = 100): MidiNote {
  return {
    id: uid("n"),
    pitch,
    start,
    duration,
    velocity,
  };
}
