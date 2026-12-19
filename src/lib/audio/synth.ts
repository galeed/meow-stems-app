import { voiceKind, type VoiceKind } from "@/lib/midi/gm";

const noiseCache = new WeakMap<BaseAudioContext, AudioBuffer>();

function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  const cached = noiseCache.get(ctx);
  if (cached) return cached;
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  noiseCache.set(ctx, buffer);
  return buffer;
}

function env(
  param: AudioParam,
  time: number,
  duration: number,
  peak: number,
  attack: number,
  release: number,
  sustain = 0.62,
): number {
  const pk = Math.max(0.0008, peak);
  const a = Math.max(0.004, Math.min(attack, Math.max(0.004, duration * 0.45)));
  const rel = Math.max(0.03, release);
  const hold = Math.max(a + 0.006, duration);
  param.cancelScheduledValues(time);
  param.setValueAtTime(0.0001, time);
  param.exponentialRampToValueAtTime(pk, time + a);
  param.exponentialRampToValueAtTime(Math.max(0.0002, pk * sustain), time + hold);
  param.exponentialRampToValueAtTime(0.0001, time + hold + rel);
  return time + hold + rel + 0.03;
}

function start(node: AudioScheduledSourceNode, time: number, stopAt: number, bucket?: AudioScheduledSourceNode[]) {
  node.start(time);
  node.stop(stopAt);
  bucket?.push(node);
}

function midiHz(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

export function triggerVoice(
  ctx: BaseAudioContext,
  destination: AudioNode,
  opts: {
    program: number;
    channel: number;
    midi: number;
    velocity: number;
    time: number;
    duration: number;
    bucket?: AudioScheduledSourceNode[];
  },
): void {
  const kind = voiceKind(opts.program, opts.channel);
  const time = Math.max(0, opts.time);
  const duration = Math.max(0.04, opts.duration);
  const vel = Math.max(0.08, Math.min(1, opts.velocity / 127));
  if (kind === "drums") {
    triggerDrum(ctx, destination, opts.midi, vel, time, opts.bucket);
    return;
  }
  const freq = midiHz(opts.midi);
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.frequency.value = 1800;
  filter.Q.value = 0.7;
  const tail = shapeMelodic(ctx, kind, opts.program, freq, vel, time, duration, gain, filter, opts.bucket);
  filter.connect(gain);
  gain.connect(destination);
  const stopAt = env(gain.gain, time, duration, level(kind, vel), attackOf(kind), releaseOf(kind), sustainOf(kind));
  void tail;
  void stopAt;
}

function level(kind: VoiceKind, vel: number): number {
  const base: Partial<Record<VoiceKind, number>> = {
    piano: 0.22,
    epiano: 0.2,
    organ: 0.16,
    guitar: 0.22,
    bass: 0.32,
    strings: 0.14,
    brass: 0.16,
    reed: 0.16,
    lead: 0.14,
    pad: 0.12,
    mallet: 0.2,
    fx: 0.14,
  };
  return (base[kind] ?? 0.18) * vel;
}

function attackOf(kind: VoiceKind): number {
  if (kind === "pad") return 0.28;
  if (kind === "strings") return 0.12;
  if (kind === "brass") return 0.06;
  if (kind === "organ") return 0.02;
  return 0.012;
}

function releaseOf(kind: VoiceKind): number {
  if (kind === "pad") return 0.45;
  if (kind === "strings") return 0.28;
  if (kind === "piano" || kind === "epiano" || kind === "mallet") return 0.35;
  return 0.12;
}

function sustainOf(kind: VoiceKind): number {
  if (kind === "organ") return 0.9;
  if (kind === "pad" || kind === "strings") return 0.8;
  if (kind === "piano" || kind === "mallet" || kind === "guitar") return 0.28;
  return 0.55;
}

function shapeMelodic(
  ctx: BaseAudioContext,
  kind: VoiceKind,
  program: number,
  freq: number,
  vel: number,
  time: number,
  duration: number,
  gain: GainNode,
  filter: BiquadFilterNode,
  bucket?: AudioScheduledSourceNode[],
): number {
  const end = time + duration + releaseOf(kind) + 0.05;
  const tone = (type: OscillatorType, f: number, amount: number) => {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f), time);
    const g = ctx.createGain();
    g.gain.value = amount;
    osc.connect(g);
    g.connect(filter);
    start(osc, time, end, bucket);
    return osc;
  };

  filter.type = "lowpass";

  if (kind === "epiano") {
    const carrier = ctx.createOscillator();
    carrier.type = "sine";
    carrier.frequency.setValueAtTime(freq, time);
    const mod = ctx.createOscillator();
    mod.frequency.setValueAtTime(freq * 2, time);
    const mg = ctx.createGain();
    mg.gain.setValueAtTime(freq * 1.6, time);
    mg.gain.exponentialRampToValueAtTime(30, time + Math.min(0.5, duration + 0.15));
    mod.connect(mg);
    mg.connect(carrier.frequency);
    carrier.connect(filter);
    start(mod, time, end, bucket);
    start(carrier, time, end, bucket);
    filter.frequency.setValueAtTime(Math.min(4200, freq * 8), time);
    return end;
  }

  if (kind === "organ") {
    tone("sine", freq, 0.55);
    tone("sine", freq * 2, 0.28);
    tone("sine", freq * 3, 0.16);
    tone("sine", freq * 4, 0.1);
    tone("sine", freq * 6, 0.06);
    filter.frequency.value = 3200;
    return end;
  }

  if (kind === "bass") {
    tone("sine", freq, 0.9);
    tone("triangle", freq * 2, 0.22);
    filter.frequency.setValueAtTime(280, time);
    const openAt = time + 0.03;
    const closeAt = Math.max(openAt + 0.02, time + duration);
    filter.frequency.exponentialRampToValueAtTime(Math.max(300, Math.min(1400, freq * 6)), openAt);
    filter.frequency.exponentialRampToValueAtTime(Math.max(120, freq * 2), closeAt);
    return end;
  }

  if (kind === "brass") {
    tone("sawtooth", freq, 0.7);
    tone("sawtooth", freq * 1.005, 0.25);
    filter.Q.value = 0.9;
    filter.frequency.setValueAtTime(300, time);
    filter.frequency.exponentialRampToValueAtTime(Math.min(4200, freq * 7), time + 0.09);
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 2.2), time + Math.max(0.12, duration));
    return end;
  }

  if (kind === "strings" || kind === "pad") {
    tone("sawtooth", freq * 0.995, 0.45);
    tone("sawtooth", freq * 1.006, 0.45);
    tone("triangle", freq * 2, 0.08);
    filter.frequency.value = kind === "pad" ? 1400 : 2400;
    return end;
  }

  if (kind === "lead") {
    tone(program % 2 === 0 ? "square" : "sawtooth", freq, 0.55);
    tone("triangle", freq * 2, 0.12);
    filter.frequency.value = 3600;
    return end;
  }

  if (kind === "reed") {
    tone("square", freq, 0.4);
    tone("sine", freq, 0.35);
    const puff = ctx.createBufferSource();
    puff.buffer = noiseBuffer(ctx);
    const ng = ctx.createGain();
    ng.gain.value = 0.04 * vel;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = Math.min(3000, freq * 3);
    puff.connect(bp);
    bp.connect(ng);
    ng.connect(filter);
    start(puff, time, Math.min(end, time + 0.2), bucket);
    filter.frequency.value = Math.min(2800, freq * 5);
    return end;
  }

  if (kind === "guitar") {
    tone("triangle", freq, 0.7);
    tone("sine", freq * 2, 0.15);
    const pluck = ctx.createBufferSource();
    pluck.buffer = noiseBuffer(ctx);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.25 * vel, time);
    ng.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    pluck.connect(ng);
    ng.connect(filter);
    start(pluck, time, time + 0.08, bucket);
    filter.frequency.setValueAtTime(Math.min(5000, freq * 8), time);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(180, freq * 1.5),
      time + Math.max(0.08, Math.min(0.4, duration)),
    );
    return end;
  }

  if (kind === "mallet") {
    tone("sine", freq, 0.75);
    tone("sine", freq * 3.2, 0.18);
    filter.frequency.value = 5000;
    return end;
  }

  if (kind === "fx") {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx);
    src.loop = true;
    src.connect(filter);
    start(src, time, end, bucket);
    filter.type = "bandpass";
    filter.Q.value = 4;
    filter.frequency.setValueAtTime(400, time);
    filter.frequency.exponentialRampToValueAtTime(Math.min(6000, freq * 4), time + duration);
    return end;
  }

  tone("sine", freq, 0.72);
  tone("sine", freq * 2, 0.16);
  tone("triangle", freq * 4, 0.04);
  const hammer = ctx.createBufferSource();
  hammer.buffer = noiseBuffer(ctx);
  const hg = ctx.createGain();
  hg.gain.setValueAtTime(0.12 * vel, time);
  hg.gain.exponentialRampToValueAtTime(0.0001, time + 0.03);
  hammer.connect(hg);
  hg.connect(filter);
  start(hammer, time, time + 0.05, bucket);
  filter.frequency.setValueAtTime(Math.min(4800, freq * 7), time);
  filter.frequency.exponentialRampToValueAtTime(Math.max(300, freq * 2), time + Math.min(0.7, duration + 0.2));
  return end;
}

function triggerDrum(
  ctx: BaseAudioContext,
  destination: AudioNode,
  midi: number,
  vel: number,
  time: number,
  bucket?: AudioScheduledSourceNode[],
): void {
  const gain = ctx.createGain();
  gain.connect(destination);
  const pitch = midi & 127;
  const kick = pitch <= 36;
  const snare = pitch === 38 || pitch === 40 || pitch === 37 || pitch === 39;
  const hat = pitch === 42 || pitch === 44 || pitch === 46;
  const crash = pitch === 49 || pitch === 51 || pitch === 52 || pitch === 55 || pitch === 57 || pitch === 59;
  const end = time + (hat ? 0.12 : crash ? 0.7 : 0.45);

  if (kick || (!snare && !hat && !crash && pitch < 48)) {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const f0 = kick ? 150 : midiHz(Math.min(70, pitch));
    osc.frequency.setValueAtTime(f0, time);
    osc.frequency.exponentialRampToValueAtTime(kick ? 46 : Math.max(40, f0 * 0.55), time + 0.09);
    osc.connect(gain);
    start(osc, time, time + 0.4, bucket);
    env(gain.gain, time, 0.16, 0.55 * vel, 0.004, 0.12, 0.2);
    return;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  if (hat || crash) {
    filter.type = "highpass";
    filter.frequency.value = hat ? 7000 : 4500;
  } else if (snare) {
    filter.type = "highpass";
    filter.frequency.value = 900;
    const body = ctx.createOscillator();
    body.type = "triangle";
    body.frequency.setValueAtTime(186, time);
    body.frequency.exponentialRampToValueAtTime(120, time + 0.08);
    const bg = ctx.createGain();
    body.connect(bg);
    bg.connect(destination);
    start(body, time, time + 0.2, bucket);
    env(bg.gain, time, 0.08, 0.28 * vel, 0.004, 0.08, 0.15);
  } else {
    filter.type = "bandpass";
    filter.frequency.value = midiHz(Math.max(48, Math.min(80, pitch)));
    filter.Q.value = 1.2;
  }
  noise.connect(filter);
  filter.connect(gain);
  start(noise, time, end, bucket);
  const dur = hat ? (pitch === 46 ? 0.18 : 0.045) : crash ? 0.45 : 0.12;
  env(gain.gain, time, dur, (hat ? 0.22 : crash ? 0.28 : 0.34) * vel, 0.003, hat ? 0.08 : 0.12, 0.25);
}
