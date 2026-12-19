import { triggerVoice } from "@/lib/audio/synth";
import { songBeats, type MidiTrack, type Project } from "@/lib/midi/types";

export type EngineSnapshot = { playing: boolean; beat: number };

function audible(tracks: MidiTrack[]): MidiTrack[] {
  const solo = tracks.some((track) => track.solo);
  return tracks.filter((track) => !track.mute && (!solo || track.solo));
}

class Engine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  analyser: AnalyserNode | null = null;
  private trackGains = new Map<string, GainNode>();
  private nodes: AudioScheduledSourceNode[] = [];
  private listeners = new Set<(snap: EngineSnapshot) => void>();
  private raf = 0;
  private t0 = 0;
  private fromBeat = 0;
  private bpm = 120;
  private song = 16;
  private loop = false;
  playing = false;
  beat = 0;

  subscribe(listener: (snap: EngineSnapshot) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    const snap = { playing: this.playing, beat: this.beat };
    for (const listener of this.listeners) listener(snap);
  }

  context(): AudioContext {
    if (typeof window === "undefined") throw new Error("El audio vive en el navegador.");
    if (!this.ctx) {
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 2.8;
      comp.attack.value = 0.006;
      comp.release.value = 0.18;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      master.connect(comp);
      comp.connect(analyser);
      analyser.connect(ctx.destination);
      this.ctx = ctx;
      this.master = master;
      this.analyser = analyser;
    }
    return this.ctx;
  }

  async resume(): Promise<void> {
    const ctx = this.context();
    if (ctx.state === "suspended") await ctx.resume();
  }

  stop(): void {
    this.playing = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    const ctx = this.ctx;
    if (ctx) {
      const t = ctx.currentTime;
      for (const node of this.nodes) {
        try {
          node.stop(t);
        } catch {
          /* already stopped */
        }
      }
    }
    this.nodes = [];
    this.trackGains.clear();
    this.emit();
  }

  sync(tracks: MidiTrack[]): void {
    const solo = tracks.some((track) => track.solo);
    for (const track of tracks) {
      const gain = this.trackGains.get(track.id);
      if (!gain) continue;
      const on = !track.mute && (!solo || track.solo);
      gain.gain.value = on ? track.volume : 0;
    }
  }

  preview(track: MidiTrack, midi: number): void {
    const ctx = this.context();
    void ctx.resume();
    if (!this.master) return;
    const when = ctx.currentTime + 0.02;
    triggerVoice(ctx, this.master, {
      program: track.program,
      channel: track.channel,
      midi,
      velocity: Math.round(108 * track.volume),
      time: when,
      duration: track.channel === 9 ? 0.18 : 0.35,
      bucket: this.nodes,
    });
  }

  play(project: Project, fromBeat: number, loop: boolean): void {
    const ctx = this.context();
    void ctx.resume();
    this.stop();
    if (!this.master) return;
    const tracks = project.tracks;
    const bpm = Math.max(40, project.bpm);
    const song = songBeats(project.bars);
    const startBeat = Math.max(0, Math.min(song - 0.05, fromBeat));
    const spb = 60 / bpm;
    const t0 = ctx.currentTime + 0.06;
    this.t0 = t0;
    this.fromBeat = startBeat;
    this.bpm = bpm;
    this.song = song;
    this.loop = loop;
    this.playing = true;
    this.beat = startBeat;

    const schedule = (passStart: number, beat0: number, beat1: number) => {
      for (const track of audible(tracks)) {
        let gain = this.trackGains.get(track.id);
        if (!gain) {
          gain = ctx.createGain();
          gain.gain.value = track.volume;
          gain.connect(this.master!);
          this.trackGains.set(track.id, gain);
        }
        for (const note of track.notes) {
          const endBeat = note.start + note.duration;
          if (endBeat <= beat0 || note.start >= beat1) continue;
          const a = Math.max(note.start, beat0);
          const b = Math.min(endBeat, beat1);
          const dur = (b - a) * spb;
          if (dur < 0.03) continue;
          triggerVoice(ctx, gain, {
            program: track.program,
            channel: track.channel,
            midi: note.pitch,
            velocity: note.velocity,
            time: passStart + (a - beat0) * spb,
            duration: dur,
            bucket: this.nodes,
          });
        }
      }
    };

    const remain = Math.max(0.25, song - startBeat);
    schedule(t0, startBeat, song);
    if (loop) {
      let cursor = t0 + remain * spb;
      const passes = Math.min(40, Math.max(1, Math.ceil(360 / (song * spb))));
      for (let i = 0; i < passes; i++) {
        schedule(cursor, 0, song);
        cursor += song * spb;
      }
    }

    const tick = () => {
      if (!this.playing || !this.ctx) return;
      const elapsed = this.ctx.currentTime - this.t0;
      let beat = this.fromBeat + elapsed / (60 / this.bpm);
      if (this.loop) {
        if (beat >= this.song) beat = (beat - this.song) % this.song;
      } else if (beat >= this.song) {
        this.beat = 0;
        this.stop();
        return;
      }
      this.beat = beat;
      this.emit();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    this.emit();
  }
}

export const engine = new Engine();

let previewNode: AudioBufferSourceNode | null = null;

export async function playBuffer(buffer: AudioBuffer): Promise<void> {
  const ctx = engine.context();
  await ctx.resume();
  stopBuffer();
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.value = 0.9;
  src.connect(gain);
  gain.connect(ctx.destination);
  src.start();
  previewNode = src;
  src.onended = () => {
    if (previewNode === src) previewNode = null;
  };
}

export function stopBuffer(): void {
  if (!previewNode) return;
  try {
    previewNode.stop();
  } catch {
    /* already stopped */
  }
  previewNode = null;
}
