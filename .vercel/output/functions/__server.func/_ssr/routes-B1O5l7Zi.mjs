import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Square, c as Plus, d as Music, f as Minus, h as Copy, i as Trash2, l as Play, m as Download, n as Upload, o as Sparkles, p as Drum, s as RotateCcw, t as Waves, u as Pause } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-B1O5l7Zi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GM_PROGRAMS = [
	"Acoustic Grand Piano",
	"Bright Acoustic Piano",
	"Electric Grand Piano",
	"Honky-tonk Piano",
	"Electric Piano 1",
	"Electric Piano 2",
	"Harpsichord",
	"Clavinet",
	"Celesta",
	"Glockenspiel",
	"Music Box",
	"Vibraphone",
	"Marimba",
	"Xylophone",
	"Tubular Bells",
	"Dulcimer",
	"Drawbar Organ",
	"Percussive Organ",
	"Rock Organ",
	"Church Organ",
	"Reed Organ",
	"Accordion",
	"Harmonica",
	"Tango Accordion",
	"Acoustic Guitar (nylon)",
	"Acoustic Guitar (steel)",
	"Electric Guitar (jazz)",
	"Electric Guitar (clean)",
	"Electric Guitar (muted)",
	"Overdriven Guitar",
	"Distortion Guitar",
	"Guitar Harmonics",
	"Acoustic Bass",
	"Electric Bass (finger)",
	"Electric Bass (pick)",
	"Fretless Bass",
	"Slap Bass 1",
	"Slap Bass 2",
	"Synth Bass 1",
	"Synth Bass 2",
	"Violin",
	"Viola",
	"Cello",
	"Contrabass",
	"Tremolo Strings",
	"Pizzicato Strings",
	"Orchestral Harp",
	"Timpani",
	"String Ensemble 1",
	"String Ensemble 2",
	"Synth Strings 1",
	"Synth Strings 2",
	"Choir Aahs",
	"Voice Oohs",
	"Synth Voice",
	"Orchestra Hit",
	"Trumpet",
	"Trombone",
	"Tuba",
	"Muted Trumpet",
	"French Horn",
	"Brass Section",
	"Synth Brass 1",
	"Synth Brass 2",
	"Soprano Sax",
	"Alto Sax",
	"Tenor Sax",
	"Baritone Sax",
	"Oboe",
	"English Horn",
	"Bassoon",
	"Clarinet",
	"Piccolo",
	"Flute",
	"Recorder",
	"Pan Flute",
	"Blown Bottle",
	"Shakuhachi",
	"Whistle",
	"Ocarina",
	"Lead 1 (square)",
	"Lead 2 (sawtooth)",
	"Lead 3 (calliope)",
	"Lead 4 (chiff)",
	"Lead 5 (charang)",
	"Lead 6 (voice)",
	"Lead 7 (fifths)",
	"Lead 8 (bass + lead)",
	"Pad 1 (new age)",
	"Pad 2 (warm)",
	"Pad 3 (polysynth)",
	"Pad 4 (choir)",
	"Pad 5 (bowed)",
	"Pad 6 (metallic)",
	"Pad 7 (halo)",
	"Pad 8 (sweep)",
	"FX 1 (rain)",
	"FX 2 (soundtrack)",
	"FX 3 (crystal)",
	"FX 4 (atmosphere)",
	"FX 5 (brightness)",
	"FX 6 (goblins)",
	"FX 7 (echoes)",
	"FX 8 (sci-fi)",
	"Sitar",
	"Banjo",
	"Shamisen",
	"Koto",
	"Kalimba",
	"Bagpipe",
	"Fiddle",
	"Shanai",
	"Tinkle Bell",
	"Agogo",
	"Steel Drums",
	"Woodblock",
	"Taiko Drum",
	"Melodic Tom",
	"Synth Drum",
	"Reverse Cymbal",
	"Guitar Fret Noise",
	"Breath Noise",
	"Seashore",
	"Bird Tweet",
	"Telephone Ring",
	"Helicopter",
	"Applause",
	"Gunshot"
];
var GM_FAMILIES = [
	"Piano",
	"Cromáticos",
	"Órgano",
	"Guitarra",
	"Bajo",
	"Cuerdas",
	"Ensamble",
	"Metales",
	"Lengüeta",
	"Viento",
	"Lead",
	"Pad",
	"FX",
	"Étnicos",
	"Percusión",
	"Efectos"
];
var INSTRUMENT_PRESETS = [
	{
		label: "Piano",
		program: 0
	},
	{
		label: "Rhodes",
		program: 4
	},
	{
		label: "Órgano",
		program: 16
	},
	{
		label: "Guitarra",
		program: 25
	},
	{
		label: "Bajo",
		program: 33
	},
	{
		label: "Cuerdas",
		program: 48
	},
	{
		label: "Coro",
		program: 52
	},
	{
		label: "Trompeta",
		program: 56
	},
	{
		label: "Saxo",
		program: 65
	},
	{
		label: "Flauta",
		program: 73
	},
	{
		label: "Lead",
		program: 81
	},
	{
		label: "Pad",
		program: 89
	}
];
function programName(program) {
	return GM_PROGRAMS[program & 127] ?? "Piano";
}
function familyOf(program) {
	return GM_FAMILIES[Math.floor((program & 127) / 8)] ?? "Piano";
}
function voiceKind(program, channel) {
	if (channel === 9) return "drums";
	const p = program & 127;
	if (p >= 32 && p <= 39) return "bass";
	if (p >= 24 && p <= 31 || p === 45 || p >= 104 && p <= 111) return "guitar";
	if (p >= 16 && p <= 23) return "organ";
	if (p >= 40 && p <= 51) return "strings";
	if (p >= 56 && p <= 63) return "brass";
	if (p >= 64 && p <= 79 || p === 21 || p === 22) return "reed";
	if (p >= 80 && p <= 87) return "lead";
	if (p >= 88 && p <= 103 || p >= 52 && p <= 54) return "pad";
	if (p === 4 || p === 5 || p === 7) return "epiano";
	if (p >= 8 && p <= 15 || p >= 112 && p <= 119) return "mallet";
	if (p >= 120) return "fx";
	return "piano";
}
function groupedPrograms() {
	return GM_FAMILIES.map((family, fi) => ({
		family,
		items: Array.from({ length: 8 }, (_, i) => {
			const program = fi * 8 + i;
			return {
				program,
				name: GM_PROGRAMS[program] ?? "Instrumento"
			};
		})
	}));
}
var noiseCache = /* @__PURE__ */ new WeakMap();
function noiseBuffer(ctx) {
	const cached = noiseCache.get(ctx);
	if (cached) return cached;
	const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
	const data = buffer.getChannelData(0);
	for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
	noiseCache.set(ctx, buffer);
	return buffer;
}
function env(param, time, duration, peak, attack, release, sustain = .62) {
	const pk = Math.max(8e-4, peak);
	const a = Math.max(.004, Math.min(attack, Math.max(.004, duration * .45)));
	const rel = Math.max(.03, release);
	const hold = Math.max(a + .006, duration);
	param.cancelScheduledValues(time);
	param.setValueAtTime(1e-4, time);
	param.exponentialRampToValueAtTime(pk, time + a);
	param.exponentialRampToValueAtTime(Math.max(2e-4, pk * sustain), time + hold);
	param.exponentialRampToValueAtTime(1e-4, time + hold + rel);
	return time + hold + rel + .03;
}
function start(node, time, stopAt, bucket) {
	node.start(time);
	node.stop(stopAt);
	bucket?.push(node);
}
function midiHz(midi) {
	return 440 * 2 ** ((midi - 69) / 12);
}
function triggerVoice(ctx, destination, opts) {
	const kind = voiceKind(opts.program, opts.channel);
	const time = Math.max(0, opts.time);
	const duration = Math.max(.04, opts.duration);
	const vel = Math.max(.08, Math.min(1, opts.velocity / 127));
	if (kind === "drums") {
		triggerDrum(ctx, destination, opts.midi, vel, time, opts.bucket);
		return;
	}
	const freq = midiHz(opts.midi);
	const gain = ctx.createGain();
	const filter = ctx.createBiquadFilter();
	filter.frequency.value = 1800;
	filter.Q.value = .7;
	shapeMelodic(ctx, kind, opts.program, freq, vel, time, duration, gain, filter, opts.bucket);
	filter.connect(gain);
	gain.connect(destination);
	env(gain.gain, time, duration, level(kind, vel), attackOf(kind), releaseOf(kind), sustainOf(kind));
}
function level(kind, vel) {
	return ({
		piano: .22,
		epiano: .2,
		organ: .16,
		guitar: .22,
		bass: .32,
		strings: .14,
		brass: .16,
		reed: .16,
		lead: .14,
		pad: .12,
		mallet: .2,
		fx: .14
	}[kind] ?? .18) * vel;
}
function attackOf(kind) {
	if (kind === "pad") return .28;
	if (kind === "strings") return .12;
	if (kind === "brass") return .06;
	if (kind === "organ") return .02;
	return .012;
}
function releaseOf(kind) {
	if (kind === "pad") return .45;
	if (kind === "strings") return .28;
	if (kind === "piano" || kind === "epiano" || kind === "mallet") return .35;
	return .12;
}
function sustainOf(kind) {
	if (kind === "organ") return .9;
	if (kind === "pad" || kind === "strings") return .8;
	if (kind === "piano" || kind === "mallet" || kind === "guitar") return .28;
	return .55;
}
function shapeMelodic(ctx, kind, program, freq, vel, time, duration, gain, filter, bucket) {
	const end = time + duration + releaseOf(kind) + .05;
	const tone = (type, f, amount) => {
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
		mg.gain.exponentialRampToValueAtTime(30, time + Math.min(.5, duration + .15));
		mod.connect(mg);
		mg.connect(carrier.frequency);
		carrier.connect(filter);
		start(mod, time, end, bucket);
		start(carrier, time, end, bucket);
		filter.frequency.setValueAtTime(Math.min(4200, freq * 8), time);
		return end;
	}
	if (kind === "organ") {
		tone("sine", freq, .55);
		tone("sine", freq * 2, .28);
		tone("sine", freq * 3, .16);
		tone("sine", freq * 4, .1);
		tone("sine", freq * 6, .06);
		filter.frequency.value = 3200;
		return end;
	}
	if (kind === "bass") {
		tone("sine", freq, .9);
		tone("triangle", freq * 2, .22);
		filter.frequency.setValueAtTime(280, time);
		const openAt = time + .03;
		const closeAt = Math.max(openAt + .02, time + duration);
		filter.frequency.exponentialRampToValueAtTime(Math.max(300, Math.min(1400, freq * 6)), openAt);
		filter.frequency.exponentialRampToValueAtTime(Math.max(120, freq * 2), closeAt);
		return end;
	}
	if (kind === "brass") {
		tone("sawtooth", freq, .7);
		tone("sawtooth", freq * 1.005, .25);
		filter.Q.value = .9;
		filter.frequency.setValueAtTime(300, time);
		filter.frequency.exponentialRampToValueAtTime(Math.min(4200, freq * 7), time + .09);
		filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 2.2), time + Math.max(.12, duration));
		return end;
	}
	if (kind === "strings" || kind === "pad") {
		tone("sawtooth", freq * .995, .45);
		tone("sawtooth", freq * 1.006, .45);
		tone("triangle", freq * 2, .08);
		filter.frequency.value = kind === "pad" ? 1400 : 2400;
		return end;
	}
	if (kind === "lead") {
		tone(program % 2 === 0 ? "square" : "sawtooth", freq, .55);
		tone("triangle", freq * 2, .12);
		filter.frequency.value = 3600;
		return end;
	}
	if (kind === "reed") {
		tone("square", freq, .4);
		tone("sine", freq, .35);
		const puff = ctx.createBufferSource();
		puff.buffer = noiseBuffer(ctx);
		const ng = ctx.createGain();
		ng.gain.value = .04 * vel;
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.value = Math.min(3e3, freq * 3);
		puff.connect(bp);
		bp.connect(ng);
		ng.connect(filter);
		start(puff, time, Math.min(end, time + .2), bucket);
		filter.frequency.value = Math.min(2800, freq * 5);
		return end;
	}
	if (kind === "guitar") {
		tone("triangle", freq, .7);
		tone("sine", freq * 2, .15);
		const pluck = ctx.createBufferSource();
		pluck.buffer = noiseBuffer(ctx);
		const ng = ctx.createGain();
		ng.gain.setValueAtTime(.25 * vel, time);
		ng.gain.exponentialRampToValueAtTime(1e-4, time + .05);
		pluck.connect(ng);
		ng.connect(filter);
		start(pluck, time, time + .08, bucket);
		filter.frequency.setValueAtTime(Math.min(5e3, freq * 8), time);
		filter.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 1.5), time + Math.max(.08, Math.min(.4, duration)));
		return end;
	}
	if (kind === "mallet") {
		tone("sine", freq, .75);
		tone("sine", freq * 3.2, .18);
		filter.frequency.value = 5e3;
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
		filter.frequency.exponentialRampToValueAtTime(Math.min(6e3, freq * 4), time + duration);
		return end;
	}
	tone("sine", freq, .72);
	tone("sine", freq * 2, .16);
	tone("triangle", freq * 4, .04);
	const hammer = ctx.createBufferSource();
	hammer.buffer = noiseBuffer(ctx);
	const hg = ctx.createGain();
	hg.gain.setValueAtTime(.12 * vel, time);
	hg.gain.exponentialRampToValueAtTime(1e-4, time + .03);
	hammer.connect(hg);
	hg.connect(filter);
	start(hammer, time, time + .05, bucket);
	filter.frequency.setValueAtTime(Math.min(4800, freq * 7), time);
	filter.frequency.exponentialRampToValueAtTime(Math.max(300, freq * 2), time + Math.min(.7, duration + .2));
	return end;
}
function triggerDrum(ctx, destination, midi, vel, time, bucket) {
	const gain = ctx.createGain();
	gain.connect(destination);
	const pitch = midi & 127;
	const kick = pitch <= 36;
	const snare = pitch === 38 || pitch === 40 || pitch === 37 || pitch === 39;
	const hat = pitch === 42 || pitch === 44 || pitch === 46;
	const crash = pitch === 49 || pitch === 51 || pitch === 52 || pitch === 55 || pitch === 57 || pitch === 59;
	const end = time + (hat ? .12 : crash ? .7 : .45);
	if (kick || !snare && !hat && !crash && pitch < 48) {
		const osc = ctx.createOscillator();
		osc.type = "sine";
		const f0 = kick ? 150 : midiHz(Math.min(70, pitch));
		osc.frequency.setValueAtTime(f0, time);
		osc.frequency.exponentialRampToValueAtTime(kick ? 46 : Math.max(40, f0 * .55), time + .09);
		osc.connect(gain);
		start(osc, time, time + .4, bucket);
		env(gain.gain, time, .16, .55 * vel, .004, .12, .2);
		return;
	}
	const noise = ctx.createBufferSource();
	noise.buffer = noiseBuffer(ctx);
	const filter = ctx.createBiquadFilter();
	if (hat || crash) {
		filter.type = "highpass";
		filter.frequency.value = hat ? 7e3 : 4500;
	} else if (snare) {
		filter.type = "highpass";
		filter.frequency.value = 900;
		const body = ctx.createOscillator();
		body.type = "triangle";
		body.frequency.setValueAtTime(186, time);
		body.frequency.exponentialRampToValueAtTime(120, time + .08);
		const bg = ctx.createGain();
		body.connect(bg);
		bg.connect(destination);
		start(body, time, time + .2, bucket);
		env(bg.gain, time, .08, .28 * vel, .004, .08, .15);
	} else {
		filter.type = "bandpass";
		filter.frequency.value = midiHz(Math.max(48, Math.min(80, pitch)));
		filter.Q.value = 1.2;
	}
	noise.connect(filter);
	filter.connect(gain);
	start(noise, time, end, bucket);
	const dur = hat ? pitch === 46 ? .18 : .045 : crash ? .45 : .12;
	env(gain.gain, time, dur, (hat ? .22 : crash ? .28 : .34) * vel, .003, hat ? .08 : .12, .25);
}
var STEM_ORDER = [
	"vocals",
	"drums",
	"bass",
	"other"
];
var STEM_LABEL = {
	vocals: "Voces",
	drums: "Batería",
	bass: "Bajo",
	other: "Otros"
};
var TONES = [
	"ginger",
	"phosphor",
	"ivory",
	"clay"
];
var seq = 0;
function uid(prefix = "id") {
	seq += 1;
	return `${prefix}-${seq.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
function toneAt(index) {
	return TONES[index % TONES.length] ?? "ginger";
}
function songBeats(bars) {
	return Math.max(1, bars) * 4;
}
function clamp(n, lo, hi) {
	return Math.min(hi, Math.max(lo, n));
}
function audible(tracks) {
	const solo = tracks.some((track) => track.solo);
	return tracks.filter((track) => !track.mute && (!solo || track.solo));
}
var Engine = class {
	ctx = null;
	master = null;
	analyser = null;
	trackGains = /* @__PURE__ */ new Map();
	nodes = [];
	listeners = /* @__PURE__ */ new Set();
	raf = 0;
	t0 = 0;
	fromBeat = 0;
	bpm = 120;
	song = 16;
	loop = false;
	playing = false;
	beat = 0;
	subscribe(listener) {
		this.listeners.add(listener);
		return () => this.listeners.delete(listener);
	}
	emit() {
		const snap = {
			playing: this.playing,
			beat: this.beat
		};
		for (const listener of this.listeners) listener(snap);
	}
	context() {
		if (typeof window === "undefined") throw new Error("El audio vive en el navegador.");
		if (!this.ctx) {
			const ctx = new AudioContext();
			const master = ctx.createGain();
			master.gain.value = .9;
			const comp = ctx.createDynamicsCompressor();
			comp.threshold.value = -14;
			comp.knee.value = 18;
			comp.ratio.value = 2.8;
			comp.attack.value = .006;
			comp.release.value = .18;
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
	async resume() {
		const ctx = this.context();
		if (ctx.state === "suspended") await ctx.resume();
	}
	stop() {
		this.playing = false;
		if (this.raf) cancelAnimationFrame(this.raf);
		this.raf = 0;
		const ctx = this.ctx;
		if (ctx) {
			const t = ctx.currentTime;
			for (const node of this.nodes) try {
				node.stop(t);
			} catch {}
		}
		this.nodes = [];
		this.trackGains.clear();
		this.emit();
	}
	sync(tracks) {
		const solo = tracks.some((track) => track.solo);
		for (const track of tracks) {
			const gain = this.trackGains.get(track.id);
			if (!gain) continue;
			const on = !track.mute && (!solo || track.solo);
			gain.gain.value = on ? track.volume : 0;
		}
	}
	preview(track, midi) {
		const ctx = this.context();
		ctx.resume();
		if (!this.master) return;
		const when = ctx.currentTime + .02;
		triggerVoice(ctx, this.master, {
			program: track.program,
			channel: track.channel,
			midi,
			velocity: Math.round(108 * track.volume),
			time: when,
			duration: track.channel === 9 ? .18 : .35,
			bucket: this.nodes
		});
	}
	play(project, fromBeat, loop) {
		const ctx = this.context();
		ctx.resume();
		this.stop();
		if (!this.master) return;
		const tracks = project.tracks;
		const bpm = Math.max(40, project.bpm);
		const song = songBeats(project.bars);
		const startBeat = Math.max(0, Math.min(song - .05, fromBeat));
		const spb = 60 / bpm;
		const t0 = ctx.currentTime + .06;
		this.t0 = t0;
		this.fromBeat = startBeat;
		this.bpm = bpm;
		this.song = song;
		this.loop = loop;
		this.playing = true;
		this.beat = startBeat;
		const schedule = (passStart, beat0, beat1) => {
			for (const track of audible(tracks)) {
				let gain = this.trackGains.get(track.id);
				if (!gain) {
					gain = ctx.createGain();
					gain.gain.value = track.volume;
					gain.connect(this.master);
					this.trackGains.set(track.id, gain);
				}
				for (const note of track.notes) {
					const endBeat = note.start + note.duration;
					if (endBeat <= beat0 || note.start >= beat1) continue;
					const a = Math.max(note.start, beat0);
					const dur = (Math.min(endBeat, beat1) - a) * spb;
					if (dur < .03) continue;
					triggerVoice(ctx, gain, {
						program: track.program,
						channel: track.channel,
						midi: note.pitch,
						velocity: note.velocity,
						time: passStart + (a - beat0) * spb,
						duration: dur,
						bucket: this.nodes
					});
				}
			}
		};
		const remain = Math.max(.25, song - startBeat);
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
};
var engine = new Engine();
var previewNode = null;
async function playBuffer(buffer) {
	const ctx = engine.context();
	await ctx.resume();
	stopBuffer();
	const src = ctx.createBufferSource();
	src.buffer = buffer;
	const gain = ctx.createGain();
	gain.gain.value = .9;
	src.connect(gain);
	gain.connect(ctx.destination);
	src.start();
	previewNode = src;
	src.onended = () => {
		if (previewNode === src) previewNode = null;
	};
}
function stopBuffer() {
	if (!previewNode) return;
	try {
		previewNode.stop();
	} catch {}
	previewNode = null;
}
var bank = /* @__PURE__ */ new Map();
function putBuffer(id, buffer) {
	bank.set(id, buffer);
}
function getBuffer(id) {
	if (!id) return void 0;
	return bank.get(id);
}
function floatTo24(sample) {
	const s = Math.max(-1, Math.min(1, sample));
	return s < 0 ? Math.round(s * 8388608) : Math.round(s * 8388607);
}
/** Interleaved PCM WAV, 24-bit little-endian. */
function encodeWav24(channels, sampleRate) {
	const count = Math.max(1, channels.length);
	const frames = channels[0]?.length ?? 0;
	const blockAlign = count * 3;
	const dataSize = frames * blockAlign;
	const buffer = new ArrayBuffer(44 + dataSize);
	const view = new DataView(buffer);
	const writeStr = (offset, text) => {
		for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + dataSize, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, count, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * blockAlign, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, 24, true);
	writeStr(36, "data");
	view.setUint32(40, dataSize, true);
	let offset = 44;
	for (let i = 0; i < frames; i++) for (let c = 0; c < count; c++) {
		const v = floatTo24(channels[c]?.[i] ?? 0);
		view.setUint8(offset, v & 255);
		view.setUint8(offset + 1, v >> 8 & 255);
		view.setUint8(offset + 2, v >> 16 & 255);
		offset += 3;
	}
	return new Uint8Array(buffer);
}
function fourCC(bytes, offset) {
	return String.fromCharCode(bytes[offset] ?? 0, bytes[offset + 1] ?? 0, bytes[offset + 2] ?? 0, bytes[offset + 3] ?? 0);
}
function readSample(view, offset, bits, format) {
	if (format === 3 && bits === 32) return view.getFloat32(offset, true);
	if (bits === 8) return (view.getUint8(offset) - 128) / 128;
	if (bits === 16) return view.getInt16(offset, true) / 32768;
	if (bits === 24) {
		const v = view.getUint8(offset) | view.getUint8(offset + 1) << 8 | view.getUint8(offset + 2) << 16;
		return (v & 8388608 ? v | -16777216 : v) / 8388608;
	}
	if (bits === 32) return view.getInt32(offset, true) / 0x80000000;
	return 0;
}
/** PCM and float WAV, including 24-bit and WAVEFORMATEXTENSIBLE. Null if it is not PCM/float. */
function decodeWavPcm(bytes) {
	if (bytes.length < 44 || fourCC(bytes, 0) !== "RIFF" || fourCC(bytes, 8) !== "WAVE") return null;
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	let offset = 12;
	let format = 0;
	let channels = 0;
	let sampleRate = 0;
	let bits = 0;
	let blockAlign = 0;
	let dataOffset = -1;
	let dataSize = 0;
	while (offset + 8 <= bytes.length) {
		const id = fourCC(bytes, offset);
		const size = view.getUint32(offset + 4, true);
		const start = offset + 8;
		if (start + size > bytes.length) break;
		if (id === "fmt " && size >= 16) {
			format = view.getUint16(start, true);
			channels = view.getUint16(start + 2, true);
			sampleRate = view.getUint32(start + 4, true);
			blockAlign = view.getUint16(start + 12, true);
			bits = view.getUint16(start + 14, true);
			if (format === 65534 && size >= 40) format = view.getUint16(start + 24, true);
		} else if (id === "data") {
			dataOffset = start;
			dataSize = size;
			break;
		}
		offset = start + size + (size & 1);
	}
	const width = bits >> 3;
	if (format !== 1 && format !== 3) return null;
	if (channels < 1 || channels > 8 || sampleRate < 1e3 || sampleRate > 384e3) return null;
	if (width < 1 || width > 4 || blockAlign < channels * width) return null;
	if (dataOffset < 0) return null;
	const frames = Math.floor(Math.min(dataSize, bytes.length - dataOffset) / blockAlign);
	if (frames < 1) return null;
	const out = Array.from({ length: channels }, () => new Float32Array(frames));
	for (let i = 0; i < frames; i++) {
		const base = dataOffset + i * blockAlign;
		for (let c = 0; c < channels; c++) out[c][i] = readSample(view, base + c * width, bits, format);
	}
	return {
		channels: out,
		sampleRate
	};
}
async function resampleChannels(channels, sampleRate, targetRate = 48e3) {
	if (sampleRate === targetRate || typeof OfflineAudioContext === "undefined") return {
		channels,
		sampleRate
	};
	const length = Math.max(1, Math.ceil((channels[0]?.length ?? 1) / sampleRate * targetRate));
	const offline = new OfflineAudioContext(Math.max(1, channels.length), length, targetRate);
	const buffer = offline.createBuffer(Math.max(1, channels.length), channels[0]?.length ?? 1, sampleRate);
	channels.forEach((ch, i) => buffer.copyToChannel(new Float32Array(ch), i));
	const src = offline.createBufferSource();
	src.buffer = buffer;
	src.connect(offline.destination);
	src.start(0);
	const rendered = await offline.startRendering();
	const out = [];
	for (let c = 0; c < rendered.numberOfChannels; c++) out.push(new Float32Array(rendered.getChannelData(c)));
	return {
		channels: out,
		sampleRate: targetRate
	};
}
function audioBufferToChannels(buffer) {
	const channels = [];
	for (let c = 0; c < buffer.numberOfChannels; c++) channels.push(new Float32Array(buffer.getChannelData(c)));
	return channels;
}
function bufferFromChannels(ctx, channels, sampleRate) {
	const length = Math.max(1, channels[0]?.length ?? 1);
	const count = Math.max(1, channels.length);
	const buffer = ctx.createBuffer(count, length, sampleRate);
	for (let c = 0; c < count; c++) {
		const src = channels[c] ?? new Float32Array(length);
		const copy = new Float32Array(length);
		copy.set(src.subarray(0, length));
		buffer.copyToChannel(copy, c);
	}
	return buffer;
}
function isFlac(bytes) {
	return bytes.length > 4 && bytes[0] === 102 && bytes[1] === 76 && bytes[2] === 97 && bytes[3] === 67;
}
async function decodeFlacBytes(bytes) {
	const { FLACDecoder } = await import("../_libs/@wasm-audio-decoders/flac+[...].mjs");
	const decoder = new FLACDecoder();
	await decoder.ready;
	try {
		const decoded = await decoder.decodeFile(bytes);
		const count = decoded.samplesDecoded;
		if (!count || decoded.channelData.length === 0 || !decoded.sampleRate) throw new Error("FLAC sin audio");
		return {
			channels: decoded.channelData.map((channel) => {
				const copy = new Float32Array(count);
				copy.set(channel.subarray(0, count));
				return copy;
			}),
			sampleRate: decoded.sampleRate
		};
	} finally {
		try {
			decoder.free();
		} catch {}
	}
}
/** WAV is parsed here (16/24/32-bit). FLAC uses a WASM decoder. MP3 falls back to the browser. */
async function decodeImportedAudio(ctx, name, raw) {
	const bytes = new Uint8Array(raw);
	const lower = name.toLowerCase();
	const wav = decodeWavPcm(bytes);
	if (wav) return bufferFromChannels(ctx, wav.channels, wav.sampleRate);
	if (lower.endsWith(".flac") || isFlac(bytes)) try {
		const flac = await decodeFlacBytes(bytes);
		return bufferFromChannels(ctx, flac.channels, flac.sampleRate);
	} catch {}
	try {
		return await ctx.decodeAudioData(raw.slice(0));
	} catch {
		throw new Error(lower.endsWith(".flac") ? "No pude abrir ese FLAC. Prueba a exportarlo como WAV." : "No pude leer ese archivo. Usa WAV, MP3 o FLAC.");
	}
}
function heard(tracks) {
	const solo = tracks.some((track) => track.solo);
	return tracks.filter((track) => track.notes.length > 0 && !track.mute && (!solo || track.solo));
}
/** Offline mix at 48 kHz. One track if `onlyId` is set, otherwise the audible mix. */
async function renderProject(project, onlyId) {
	const tracks = heard(onlyId ? project.tracks.filter((track) => track.id === onlyId) : project.tracks);
	const beats = songBeats(project.bars);
	const seconds = beats * (60 / Math.max(40, project.bpm)) + .75;
	const rate = 48e3;
	const offline = new OfflineAudioContext(2, Math.max(1, Math.ceil(seconds * rate)), rate);
	const master = offline.createGain();
	master.gain.value = .92;
	master.connect(offline.destination);
	const spb = 60 / Math.max(40, project.bpm);
	for (const track of tracks) {
		const gain = offline.createGain();
		gain.gain.value = track.volume;
		gain.connect(master);
		for (const note of track.notes) {
			if (note.start >= beats) continue;
			const duration = Math.min(note.duration, beats - note.start);
			if (duration <= .02) continue;
			triggerVoice(offline, gain, {
				program: track.program,
				channel: track.channel,
				midi: note.pitch,
				velocity: note.velocity,
				time: note.start * spb,
				duration: duration * spb
			});
		}
	}
	return offline.startRendering();
}
/** In-place radix-2 FFT. `re` and `im` must share a power-of-two length. */
function fft(re, im, invert = false) {
	const n = re.length;
	for (let i = 1, j = 0; i < n; i++) {
		let bit = n >> 1;
		for (; j & bit; bit >>= 1) j ^= bit;
		j ^= bit;
		if (i < j) {
			const tr = re[i];
			re[i] = re[j];
			re[j] = tr;
			const ti = im[i];
			im[i] = im[j];
			im[j] = ti;
		}
	}
	for (let len = 2; len <= n; len <<= 1) {
		const ang = (invert ? 2 : -2) * Math.PI / len;
		const wlenRe = Math.cos(ang);
		const wlenIm = Math.sin(ang);
		const half = len >> 1;
		for (let i = 0; i < n; i += len) {
			let wRe = 1;
			let wIm = 0;
			for (let j = 0; j < half; j++) {
				const uRe = re[i + j];
				const uIm = im[i + j];
				const vRe = re[i + j + half] * wRe - im[i + j + half] * wIm;
				const vIm = re[i + j + half] * wIm + im[i + j + half] * wRe;
				re[i + j] = uRe + vRe;
				im[i + j] = uIm + vIm;
				re[i + j + half] = uRe - vRe;
				im[i + j + half] = uIm - vIm;
				const nextRe = wRe * wlenRe - wIm * wlenIm;
				wIm = wRe * wlenIm + wIm * wlenRe;
				wRe = nextRe;
			}
		}
	}
	if (invert) for (let i = 0; i < n; i++) {
		re[i] = re[i] / n;
		im[i] = im[i] / n;
	}
}
function hann(n) {
	const w = new Float32Array(n);
	for (let i = 0; i < n; i++) w[i] = .5 * (1 - Math.cos(2 * Math.PI * i / (n - 1)));
	return w;
}
var N$1 = 2048;
var WINDOW$1 = hann(N$1);
function medianSorted(values, count) {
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
function smoothstep(edge0, edge1, x) {
	const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0 || 1)));
	return t * t * (3 - 2 * t);
}
function vocalWeight(freq) {
	return smoothstep(180, 340, freq) * (1 - smoothstep(4200, 7600, freq));
}
function bassWeight(freq) {
	return 1 - smoothstep(110, 260, freq);
}
async function yieldNow() {
	await new Promise((resolve) => setTimeout(resolve, 0));
}
/**
* Spectral stem split:
* harmonic vs percussive (median HPSS), then bass / centered vocal band / residual.
* Summing the four stems reconstructs the source (residual takes whatever the masks leave).
*/
async function separateFloat(input, sampleRate, options = {}) {
	const report = options.onProgress ?? (() => void 0);
	const cancel = options.shouldCancel ?? (() => false);
	const maxSeconds = options.maxSeconds ?? 180;
	const full = Math.max(1, input[0]?.length ?? 1);
	const cap = Math.min(full, Math.floor(maxSeconds * sampleRate));
	const trimmed = cap < full;
	const channels = input.map((ch) => ch.subarray(0, cap));
	const length = cap;
	const count = Math.max(1, channels.length);
	const hop = length > sampleRate * 75 ? 1024 : 512;
	const frames = Math.max(1, Math.floor((length - N$1) / hop) + 1);
	const bins = 1025;
	const mag = new Float32Array(frames * bins);
	const center = new Float32Array(frames);
	const re = new Float32Array(N$1);
	const im = new Float32Array(N$1);
	report(.04, "Leyendo el espectro…");
	for (let f = 0; f < frames; f++) {
		if (f % 48 === 0) {
			if (cancel()) throw new Error("Cancelado");
			report(.04 + .28 * (f / frames), "Leyendo el espectro…");
			await yieldNow();
		}
		const start = f * hop;
		re.fill(0);
		im.fill(0);
		let midE = 0;
		let sideE = 0;
		const left = channels[0];
		const right = channels[Math.min(1, count - 1)] ?? left;
		for (let i = 0; i < N$1; i++) {
			const at = start + i;
			const l = at < length ? left[at] ?? 0 : 0;
			const r = at < length ? right[at] ?? 0 : 0;
			const mid = (l + r) * .5;
			const side = (l - r) * .5;
			midE += mid * mid;
			sideE += side * side;
			re[i] = mid * (WINDOW$1[i] ?? 0);
		}
		center[f] = midE / (midE + sideE + 1e-9);
		fft(re, im, false);
		for (let k = 0; k < bins; k++) mag[f * bins + k] = Math.hypot(re[k] ?? 0, im[k] ?? 0);
	}
	const harm = new Float32Array(mag.length);
	const perc = new Float32Array(mag.length);
	const scratch = /* @__PURE__ */ new Float64Array(19);
	const radiusT = 8;
	const radiusF = 8;
	report(.34, "Separando armónicos y golpes…");
	for (let k = 0; k < bins; k++) {
		if (k % 32 === 0) {
			if (cancel()) throw new Error("Cancelado");
			report(.34 + .16 * (k / bins), "Separando armónicos y golpes…");
			await yieldNow();
		}
		for (let f = 0; f < frames; f++) {
			let n = 0;
			for (let o = -8; o <= radiusT; o++) {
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
			report(.5 + .12 * (f / frames), "Separando armónicos y golpes…");
			await yieldNow();
		}
		for (let k = 0; k < bins; k++) {
			let n = 0;
			for (let o = -8; o <= radiusF; o++) {
				const kk = Math.min(1024, Math.max(0, k + o));
				scratch[n] = mag[f * bins + kk] ?? 0;
				n += 1;
			}
			perc[f * bins + k] = medianSorted(scratch, n);
		}
	}
	const freqV = new Float32Array(bins);
	const freqB = new Float32Array(bins);
	for (let k = 0; k < bins; k++) {
		const freq = k * sampleRate / N$1;
		freqV[k] = vocalWeight(freq);
		freqB[k] = bassWeight(freq);
	}
	const out = {
		vocals: channels.map(() => new Float32Array(length)),
		drums: channels.map(() => new Float32Array(length)),
		bass: channels.map(() => new Float32Array(length)),
		other: channels.map(() => new Float32Array(length))
	};
	const norm = new Float32Array(length);
	const frame = new Float32Array(N$1);
	const maskV = new Float32Array(bins);
	const maskB = new Float32Array(bins);
	const maskD = new Float32Array(bins);
	const smoothV = new Float32Array(bins);
	const smoothB = new Float32Array(bins);
	const stemsToRender = [
		"vocals",
		"bass",
		"drums"
	];
	for (let s = 0; s < stemsToRender.length; s++) {
		const id = stemsToRender[s];
		smoothV.fill(0);
		smoothB.fill(0);
		norm.fill(0);
		for (let c = 0; c < count; c++) {
			const dest = out[id][c];
			dest.fill(0);
			smoothV.fill(0);
			smoothB.fill(0);
			const src = channels[c] ?? channels[0];
			for (let f = 0; f < frames; f++) {
				if (f % 36 === 0) {
					if (cancel()) throw new Error("Cancelado");
					report(.64 + .28 * ((s + f / frames) / stemsToRender.length), "Reconstruyendo voces, bajo y batería…");
					await yieldNow();
				}
				const start = f * hop;
				re.fill(0);
				im.fill(0);
				for (let i = 0; i < N$1; i++) {
					const at = start + i;
					frame[i] = at < length ? src[at] ?? 0 : 0;
					re[i] = (frame[i] ?? 0) * (WINDOW$1[i] ?? 0);
				}
				fft(re, im, false);
				const cW = Math.pow(center[f] ?? 0, 1.35);
				for (let k = 0; k < bins; k++) {
					const h = harm[f * bins + k] ?? 0;
					const p = perc[f * bins + k] ?? 0;
					const hp = h * h / (h * h + p * p + 1e-8);
					const pp = 1 - hp;
					const v = hp * (freqV[k] ?? 0) * (.25 + .75 * cW);
					const b = hp * (freqB[k] ?? 0) * (.45 + .55 * (center[f] ?? 0));
					const d = pp * (.35 + .65 * (1 - (freqB[k] ?? 0) * .45));
					smoothV[k] = (smoothV[k] ?? 0) * .55 + v * .45;
					smoothB[k] = (smoothB[k] ?? 0) * .55 + b * .45;
					maskV[k] = smoothV[k] ?? 0;
					maskB[k] = smoothB[k] ?? 0;
					maskD[k] = d;
					const sum = (maskV[k] ?? 0) + (maskB[k] ?? 0) + (maskD[k] ?? 0);
					if (sum > .92) {
						const scale = .92 / sum;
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
					if (k > 0 && k < N$1 / 2) {
						re[N$1 - k] = (re[N$1 - k] ?? 0) * m;
						im[N$1 - k] = (im[N$1 - k] ?? 0) * m;
					}
				}
				fft(re, im, true);
				for (let i = 0; i < N$1; i++) {
					const at = start + i;
					if (at >= length) break;
					const w = WINDOW$1[i] ?? 0;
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
		const src = channels[c] ?? channels[0];
		const other = out.other[c];
		const vocals = out.vocals[c];
		const bass = out.bass[c];
		const drums = out.drums[c];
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
	return {
		stems: out,
		sampleRate,
		trimmed
	};
}
function clampSample(sample) {
	if (!Number.isFinite(sample)) return 0;
	return Math.max(-1, Math.min(1, sample));
}
function peakNormalize(channels, target = .89) {
	let peak = 0;
	for (const ch of channels) for (let i = 0; i < ch.length; i++) peak = Math.max(peak, Math.abs(ch[i] ?? 0));
	if (peak < 1e-5) return channels;
	const gain = target / peak;
	return channels.map((ch) => {
		const out = new Float32Array(ch.length);
		for (let i = 0; i < ch.length; i++) out[i] = (ch[i] ?? 0) * gain;
		return out;
	});
}
function mixPeaks(channels, buckets = 160) {
	const length = channels[0]?.length ?? 0;
	if (length === 0) return [];
	const size = Math.max(1, Math.floor(length / buckets));
	const peaks = [];
	for (let b = 0; b < buckets; b++) {
		const start = b * size;
		const end = Math.min(length, start + size);
		let peak = 0;
		for (let i = start; i < end; i += 4) for (const ch of channels) peak = Math.max(peak, Math.abs(ch[i] ?? 0));
		peaks.push(peak);
	}
	return peaks;
}
var N = 2048;
var WINDOW = hann(N);
function downsampleMono(channels, sampleRate, target = 22050) {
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
function hzToMidi(freq) {
	return Math.round(69 + 12 * Math.log2(freq / 440));
}
function detectPitch(frame, sampleRate, minHz, maxHz) {
	const re = new Float32Array(N);
	const im = new Float32Array(N);
	let rms = 0;
	for (let i = 0; i < N; i++) {
		const s = (frame[i] ?? 0) * (WINDOW[i] ?? 0);
		re[i] = s;
		rms += s * s;
	}
	rms = Math.sqrt(rms / N);
	if (rms < .01) return null;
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
	if (bestLag < 0 || conf < .42) return null;
	const midi = hzToMidi(sampleRate / bestLag);
	if (midi < 24 || midi > 108) return null;
	return {
		midi,
		conf
	};
}
function quantize(value, grid) {
	if (!grid || grid <= 0) return value;
	return Math.max(0, Math.round(value / grid) * grid);
}
function toNotes(segments, bpm, grid) {
	const spb = 60 / bpm;
	const notes = [];
	for (const seg of segments) {
		const durSec = seg.end - seg.start;
		if (durSec < .07) continue;
		const start = quantize(seg.start / spb, grid);
		const duration = Math.max(grid ?? .125, quantize(durSec / spb, grid) || grid || .25);
		notes.push({
			id: uid("n"),
			pitch: seg.midi,
			start,
			duration,
			velocity: Math.max(1, Math.min(127, Math.round(seg.vel)))
		});
	}
	notes.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
	return notes.slice(0, 2400);
}
async function transcribeFloat(channels, sampleRate, mode, bpm, grid, onProgress) {
	const targetRate = 22050;
	const mono = downsampleMono(channels, sampleRate, targetRate);
	const hop = mode === "drums" ? 256 : 512;
	const frames = Math.max(1, Math.floor((mono.length - N) / hop));
	onProgress?.(.1, "Transcribiendo notas…");
	if (mode === "drums") return transcribeDrums(mono, targetRate, hop, frames, bpm, grid, onProgress);
	if (mode === "poly") return transcribePoly(mono, targetRate, hop, frames, bpm, grid, onProgress);
	const minHz = mode === "mono" ? 70 : 80;
	const maxHz = 1100;
	const segments = [];
	let current = null;
	const frame = new Float32Array(N);
	for (let f = 0; f < frames; f++) {
		if (f % 80 === 0) {
			onProgress?.(.1 + .85 * (f / frames), "Transcribiendo notas…");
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
			current = found ? {
				midi: found.midi,
				start: time,
				end: time + hop / targetRate,
				vel,
				misses: 0
			} : null;
		}
	}
	if (current) segments.push(current);
	onProgress?.(1, "Notas listas");
	return toNotes(segments, bpm, grid);
}
function transcribePoly(mono, sampleRate, hop, frames, bpm, grid, onProgress) {
	const active = /* @__PURE__ */ new Map();
	const segments = [];
	const re = new Float32Array(N);
	const im = new Float32Array(N);
	const flush = (midi, item) => {
		segments.push({
			midi,
			start: item.start,
			end: item.end,
			vel: item.vel
		});
	};
	return (async () => {
		for (let f = 0; f < frames; f++) {
			if (f % 40 === 0) {
				onProgress?.(.1 + .85 * (f / frames), "Buscando acordes…");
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
			const present = /* @__PURE__ */ new Set();
			if (rms > .012) {
				fft(re, im, false);
				const peaks = [];
				for (let k = 2; k < 1023; k++) {
					const mag = Math.hypot(re[k] ?? 0, im[k] ?? 0);
					const prev = Math.hypot(re[k - 1] ?? 0, im[k - 1] ?? 0);
					const next = Math.hypot(re[k + 1] ?? 0, im[k + 1] ?? 0);
					if (mag > prev && mag >= next && mag > rms * N * .08) peaks.push({
						freq: k * sampleRate / N,
						mag
					});
				}
				peaks.sort((a, b) => b.mag - a.mag);
				const chosen = [];
				for (const peak of peaks) {
					if (chosen.length >= 4) break;
					if (peak.freq < 70 || peak.freq > 1800) continue;
					if (!chosen.some((c) => {
						const ratio = peak.freq / c.freq;
						const nearest = Math.round(ratio);
						return nearest >= 2 && nearest <= 6 && Math.abs(ratio - nearest) < .045 && peak.mag < c.mag * 1.6;
					})) chosen.push(peak);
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
				} else active.set(midi, {
					start: time,
					end: time + hop / sampleRate,
					vel,
					misses: 0
				});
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
function transcribeDrums(mono, sampleRate, hop, frames, bpm, grid, onProgress) {
	const re = new Float32Array(N);
	const im = new Float32Array(N);
	const flux = [];
	let prev = new Float32Array(N / 2);
	return (async () => {
		for (let f = 0; f < frames; f++) {
			if (f % 60 === 0) {
				onProgress?.(.1 + .7 * (f / frames), "Detectando golpes…");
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
		const notes = [];
		let last = -1;
		for (let f = 2; f < flux.length - 1; f++) {
			const v = flux[f] ?? 0;
			if (v < mean * 1.35) continue;
			if (v < (flux[f - 1] ?? 0) || v < (flux[f + 1] ?? 0)) continue;
			const time = f * hop / sampleRate;
			if (last >= 0 && time - last < .07) continue;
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
				const freq = k * sampleRate / N;
				const e = (re[k] ?? 0) ** 2 + (im[k] ?? 0) ** 2;
				if (freq < 160) low += e;
				else if (freq < 2800) mid += e;
				else high += e;
			}
			let midi = 38;
			if (low > mid * .8 && low > high) midi = 36;
			else if (high > mid * .9 && high > low * 1.2) midi = 42;
			const vel = Math.max(48, Math.min(124, Math.round(50 + v / (mean + 1e-6) * 18)));
			notes.push({
				midi,
				start: time,
				end: time + .12,
				vel
			});
		}
		onProgress?.(1, "Golpes listos");
		return toNotes(notes, bpm, grid);
	})();
}
function detectBpm(channels, sampleRate) {
	const mono = downsampleMono(channels, sampleRate, 11025);
	const hop = Math.floor(110.25);
	const env = [];
	let prev = 0;
	for (let i = 0; i + hop < mono.length; i += hop) {
		let e = 0;
		for (let j = 0; j < hop; j += 2) e += (mono[i + j] ?? 0) ** 2;
		e = Math.sqrt(e / hop);
		env.push(Math.max(0, e - prev));
		prev = e * .8 + prev * .2;
	}
	const minLag = Math.round(6e3 / 180);
	const maxLag = Math.round(6e3 / 70);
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
function crc32(data) {
	let c = 0xffffffff;
	for (let i = 0; i < data.length; i++) {
		c ^= data[i];
		for (let k = 0; k < 8; k++) c = c >>> 1 ^ 0xedb88320 & -(c & 1);
	}
	return (c ^ 0xffffffff) >>> 0;
}
function u16(n) {
	return [n & 255, n >> 8 & 255];
}
function u32(n) {
	return [
		n & 255,
		n >> 8 & 255,
		n >> 16 & 255,
		n >> 24 & 255
	];
}
/** Uncompressed ZIP (store). Enough for a handful of WAV/MIDI stems. */
function zipStore(files) {
	const encoder = new TextEncoder();
	const locals = [];
	const centrals = [];
	let offset = 0;
	for (const file of files) {
		const name = encoder.encode(file.name);
		const crc = crc32(file.data);
		const size = file.data.length;
		const local = [
			...u32(67324752),
			...u16(20),
			...u16(0),
			...u16(0),
			...u16(0),
			...u16(0),
			...u32(crc),
			...u32(size),
			...u32(size),
			...u16(name.length),
			...u16(0)
		];
		const localBytes = new Uint8Array(local.length + name.length + size);
		localBytes.set(local, 0);
		localBytes.set(name, local.length);
		localBytes.set(file.data, local.length + name.length);
		locals.push(localBytes);
		const central = [
			...u32(33639248),
			...u16(20),
			...u16(20),
			...u16(0),
			...u16(0),
			...u16(0),
			...u16(0),
			...u32(crc),
			...u32(size),
			...u32(size),
			...u16(name.length),
			...u16(0),
			...u16(0),
			...u16(0),
			...u16(0),
			...u32(0),
			...u32(offset),
			...Array.from(name)
		];
		centrals.push(...central);
		offset += localBytes.length;
	}
	const centralStart = offset;
	const end = [
		...u32(0x6054b50),
		...u16(0),
		...u16(0),
		...u16(files.length),
		...u16(files.length),
		...u32(centrals.length),
		...u32(centralStart),
		...u16(0)
	];
	const out = new Uint8Array(offset + centrals.length + end.length);
	let cursor = 0;
	for (const local of locals) {
		out.set(local, cursor);
		cursor += local.length;
	}
	out.set(centrals, cursor);
	cursor += centrals.length;
	out.set(end, cursor);
	return out;
}
var PPQ = 480;
function readVarLen(data, index) {
	let value = 0;
	let b = 0;
	let i = index;
	do {
		if (i >= data.length) break;
		b = data[i] ?? 0;
		i += 1;
		value = value << 7 | b & 127;
	} while (b & 128);
	return {
		value,
		index: i
	};
}
function writeVarLen(value) {
	let n = Math.max(0, Math.floor(value));
	const bytes = [n & 127];
	n >>= 7;
	while (n > 0) {
		bytes.unshift(n & 127 | 128);
		n >>= 7;
	}
	return bytes;
}
function parseTrack(data, ppq) {
	let i = 0;
	let tick = 0;
	let status = 0;
	const programs = Array.from({ length: 16 }, () => 0);
	const open = /* @__PURE__ */ new Map();
	const notes = [];
	let name = "";
	let tempo;
	const close = (channel, pitch, at) => {
		const key = `${channel}:${pitch}`;
		const first = open.get(key)?.shift();
		if (!first) return;
		const beats = Math.max(1 / 64, (at - first.tick) / ppq);
		notes.push({
			pitch,
			start: first.tick / ppq,
			duration: beats,
			velocity: first.vel,
			channel
		});
	};
	while (i < data.length) {
		const delta = readVarLen(data, i);
		i = delta.index;
		tick += delta.value;
		if (i >= data.length) break;
		let byte = data[i] ?? 0;
		if (byte & 128) {
			status = byte;
			i += 1;
		} else byte = status;
		if (byte === 255) {
			const type = data[i] ?? 0;
			i += 1;
			const len = readVarLen(data, i);
			i = len.index;
			const payload = data.subarray(i, i + len.value);
			i += len.value;
			if (type === 47) break;
			if (type === 3) name = new TextDecoder().decode(payload);
			if (type === 81 && payload.length >= 3) tempo = (payload[0] ?? 0) << 16 | (payload[1] ?? 0) << 8 | (payload[2] ?? 0);
			continue;
		}
		if (byte === 240 || byte === 247) {
			const len = readVarLen(data, i);
			i = len.index + len.value;
			continue;
		}
		const kind = byte & 240;
		const channel = byte & 15;
		const needsOne = kind === 192 || kind === 208;
		const d1 = data[i] ?? 0;
		i += 1;
		const d2 = needsOne ? 0 : data[i] ?? 0;
		if (!needsOne) i += 1;
		if (kind === 192) programs[channel] = d1;
		else if (kind === 144 && d2 > 0) {
			const key = `${channel}:${d1}`;
			const stack = open.get(key) ?? [];
			stack.push({
				tick,
				vel: d2
			});
			open.set(key, stack);
		} else if (kind === 128 || kind === 144 && d2 === 0) close(channel, d1, tick);
	}
	for (const [key, stack] of open) {
		const [channelText, pitchText] = key.split(":");
		const channel = Number(channelText);
		const pitch = Number(pitchText);
		for (const item of stack) close(channel, pitch, item.tick + ppq);
	}
	notes[0]?.channel;
	return {
		notes,
		name,
		programs,
		tempo
	};
}
function parseMidi(data) {
	if (data.length < 14 || String.fromCharCode(data[0], data[1], data[2], data[3]) !== "MThd") throw new Error("Ese archivo no parece un MIDI estándar.");
	const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
	const format = view.getUint16(8);
	const trackCount = view.getUint16(10);
	let division = view.getUint16(12);
	if (division & 32768) division = 480;
	const ppq = division || 480;
	let offset = 14;
	const chunks = [];
	for (let t = 0; t < trackCount && offset + 8 <= data.length; t++) {
		const id = String.fromCharCode(data[offset], data[offset + 1], data[offset + 2], data[offset + 3]);
		const length = view.getUint32(offset + 4);
		const body = data.subarray(offset + 8, offset + 8 + length);
		if (id === "MTrk") chunks.push(body);
		offset += 8 + length;
	}
	const parsed = chunks.map((chunk) => parseTrack(chunk, ppq));
	const tempoEventUs = parsed.find((p) => p.tempo)?.tempo ?? 5e5;
	const bpm = Math.round(Math.min(240, Math.max(40, 6e7 / tempoEventUs)));
	let tracks = [];
	if (format === 0 && parsed[0]) {
		const byChannel = /* @__PURE__ */ new Map();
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
	} else parsed.forEach((track) => {
		if (track.notes.length === 0) return;
		const channel = track.notes[0]?.channel ?? 0;
		const name = track.name.trim() || (channel === 9 ? "Batería" : `Pista ${tracks.length + 1}`);
		tracks.push(toTrack(name, channel, track.programs[channel] ?? 0, track.notes, tracks.length));
	});
	if (tracks.length === 0) tracks = [toTrack("Pista 1", 0, 0, [], 0)];
	let end = 8;
	for (const track of tracks) for (const note of track.notes) end = Math.max(end, note.start + note.duration);
	return {
		name: "MIDI importado",
		bpm,
		bars: Math.max(4, Math.ceil(end / 4)),
		tracks
	};
}
function toTrack(name, channel, program, notes, index) {
	return {
		id: uid("trk"),
		name,
		program: channel === 9 ? 0 : program & 127,
		channel,
		mute: false,
		solo: false,
		volume: .82,
		tone: toneAt(index),
		notes: notes.map((note) => ({
			id: uid("n"),
			pitch: note.pitch & 127,
			start: Math.max(0, note.start),
			duration: Math.max(1 / 32, note.duration),
			velocity: Math.max(1, Math.min(127, note.velocity))
		}))
	};
}
function encodeTrack(events) {
	const sorted = [...events].sort((a, b) => a.tick - b.tick || a.order - b.order);
	const bytes = [];
	let last = 0;
	for (const event of sorted) {
		const tick = Math.max(last, event.tick);
		bytes.push(...writeVarLen(tick - last), ...event.data);
		last = tick;
	}
	bytes.push(0, 255, 47, 0);
	const body = new Uint8Array(bytes);
	const out = new Uint8Array(8 + body.length);
	out.set([
		77,
		84,
		114,
		107
	], 0);
	new DataView(out.buffer).setUint32(4, body.length);
	out.set(body, 8);
	return out;
}
function textMeta(type, text) {
	const bytes = Array.from(new TextEncoder().encode(text));
	return [
		255,
		type,
		...writeVarLen(bytes.length),
		...bytes
	];
}
function tempoEvent(bpm) {
	const us = Math.max(1, Math.round(6e7 / bpm));
	return [
		255,
		81,
		3,
		us >> 16 & 255,
		us >> 8 & 255,
		us & 255
	];
}
function noteEvents(track) {
	const events = [];
	const channel = track.channel & 15;
	if (channel !== 9) events.push({
		tick: 0,
		order: 1,
		data: [192 | channel, track.program & 127]
	});
	for (const note of track.notes) {
		const on = Math.max(0, Math.round(note.start * PPQ));
		const off = Math.max(on + 1, Math.round((note.start + note.duration) * PPQ));
		const vel = Math.max(1, Math.min(127, Math.round(note.velocity)));
		events.push({
			tick: on,
			order: 3,
			data: [
				144 | channel,
				note.pitch & 127,
				vel
			]
		});
		events.push({
			tick: off,
			order: 2,
			data: [
				128 | channel,
				note.pitch & 127,
				0
			]
		});
	}
	return events;
}
function header(format, tracks) {
	const out = /* @__PURE__ */ new Uint8Array(14);
	const view = new DataView(out.buffer);
	out.set([
		77,
		84,
		104,
		100
	], 0);
	view.setUint32(4, 6);
	view.setUint16(8, format);
	view.setUint16(10, tracks);
	view.setUint16(12, PPQ);
	return out;
}
function concat(parts) {
	const total = parts.reduce((sum, part) => sum + part.length, 0);
	const out = new Uint8Array(total);
	let offset = 0;
	for (const part of parts) {
		out.set(part, offset);
		offset += part.length;
	}
	return out;
}
function writeMidi(project, mode, onlyId) {
	const source = onlyId ? project.tracks.filter((track) => track.id === onlyId) : project.tracks;
	const tracks = source.length > 0 ? source : project.tracks.slice(0, 1);
	if (mode === "single") {
		const events = [{
			tick: 0,
			order: 0,
			data: tempoEvent(project.bpm)
		}, {
			tick: 0,
			order: 0,
			data: textMeta(3, project.name || "Meow Stems")
		}];
		for (const track of tracks) events.push(...noteEvents(track));
		return concat([header(0, 1), encodeTrack(events)]);
	}
	const tempo = encodeTrack([{
		tick: 0,
		order: 0,
		data: textMeta(3, "Tempo")
	}, {
		tick: 0,
		order: 0,
		data: tempoEvent(project.bpm)
	}]);
	const bodies = tracks.map((track) => encodeTrack([{
		tick: 0,
		order: 0,
		data: textMeta(3, track.name)
	}, ...noteEvents(track)]));
	return concat([
		header(1, bodies.length + 1),
		tempo,
		...bodies
	]);
}
function emptyTrack(index, name) {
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
		volume: .84,
		tone: toneAt(index)
	};
}
function note(pitch, start, duration, velocity = 100) {
	return {
		id: uid("n"),
		pitch,
		start,
		duration,
		velocity
	};
}
function track(index, name, program, channel, volume, notes) {
	return {
		id: uid("trk"),
		name,
		program,
		channel,
		notes,
		mute: false,
		solo: false,
		volume,
		tone: toneAt(index)
	};
}
function drums() {
	const notes = [];
	for (let bar = 0; bar < 8; bar++) {
		const b = bar * 4;
		notes.push(note(36, b, .18, 120));
		notes.push(note(36, b + (bar % 2 === 0 ? 2.5 : 2), .14, 104));
		notes.push(note(38, b + 1, .16, 112));
		notes.push(note(38, b + 3, .16, 100));
		for (let step = 0; step < 8; step++) {
			const open = step === 7;
			notes.push(note(open ? 46 : 42, b + step * .5, .1, step % 2 === 0 ? 86 : 58));
		}
	}
	return notes;
}
function bass() {
	const sections = [
		{
			root: 36,
			third: 3,
			bars: [0, 1]
		},
		{
			root: 44,
			third: 4,
			bars: [2, 3]
		},
		{
			root: 46,
			third: 4,
			bars: [4, 5]
		},
		{
			root: 43,
			third: 3,
			bars: [6, 7]
		}
	];
	const notes = [];
	for (const section of sections) for (const bar of section.bars) {
		const b = bar * 4;
		notes.push(note(section.root, b, .85, 114));
		notes.push(note(section.root, b + 1, .35, 88));
		notes.push(note(section.root + 7, b + 1.5, .4, 98));
		notes.push(note(section.root + section.third, b + 2.25, .45, 104));
		notes.push(note(section.root + 10, b + 3, .35, 92));
		notes.push(note(section.root + 12, b + 3.5, .3, 84));
	}
	return notes;
}
function keys() {
	const chords = [
		{
			start: 0,
			tones: [
				60,
				63,
				67
			]
		},
		{
			start: 8,
			tones: [
				56,
				60,
				63
			]
		},
		{
			start: 16,
			tones: [
				58,
				62,
				65
			]
		},
		{
			start: 24,
			tones: [
				55,
				58,
				62
			]
		}
	];
	const notes = [];
	for (const chord of chords) for (let bar = 0; bar < 2; bar++) for (const off of [0, 2]) for (const pitch of chord.tones) notes.push(note(pitch, chord.start + bar * 4 + off, 1.35, 70));
	return notes;
}
function melody() {
	const phrase = [
		[
			67,
			0,
			.5
		],
		[
			70,
			.5,
			.5
		],
		[
			72,
			1,
			1
		],
		[
			70,
			2,
			.5
		],
		[
			67,
			2.5,
			.5
		],
		[
			63,
			3,
			1
		],
		[
			60,
			4,
			.5
		],
		[
			63,
			4.5,
			.5
		],
		[
			67,
			5,
			1
		],
		[
			65,
			6,
			.5
		],
		[
			63,
			6.5,
			.5
		],
		[
			60,
			7,
			1
		]
	];
	const shifts = [
		0,
		3,
		5,
		-2
	];
	const notes = [];
	shifts.forEach((shift, index) => {
		for (const [pitch, start, duration] of phrase) notes.push(note(pitch + shift, start + index * 8, duration, index === 3 ? 108 : 96));
	});
	notes.push(note(72, 30, 1.5, 110));
	notes.push(note(67, 31.5, .4, 90));
	return notes;
}
function demoProject() {
	return {
		name: "Gato Nocturno",
		bpm: 96,
		bars: 8,
		tracks: [
			track(0, "Batería", 0, 9, .72, drums()),
			track(1, "Bajo", 33, 0, .86, bass()),
			track(2, "Teclas", 4, 1, .52, keys()),
			track(3, "Flauta", 73, 2, .7, melody())
		]
	};
}
/** Synthetic mix so stem split can be tried without a file. 8 seconds, 120 BPM. */
function demoMix(sampleRate = 44100) {
	const duration = 8;
	const length = Math.floor(sampleRate * duration);
	const left = new Float32Array(length);
	const right = new Float32Array(length);
	const addTone = (freq, amp, start, dur, pan) => {
		const a0 = Math.floor(start * sampleRate);
		const a1 = Math.min(length, Math.floor((start + dur) * sampleRate));
		const gl = Math.cos((pan + 1) * Math.PI / 4);
		const gr = Math.sin((pan + 1) * Math.PI / 4);
		for (let i = a0; i < a1; i++) {
			const t = (i - a0) / sampleRate;
			const env = Math.min(1, t / .02) * Math.min(1, (dur - t) / .08);
			const s = Math.sin(2 * Math.PI * freq * (i / sampleRate)) * amp * env;
			left[i] = (left[i] ?? 0) + s * gl;
			right[i] = (right[i] ?? 0) + s * gr;
		}
	};
	const burst = (start, dur, amp, low) => {
		const a0 = Math.floor(start * sampleRate);
		const a1 = Math.min(length, Math.floor((start + dur) * sampleRate));
		for (let i = a0; i < a1; i++) {
			const t = (i - a0) / sampleRate;
			const env = Math.exp(-t * (low ? 18 : 46));
			const noise = Math.random() * 2 - 1;
			const body = low ? Math.sin(2 * Math.PI * (90 - t * 400) * (i / sampleRate)) * .8 : 0;
			const s = (noise * (low ? .25 : .55) + body) * amp * env;
			left[i] = (left[i] ?? 0) + s;
			right[i] = (right[i] ?? 0) + s * (low ? 1 : .92);
		}
	};
	addTone(65.41, .28, 0, duration, 0);
	addTone(98, .12, 4, 4, 0);
	[
		392,
		466.16,
		523.25,
		466.16,
		392,
		349.23,
		311.13,
		392
	].forEach((freq, i) => addTone(freq, .16, i, .82, 0));
	addTone(311.13, .11, 0, duration, -.9);
	addTone(392, .11, 0, duration, .9);
	addTone(466.16, .06, 0, duration, .45);
	for (let step = 0; step < 16; step++) {
		const t = step * .5;
		if (step % 4 === 0) burst(t, .22, .85, true);
		else if (step % 4 === 2) burst(t, .16, .55, false);
		else burst(t, .05, .28, false);
	}
	return {
		channels: [left, right],
		sampleRate
	};
}
var SESSION = "meow-stems-session-v1";
var LIBRARY = "meow-stems-library-v1";
function isProject(value) {
	if (!value || typeof value !== "object") return false;
	const project = value;
	return typeof project.name === "string" && typeof project.bpm === "number" && Array.isArray(project.tracks);
}
function saveSession(project) {
	try {
		localStorage.setItem(SESSION, JSON.stringify(project));
	} catch {}
}
function readSession() {
	try {
		const raw = localStorage.getItem(SESSION);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return isProject(parsed) ? parsed : null;
	} catch {
		return null;
	}
}
function readLibrary() {
	try {
		const raw = localStorage.getItem(LIBRARY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => {
			if (!item || typeof item !== "object") return false;
			const row = item;
			return typeof row.name === "string" && isProject(row.project);
		});
	} catch {
		return [];
	}
}
function writeLibrary(items) {
	localStorage.setItem(LIBRARY, JSON.stringify(items.slice(0, 10)));
}
var demo = demoProject();
function mapTrack(tracks, id, fn) {
	return tracks.map((track) => track.id === id ? fn(track) : track);
}
function growBars(bars, notes) {
	let end = bars * 4;
	for (const note of notes) end = Math.max(end, note.start + note.duration);
	return clamp(Math.ceil(end / 4), 1, 128);
}
var useStudio = create((set) => ({
	mode: "estudio",
	name: demo.name,
	bpm: demo.bpm,
	bars: demo.bars,
	snap: .25,
	noteLength: 1,
	cursor: 0,
	loop: true,
	record: false,
	kbOctave: 4,
	viewLow: 48,
	pxPerBeat: 36,
	activeTrackId: demo.tracks[3]?.id ?? demo.tracks[0].id,
	tracks: demo.tracks,
	selectedNoteId: null,
	sourceName: "",
	sourceDuration: 0,
	sourceRate: 0,
	sourcePeaks: [],
	sourceId: null,
	stemPeaks: {},
	stemIds: {},
	normalizeStems: false,
	quantizeImport: true,
	importBpm: 120,
	status: "Gato Nocturno está cargado. Dale a reproducir.",
	progress: 0,
	busy: false,
	error: "",
	setMode: (mode) => set({ mode }),
	setName: (name) => set({ name }),
	setBpm: (bpm) => set({ bpm: clamp(Math.round(bpm) || 120, 40, 240) }),
	setBars: (bars) => set({ bars: clamp(Math.round(bars) || 4, 1, 128) }),
	setSnap: (snap) => set({ snap }),
	setNoteLength: (noteLength) => set({ noteLength }),
	setCursor: (cursor) => set({ cursor: Math.max(0, cursor) }),
	setLoop: (loop) => set({ loop }),
	setRecord: (record) => set({ record }),
	setOctave: (kbOctave) => set({ kbOctave: clamp(kbOctave, 1, 7) }),
	setViewLow: (viewLow) => set({ viewLow: clamp(Math.round(viewLow), 0, 108) }),
	setZoom: (pxPerBeat) => set({ pxPerBeat: clamp(pxPerBeat, 16, 88) }),
	setActive: (activeTrackId) => set({
		activeTrackId,
		selectedNoteId: null
	}),
	selectNote: (selectedNoteId) => set({ selectedNoteId }),
	patchTrack: (id, patch) => set((state) => ({ tracks: mapTrack(state.tracks, id, (track) => ({
		...track,
		...patch
	})) })),
	addNote: (trackId, note) => set((state) => {
		const tracks = mapTrack(state.tracks, trackId, (track) => ({
			...track,
			notes: [...track.notes, note]
		}));
		const owner = tracks.find((track) => track.id === trackId);
		return {
			tracks,
			bars: owner ? growBars(state.bars, owner.notes) : state.bars,
			selectedNoteId: note.id,
			activeTrackId: trackId
		};
	}),
	updateNote: (trackId, noteId, patch) => set((state) => {
		const tracks = mapTrack(state.tracks, trackId, (track) => ({
			...track,
			notes: track.notes.map((note) => note.id === noteId ? {
				...note,
				...patch
			} : note)
		}));
		const owner = tracks.find((track) => track.id === trackId);
		return {
			tracks,
			bars: owner ? growBars(state.bars, owner.notes) : state.bars
		};
	}),
	deleteNote: (trackId, noteId) => set((state) => ({
		tracks: mapTrack(state.tracks, trackId, (track) => ({
			...track,
			notes: track.notes.filter((note) => note.id !== noteId)
		})),
		selectedNoteId: state.selectedNoteId === noteId ? null : state.selectedNoteId
	})),
	addTrack: () => set((state) => {
		const track = emptyTrack(state.tracks.length);
		return {
			tracks: [...state.tracks, track],
			activeTrackId: track.id,
			selectedNoteId: null
		};
	}),
	duplicateTrack: (id) => set((state) => {
		const source = state.tracks.find((track) => track.id === id);
		if (!source) return {};
		const copy = {
			...source,
			id: uid("trk"),
			name: `${source.name} copia`,
			channel: source.channel === 9 ? 9 : Math.min(15, state.tracks.length + 1 === 9 ? 10 : state.tracks.length),
			tone: toneAt(state.tracks.length),
			notes: source.notes.map((note) => ({
				...note,
				id: uid("n")
			}))
		};
		return {
			tracks: [...state.tracks, copy],
			activeTrackId: copy.id
		};
	}),
	removeTrack: (id) => set((state) => {
		const tracks = state.tracks.filter((track) => track.id !== id);
		const next = tracks.length > 0 ? tracks : [emptyTrack(0)];
		return {
			tracks: next,
			activeTrackId: next.some((track) => track.id === state.activeTrackId) ? state.activeTrackId : next[0].id,
			selectedNoteId: null
		};
	}),
	transpose: (id, semis) => set((state) => ({ tracks: mapTrack(state.tracks, id, (track) => track.channel === 9 ? track : {
		...track,
		notes: track.notes.map((note) => ({
			...note,
			pitch: clamp(note.pitch + semis, 0, 127)
		}))
	}) })),
	quantizeTrack: (id) => set((state) => ({ tracks: mapTrack(state.tracks, id, (track) => ({
		...track,
		notes: track.notes.map((note) => {
			const start = Math.max(0, Math.round(note.start / state.snap) * state.snap);
			const duration = Math.max(state.snap, Math.round(note.duration / state.snap) * state.snap);
			return {
				...note,
				start,
				duration
			};
		})
	})) })),
	scaleVelocity: (id, factor) => set((state) => ({ tracks: mapTrack(state.tracks, id, (track) => ({
		...track,
		notes: track.notes.map((note) => ({
			...note,
			velocity: clamp(Math.round(note.velocity * factor), 1, 127)
		}))
	})) })),
	loadTracks: (name, bpm, bars, tracks) => set({
		name,
		bpm: clamp(Math.round(bpm) || 120, 40, 240),
		bars: clamp(bars, 1, 128),
		tracks: tracks.length > 0 ? tracks : [emptyTrack(0)],
		activeTrackId: tracks[0]?.id ?? "",
		selectedNoteId: null,
		cursor: 0,
		mode: "estudio"
	}),
	setAudioMeta: (meta) => set({
		...meta,
		stemIds: {},
		stemPeaks: {},
		error: ""
	}),
	setStems: (stemIds, stemPeaks) => set({
		stemIds,
		stemPeaks
	}),
	setNormalize: (normalizeStems) => set({ normalizeStems }),
	setQuantizeImport: (quantizeImport) => set({ quantizeImport }),
	setImportBpm: (importBpm) => set({ importBpm: clamp(Math.round(importBpm) || 120, 40, 240) }),
	setStatus: (status, progress) => set({
		status,
		error: "",
		...progress === void 0 ? {} : { progress }
	}),
	setBusy: (busy) => set({ busy }),
	setError: (error) => set({
		error,
		busy: false
	})
}));
function snapshotProject() {
	const state = useStudio.getState();
	return {
		name: state.name,
		bpm: state.bpm,
		bars: state.bars,
		tracks: state.tracks
	};
}
function activeTrack() {
	const state = useStudio.getState();
	return state.tracks.find((track) => track.id === state.activeTrackId) ?? state.tracks[0];
}
var cancelFlag = false;
var STEM_PROGRAM = {
	vocals: {
		program: 53,
		channel: 2,
		name: "Voces"
	},
	drums: {
		program: 0,
		channel: 9,
		name: "Batería"
	},
	bass: {
		program: 33,
		channel: 0,
		name: "Bajo"
	},
	other: {
		program: 0,
		channel: 1,
		name: "Otros"
	}
};
function requestCancel() {
	cancelFlag = true;
}
function slug(name) {
	return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "meow-stems";
}
function downloadBytes(data, filename, mime) {
	const copy = new Uint8Array(data.byteLength);
	copy.set(data);
	const blob = new Blob([copy], { type: mime });
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = filename;
	document.body.appendChild(anchor);
	anchor.click();
	anchor.remove();
	setTimeout(() => URL.revokeObjectURL(url), 2e3);
}
async function seek(beat) {
	const was = engine.playing;
	const loop = useStudio.getState().loop;
	engine.stop();
	useStudio.getState().setCursor(Math.max(0, beat));
	if (!was) return;
	await engine.resume();
	engine.play(snapshotProject(), Math.max(0, beat), loop);
}
async function togglePlay() {
	if (engine.playing) {
		const beat = engine.beat;
		engine.stop();
		useStudio.getState().setCursor(beat);
		return;
	}
	stopBuffer();
	const state = useStudio.getState();
	await engine.resume();
	engine.play(snapshotProject(), state.cursor, state.loop);
}
function stopToStart() {
	engine.stop();
	stopBuffer();
	useStudio.getState().setCursor(0);
}
function playPitch(midi) {
	const state = useStudio.getState();
	const track = activeTrack();
	if (!track) return;
	engine.preview(track, midi);
	if (!state.record || state.mode !== "estudio") return;
	const beat = engine.playing ? engine.beat : state.cursor;
	const start = Math.max(0, Math.round(beat / state.snap) * state.snap);
	const note = {
		id: uid("n"),
		pitch: Math.max(0, Math.min(127, midi)),
		start,
		duration: state.noteLength,
		velocity: 104
	};
	state.addNote(track.id, note);
	if (!engine.playing) state.setCursor(start + state.noteLength);
}
var phraseToken = 0;
function playPhrase(track) {
	const token = ++phraseToken;
	(track.channel === 9 ? [
		36,
		38,
		42,
		46
	] : [
		60,
		64,
		67,
		72
	]).forEach((midi, index) => {
		window.setTimeout(() => {
			if (token !== phraseToken) return;
			engine.preview(track, midi);
		}, index * 150);
	});
}
async function changeInstrument(id, patch) {
	const playing = engine.playing;
	const beat = playing ? engine.beat : useStudio.getState().cursor;
	const loop = useStudio.getState().loop;
	useStudio.getState().patchTrack(id, patch);
	const track = useStudio.getState().tracks.find((item) => item.id === id);
	if (!track) return;
	const label = track.channel === 9 ? "batería" : programName(track.program);
	await engine.resume();
	if (playing) {
		phraseToken += 1;
		engine.play(snapshotProject(), beat, loop);
		useStudio.getState().setStatus(`«${track.name}» ahora suena con ${label}.`);
		return;
	}
	playPhrase(track);
	useStudio.getState().setStatus(`Probando ${label} en «${track.name}».`);
}
async function auditionTrack(id) {
	const track = useStudio.getState().tracks.find((item) => item.id === id);
	if (!track || engine.playing) return;
	await engine.resume();
	playPhrase(track);
}
async function importFile(file) {
	const state = useStudio.getState();
	if (state.busy) return;
	const lower = file.name.toLowerCase();
	state.setError("");
	try {
		if (lower.endsWith(".mid") || lower.endsWith(".midi")) {
			const parsed = parseMidi(new Uint8Array(await file.arrayBuffer()));
			parsed.name = file.name.replace(/\.(mid|midi)$/i, "");
			useStudio.getState().loadTracks(parsed.name, parsed.bpm, parsed.bars, parsed.tracks);
			useStudio.getState().setStatus(`MIDI importado: ${parsed.tracks.length} pistas.`);
			saveSession(snapshotProject());
			return;
		}
		state.setBusy(true);
		state.setStatus("Decodificando audio…", .2);
		await engine.resume();
		const ctx = engine.context();
		const raw = await file.arrayBuffer();
		const buffer = await decodeImportedAudio(ctx, file.name, raw);
		rememberSource(buffer, file.name);
		const where = useStudio.getState().mode === "estudio" ? "stems" : useStudio.getState().mode;
		if (useStudio.getState().mode === "estudio") useStudio.getState().setMode("stems");
		useStudio.getState().setStatus(`${file.name} · ${buffer.sampleRate} Hz · ${buffer.numberOfChannels === 1 ? "mono" : "estéreo"}. Listo en ${where === "amidi" ? "A MIDI" : "Stems"}.`, 1);
	} catch (error) {
		useStudio.getState().setError(error instanceof Error ? error.message : "No se pudo importar.");
	} finally {
		useStudio.getState().setBusy(false);
	}
}
async function loadDemoMix() {
	const state = useStudio.getState();
	if (state.busy) return;
	state.setBusy(true);
	state.setError("");
	try {
		await engine.resume();
		const mix = demoMix(44100);
		rememberSource(bufferFromChannels(engine.context(), mix.channels, mix.sampleRate), "Mezcla demo");
		useStudio.getState().setImportBpm(120);
		useStudio.getState().setStatus("Mezcla demo lista: bajo, melodía, acorde estéreo y batería.", 1);
	} catch (error) {
		useStudio.getState().setError(error instanceof Error ? error.message : "No pude crear la demo.");
	} finally {
		useStudio.getState().setBusy(false);
	}
}
function rememberSource(buffer, name) {
	const id = uid("src");
	putBuffer(id, buffer);
	const channels = audioBufferToChannels(buffer);
	useStudio.getState().setAudioMeta({
		sourceName: name,
		sourceDuration: buffer.duration,
		sourceRate: buffer.sampleRate,
		sourcePeaks: mixPeaks(channels, 180),
		sourceId: id
	});
}
function sourceBuffer() {
	const buffer = getBuffer(useStudio.getState().sourceId);
	if (!buffer) throw new Error("Primero importa un WAV, MP3 o FLAC, o carga la mezcla demo.");
	return buffer;
}
async function separateCurrent() {
	const state = useStudio.getState();
	if (state.busy) return;
	cancelFlag = false;
	state.setBusy(true);
	state.setError("");
	try {
		const buffer = sourceBuffer();
		const result = await separateFloat(audioBufferToChannels(buffer), buffer.sampleRate, {
			shouldCancel: () => cancelFlag,
			onProgress: (progress, label) => useStudio.getState().setStatus(label, progress)
		});
		const ctx = engine.context();
		const stemIds = {};
		const stemPeaks = {};
		for (const id of STEM_ORDER) {
			const raw = useStudio.getState().normalizeStems ? peakNormalize(result.stems[id]) : result.stems[id];
			const stemBuffer = bufferFromChannels(ctx, raw, result.sampleRate);
			const key = uid(id);
			putBuffer(key, stemBuffer);
			stemIds[id] = key;
			stemPeaks[id] = mixPeaks(raw, 120);
		}
		useStudio.getState().setStems(stemIds, stemPeaks);
		const trimmed = result.trimmed ? " Se procesaron los primeros 3 minutos." : "";
		useStudio.getState().setStatus(`Cuatro stems listos. La suma reconstruye la mezcla.${trimmed}`, 1);
		useStudio.getState().setMode("stems");
	} catch (error) {
		const message = error instanceof Error ? error.message : "Falló la separación.";
		if (message !== "Cancelado") useStudio.getState().setError(message);
		else useStudio.getState().setStatus("Separación cancelada.", 0);
	} finally {
		useStudio.getState().setBusy(false);
	}
}
async function detectImportBpm() {
	try {
		const buffer = sourceBuffer();
		const bpm = detectBpm(audioBufferToChannels(buffer), buffer.sampleRate);
		useStudio.getState().setImportBpm(bpm);
		useStudio.getState().setStatus(`Tempo detectado: ${bpm} BPM. Ajústalo si el compás no cae en su sitio.`);
	} catch (error) {
		useStudio.getState().setError(error instanceof Error ? error.message : "No pude detectar el tempo.");
	}
}
async function transcribe(mode) {
	const state = useStudio.getState();
	if (state.busy) return;
	cancelFlag = false;
	state.setBusy(true);
	state.setError("");
	try {
		const buffer = sourceBuffer();
		const bpm = state.importBpm;
		const grid = state.quantizeImport ? .25 : null;
		let tracks = [];
		if (mode === "single") {
			useStudio.getState().setStatus("Transcribiendo a una pista…", .05);
			tracks = [makeTrack("Mezcla", 0, 0, await transcribeFloat(audioBufferToChannels(buffer), buffer.sampleRate, "poly", bpm, grid, (progress, label) => useStudio.getState().setStatus(label, progress)), 0)];
		} else {
			let stems = currentStemChannels();
			if (!stems) {
				const separated = await separateFloat(audioBufferToChannels(buffer), buffer.sampleRate, {
					shouldCancel: () => cancelFlag,
					onProgress: (progress, label) => useStudio.getState().setStatus(label, progress * .55)
				});
				const ctx = engine.context();
				const stemIds = {};
				const stemPeaks = {};
				stems = {};
				for (const id of STEM_ORDER) {
					const raw = separated.stems[id];
					stems[id] = raw;
					const key = uid(id);
					putBuffer(key, bufferFromChannels(ctx, raw, separated.sampleRate));
					stemIds[id] = key;
					stemPeaks[id] = mixPeaks(raw, 120);
				}
				useStudio.getState().setStems(stemIds, stemPeaks);
			}
			const sampleRate = getBuffer(useStudio.getState().stemIds.vocals)?.sampleRate ?? buffer.sampleRate;
			for (let i = 0; i < STEM_ORDER.length; i++) {
				const id = STEM_ORDER[i];
				const spec = STEM_PROGRAM[id];
				const transcribeMode = id === "drums" ? "drums" : id === "other" ? "poly" : "mono";
				const notes = await transcribeFloat(stems[id], sampleRate, transcribeMode, bpm, grid, (progress, label) => useStudio.getState().setStatus(`${spec.name}: ${label}`, .55 + (i + progress) / STEM_ORDER.length * .45));
				tracks.push(makeTrack(spec.name, spec.program, spec.channel, notes, i));
			}
		}
		const bars = Math.max(4, Math.min(128, Math.ceil(longest(tracks) / 4)));
		const name = mode === "single" ? `${state.sourceName || "Audio"} · una pista` : `${state.sourceName || "Audio"} · stems`;
		useStudio.getState().loadTracks(name, bpm, bars, tracks);
		const count = tracks.reduce((sum, track) => sum + track.notes.length, 0);
		useStudio.getState().setStatus(`${count} notas en el estudio. Cambia el instrumento de cada pista cuando quieras.`);
		saveSession(snapshotProject());
	} catch (error) {
		const message = error instanceof Error ? error.message : "No se pudo transcribir.";
		if (message !== "Cancelado") useStudio.getState().setError(message);
		else useStudio.getState().setStatus("Transcripción cancelada.", 0);
	} finally {
		useStudio.getState().setBusy(false);
	}
}
function longest(tracks) {
	let end = 4;
	for (const track of tracks) for (const note of track.notes) end = Math.max(end, note.start + note.duration);
	return end;
}
function makeTrack(name, program, channel, notes, index) {
	return {
		id: uid("trk"),
		name,
		program,
		channel,
		notes,
		mute: false,
		solo: false,
		volume: channel === 9 ? .75 : .84,
		tone: toneAt(index)
	};
}
function currentStemChannels() {
	const ids = useStudio.getState().stemIds;
	if (!STEM_ORDER.every((id) => ids[id] && getBuffer(ids[id]))) return null;
	const out = {};
	for (const id of STEM_ORDER) {
		const buffer = getBuffer(ids[id]);
		if (!buffer) return null;
		out[id] = audioBufferToChannels(buffer);
	}
	return out;
}
async function playSource() {
	const buffer = getBuffer(useStudio.getState().sourceId);
	if (!buffer) return;
	engine.stop();
	await playBuffer(buffer);
}
async function playStem(id) {
	const buffer = getBuffer(useStudio.getState().stemIds[id]);
	if (!buffer) return;
	engine.stop();
	await playBuffer(buffer);
}
async function wavBytes(buffer) {
	const resampled = await resampleChannels(audioBufferToChannels(buffer), buffer.sampleRate, 48e3);
	return encodeWav24(resampled.channels, resampled.sampleRate);
}
async function downloadStemWav(id) {
	const buffer = getBuffer(useStudio.getState().stemIds[id]);
	if (!buffer) return;
	downloadBytes(await wavBytes(buffer), `meow-stems-${id}-48k24.wav`, "audio/wav");
}
async function downloadAllStemWavs() {
	const state = useStudio.getState();
	if (state.busy) return;
	state.setBusy(true);
	try {
		const files = [];
		for (const id of STEM_ORDER) {
			const buffer = getBuffer(state.stemIds[id]);
			if (!buffer) continue;
			files.push({
				name: `${STEM_LABEL[id].toLowerCase()}-48k24.wav`,
				data: await wavBytes(buffer)
			});
		}
		if (files.length === 0) throw new Error("Todavía no hay stems.");
		downloadBytes(zipStore(files), "meow-stems-wav.zip", "application/zip");
		useStudio.getState().setStatus("ZIP con los cuatro WAV a 48 kHz y 24 bits.");
	} catch (error) {
		useStudio.getState().setError(error instanceof Error ? error.message : "No se pudo comprimir.");
	} finally {
		useStudio.getState().setBusy(false);
	}
}
function downloadOriginalWav() {
	const buffer = getBuffer(useStudio.getState().sourceId);
	if (!buffer) return;
	wavBytes(buffer).then((bytes) => downloadBytes(bytes, "meow-stems-original-48k24.wav", "audio/wav"));
}
function project() {
	return snapshotProject();
}
function downloadMidi(mode) {
	const current = project();
	const active = activeTrack();
	const bytes = mode === "active" && active ? writeMidi({
		...current,
		tracks: [active]
	}, "multi") : writeMidi(current, mode === "single" ? "single" : "multi");
	const suffix = mode === "single" ? "una-pista" : mode === "active" ? "pista-activa" : "multipista";
	downloadBytes(bytes, `${slug(current.name)}-${suffix}.mid`, "audio/midi");
}
function downloadStemMidis() {
	const current = project();
	downloadBytes(zipStore(current.tracks.map((track) => ({
		name: `${slug(track.name)}.mid`,
		data: writeMidi({
			...current,
			tracks: [track]
		}, "multi")
	}))), `${slug(current.name)}-midi-stems.zip`, "application/zip");
}
async function downloadMixWav() {
	const state = useStudio.getState();
	if (state.busy) return;
	state.setBusy(true);
	state.setStatus("Renderizando mezcla a 48 kHz…", .3);
	try {
		const rendered = await renderProject(project());
		downloadBytes(encodeWav24(audioBufferToChannels(rendered), rendered.sampleRate), `${slug(state.name)}-mezcla-48k24.wav`, "audio/wav");
		useStudio.getState().setStatus("WAV de la mezcla listo: 48 kHz, 24 bits.", 1);
	} catch (error) {
		useStudio.getState().setError(error instanceof Error ? error.message : "No se pudo renderizar.");
	} finally {
		useStudio.getState().setBusy(false);
	}
}
async function downloadTrackWavs() {
	const state = useStudio.getState();
	if (state.busy) return;
	state.setBusy(true);
	try {
		const current = project();
		const files = [];
		for (let i = 0; i < current.tracks.length; i++) {
			const track = current.tracks[i];
			useStudio.getState().setStatus(`Renderizando ${track.name}…`, (i + 1) / current.tracks.length);
			const rendered = await renderProject(current, track.id);
			files.push({
				name: `${slug(track.name)}-48k24.wav`,
				data: encodeWav24(audioBufferToChannels(rendered), rendered.sampleRate)
			});
		}
		downloadBytes(zipStore(files), `${slug(current.name)}-pistas-wav.zip`, "application/zip");
		useStudio.getState().setStatus("ZIP con un WAV por pista.", 1);
	} catch (error) {
		useStudio.getState().setError(error instanceof Error ? error.message : "No se pudieron renderizar las pistas.");
	} finally {
		useStudio.getState().setBusy(false);
	}
}
function saveCopy(name) {
	const items = readLibrary();
	const project = {
		...snapshotProject(),
		name: name.trim() || snapshotProject().name
	};
	writeLibrary([{
		name: project.name,
		savedAt: Date.now(),
		project
	}, ...items].slice(0, 10));
	useStudio.getState().setStatus(`«${project.name}» guardado en este aparato.`);
}
function libraryItems() {
	return readLibrary();
}
function openLibraryItem(index) {
	const item = readLibrary()[index];
	if (!item) return;
	engine.stop();
	useStudio.getState().loadTracks(item.project.name, item.project.bpm, item.project.bars, item.project.tracks);
	saveSession(snapshotProject());
}
function forgetLibraryItem(index) {
	writeLibrary(readLibrary().filter((_, i) => i !== index));
}
function newProject() {
	engine.stop();
	const track = makeTrack("Piano", 0, 0, [], 0);
	useStudio.getState().loadTracks("Sin título", 100, 8, [track]);
	useStudio.getState().setStatus("Proyecto vacío. Dibuja en el piano roll o graba con el teclado.");
	saveSession(snapshotProject());
}
function resetDemo() {
	engine.stop();
	const project = demoProject();
	useStudio.getState().loadTracks(project.name, project.bpm, project.bars, project.tracks);
	useStudio.getState().setStatus("Gato Nocturno restaurado.");
	saveSession(snapshotProject());
}
function cn(...parts) {
	return parts.filter(Boolean).join(" ");
}
function Button({ tone = "quiet", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40", tone === "primary" && "bg-ginger text-ink", tone === "live" && "bg-phosphor text-phosphor-ink", tone === "ghost" && "border border-line bg-surface text-fg", tone === "quiet" && "bg-raised text-fg", className),
		...props
	});
}
function Mark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 36 36",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "currentColor",
				d: "M8 16.5 12.2 7.2 15.2 15.2 18 9.4 20.8 15.2 23.8 7.2 28 16.5c2.2 1.2 3.4 3.4 3.4 6.1 0 4.2-3.2 7.4-7.6 7.4h-9.6C8.4 30 5.2 26.8 5.2 22.6c0-2.7 1.1-4.9 2.8-6.1Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "11",
				y: "20",
				width: "3",
				height: "7",
				rx: "1",
				className: "fill-phosphor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "16.5",
				y: "17.5",
				width: "3",
				height: "9.5",
				rx: "1",
				className: "fill-ginger"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "22",
				y: "19",
				width: "3",
				height: "8",
				rx: "1",
				className: "fill-bg"
			})
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex min-w-0 flex-col gap-1 text-xs text-muted",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), children]
	});
}
var fieldClass = "h-11 w-full rounded-md border border-line bg-bg px-2 text-sm text-fg outline-none";
function formatBeat(beat) {
	const safe = Math.max(0, beat);
	const bar = Math.floor(safe / 4) + 1;
	const inside = safe % 4;
	return `${bar}.${Math.floor(inside) + 1}.${Math.floor((inside - Math.floor(inside)) * 4) + 1}`;
}
function formatDuration(seconds) {
	if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
	return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
}
function toneColor(tone) {
	const token = tone === "phosphor" ? "--color-phosphor" : tone === "ivory" ? "--color-fg" : tone === "clay" ? "--color-muted" : "--color-ginger";
	return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}
function tokenColor(token) {
	return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}
function AudioLab({ mode }) {
	const inputRef = (0, import_react.useRef)(null);
	const [over, setOver] = (0, import_react.useState)(false);
	const sourceName = useStudio((s) => s.sourceName);
	const sourceDuration = useStudio((s) => s.sourceDuration);
	const sourceRate = useStudio((s) => s.sourceRate);
	const sourcePeaks = useStudio((s) => s.sourcePeaks);
	const sourceId = useStudio((s) => s.sourceId);
	const stemPeaks = useStudio((s) => s.stemPeaks);
	const stemIds = useStudio((s) => s.stemIds);
	const busy = useStudio((s) => s.busy);
	const importBpm = useStudio((s) => s.importBpm);
	const quantizeImport = useStudio((s) => s.quantizeImport);
	const normalizeStems = useStudio((s) => s.normalizeStems);
	const setImportBpm = useStudio((s) => s.setImportBpm);
	const setQuantizeImport = useStudio((s) => s.setQuantizeImport);
	const setNormalize = useStudio((s) => s.setNormalize);
	const stemsReady = STEM_ORDER.every((id) => stemIds[id]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-4xl flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-fg",
					children: mode === "stems" ? "Separar en stems" : "Convertir a MIDI"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 max-w-2xl text-sm text-muted",
					children: mode === "stems" ? "Solo separación: voces, batería, bajo y el resto. Es un corte espectral en este aparato, y si sumas las cuatro pistas vuelve la mezcla. Exporta cada stem o el ZIP en WAV 48 kHz 24-bit." : "Convierte el audio a una sola pista MIDI, o separa primero y saca una pista por instrumento. Después, en Estudio, cambias el timbre y exportas MIDI o WAV."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-4 py-8 text-center", over ? "border-ginger bg-raised" : "border-line bg-surface"),
					onDragOver: (event) => {
						event.preventDefault();
						setOver(true);
					},
					onDragLeave: () => setOver(false),
					onDrop: (event) => {
						event.preventDefault();
						setOver(false);
						const file = event.dataTransfer.files[0];
						if (file) importFile(file);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-6 text-ginger" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-fg",
							children: "Suelta un FLAC, WAV, MP3 o MIDI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								tone: "primary",
								onClick: () => inputRef.current?.click(),
								disabled: busy,
								children: "Importar archivo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => void loadDemoMix(),
								disabled: busy,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-4" }), "Mezcla demo"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							className: "sr-only",
							type: "file",
							accept: ".flac,.wav,.mp3,.mid,.midi,audio/flac,audio/wav,audio/mpeg,audio/mp3,audio/*",
							onChange: (event) => {
								const file = event.target.files?.[0];
								event.target.value = "";
								if (file) importFile(file);
							}
						})
					]
				}),
				sourceId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-lg border border-line bg-surface p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex flex-wrap items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "truncate text-base text-fg",
								children: sourceName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs tabular-nums text-muted",
								children: [
									formatDuration(sourceDuration),
									" · ",
									sourceRate,
									" Hz"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wave, {
							peaks: sourcePeaks,
							tone: "ginger"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => void playSource(),
								children: "Oír original"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								tone: "ghost",
								onClick: () => downloadOriginalWav(),
								children: "WAV 48 kHz 24-bit"
							})]
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-end gap-3",
					children: mode === "amidi" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex flex-col gap-1 text-xs text-muted",
							children: ["BPM para el MIDI", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "h-11 w-24 rounded-md border border-line bg-bg px-2 text-fg tabular-nums",
								type: "number",
								min: 40,
								max: 240,
								value: importBpm,
								onChange: (event) => setImportBpm(Number(event.target.value))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void detectImportBpm(),
							disabled: !sourceId || busy,
							children: "Detectar tempo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex h-11 items-center gap-2 text-sm text-fg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: quantizeImport,
								onChange: (event) => setQuantizeImport(event.target.checked)
							}), "Cuantizar a 1/16"]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-11 items-center gap-2 text-sm text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: normalizeStems,
							onChange: (event) => setNormalize(event.target.checked)
						}), "Normalizar cada stem"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: mode === "stems" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						tone: "primary",
						onClick: () => void separateCurrent(),
						disabled: !sourceId || busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, { className: "size-4" }), "Separar en 4 stems"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						tone: "primary",
						onClick: () => void transcribe("single"),
						disabled: !sourceId || busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "size-4" }), "MIDI una pista"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "ghost",
						onClick: () => void transcribe("stems"),
						disabled: !sourceId || busy,
						children: "MIDI por instrumento"
					})] })
				}),
				stemsReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl text-fg",
							children: "Stems"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							tone: "primary",
							onClick: () => void downloadAllStemWavs(),
							disabled: busy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "ZIP WAV 48 kHz 24-bit"]
						})]
					}), STEM_ORDER.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StemRow, {
						id,
						peaks: stemPeaks[id] ?? []
					}, id))]
				}) : null
			]
		})
	});
}
function StemRow({ id, peaks }) {
	const tone = id === "drums" ? "phosphor" : id === "bass" ? "ivory" : id === "other" ? "clay" : "ginger";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-lg border border-line bg-surface p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-sm text-fg",
				children: STEM_LABEL[id]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => void playStem(id),
					children: "Oír"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					tone: "ghost",
					onClick: () => void downloadStemWav(id),
					children: "WAV"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wave, {
			peaks,
			tone
		})]
	});
}
function Wave({ peaks, tone }) {
	const max = Math.max(.001, ...peaks);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-16 items-center gap-px",
		"aria-hidden": "true",
		children: peaks.map((peak, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("flex-1 rounded-sm", tone === "ginger" && "bg-ginger", tone === "phosphor" && "bg-phosphor", tone === "ivory" && "bg-fg", tone === "clay" && "bg-muted"),
			style: {
				height: `${Math.max(8, peak / max * 100)}%`,
				opacity: .35 + peak / max * .65
			}
		}, index))
	});
}
var NAMES = [
	"C",
	"C#",
	"D",
	"D#",
	"E",
	"F",
	"F#",
	"G",
	"G#",
	"A",
	"A#",
	"B"
];
var BLACK = /* @__PURE__ */ new Set([
	1,
	3,
	6,
	8,
	10
]);
var RULER = 22;
var KEY_W = 56;
function noteName(midi) {
	return `${NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
}
function snapTo(value, grid) {
	return Math.max(0, Math.round(value / grid) * grid);
}
function PianoRoll() {
	const tracks = useStudio((s) => s.tracks);
	const activeId = useStudio((s) => s.activeTrackId);
	const selectedId = useStudio((s) => s.selectedNoteId);
	const snap = useStudio((s) => s.snap);
	const noteLength = useStudio((s) => s.noteLength);
	const cursor = useStudio((s) => s.cursor);
	const bars = useStudio((s) => s.bars);
	const viewLow = useStudio((s) => s.viewLow);
	const pxPerBeat = useStudio((s) => s.pxPerBeat);
	const record = useStudio((s) => s.record);
	const setSnap = useStudio((s) => s.setSnap);
	const setNoteLength = useStudio((s) => s.setNoteLength);
	const setViewLow = useStudio((s) => s.setViewLow);
	const setZoom = useStudio((s) => s.setZoom);
	const addNote = useStudio((s) => s.addNote);
	const updateNote = useStudio((s) => s.updateNote);
	const selectNote = useStudio((s) => s.selectNote);
	const deleteNote = useStudio((s) => s.deleteNote);
	const hostRef = (0, import_react.useRef)(null);
	const gridRef = (0, import_react.useRef)(null);
	const keysRef = (0, import_react.useRef)(null);
	const [size, setSize] = (0, import_react.useState)({
		w: 320,
		h: 240
	});
	const [scrollBeat, setScrollBeat] = (0, import_react.useState)(0);
	const scrollRef = (0, import_react.useRef)(0);
	const dragRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const host = hostRef.current;
		if (!host) return;
		const watch = new ResizeObserver(() => {
			setSize({
				w: Math.max(200, host.clientWidth),
				h: Math.max(160, host.clientHeight)
			});
		});
		watch.observe(host);
		setSize({
			w: Math.max(200, host.clientWidth),
			h: Math.max(160, host.clientHeight)
		});
		return () => watch.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		const notes = useStudio.getState().tracks.find((track) => track.id === activeId)?.notes ?? [];
		if (notes.length === 0) return;
		let low = 127;
		let high = 0;
		for (const note of notes) {
			low = Math.min(low, note.pitch);
			high = Math.max(high, note.pitch);
		}
		setViewLow(Math.round((low + high) / 2) - 8);
	}, [activeId, setViewLow]);
	const gridW = Math.max(120, size.w - KEY_W);
	const gridH = Math.max(80, size.h - RULER);
	const rows = Math.max(12, Math.floor(gridH / 22));
	const rowH = gridH / rows;
	const song = bars * 4;
	const visibleBeats = Math.max(4, gridW / pxPerBeat);
	(0, import_react.useEffect)(() => {
		let frame = 0;
		const paint = () => {
			drawRoll({
				grid: gridRef.current,
				keys: keysRef.current,
				tracks,
				activeId,
				selectedId,
				snap,
				cursor,
				song,
				viewLow,
				rows,
				rowH,
				pxPerBeat,
				scrollBeat: scrollRef.current,
				width: gridW,
				height: size.h
			});
		};
		paint();
		const unsub = engine.subscribe((snapState) => {
			if (snapState.playing) {
				const vis = gridW / pxPerBeat;
				if (snapState.beat < scrollRef.current || snapState.beat > scrollRef.current + vis * .82) {
					scrollRef.current = Math.max(0, snapState.beat - .5);
					setScrollBeat(scrollRef.current);
				}
			}
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(paint);
		});
		return () => {
			unsub();
			cancelAnimationFrame(frame);
		};
	}, [
		tracks,
		activeId,
		selectedId,
		snap,
		cursor,
		song,
		viewLow,
		rows,
		rowH,
		pxPerBeat,
		gridW,
		size.h,
		scrollBeat
	]);
	function point(event) {
		const rect = event.currentTarget.getBoundingClientRect();
		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;
		const beat = scrollRef.current + x / pxPerBeat;
		const pitchIndex = Math.floor((y - RULER) / rowH);
		return {
			x,
			y,
			beat,
			pitch: viewLow + rows - 1 - pitchIndex
		};
	}
	function onGridDown(event) {
		const active = tracks.find((track) => track.id === activeId);
		if (!active) return;
		const { x, y, beat, pitch } = point(event);
		if (y < RULER) {
			seek(snapTo(beat, snap));
			return;
		}
		if (pitch < 0 || pitch > 127) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		const hit = [...active.notes].reverse().find((note) => note.pitch === pitch && beat >= note.start && beat <= note.start + note.duration);
		if (hit) {
			selectNote(hit.id);
			const edge = (hit.start + hit.duration - scrollRef.current) * pxPerBeat;
			const mode = Math.abs(x - edge) < 12 ? "resize" : "move";
			dragRef.current = {
				mode,
				id: hit.id,
				originBeat: beat,
				originPitch: pitch,
				startBeat: hit.start,
				duration: hit.duration,
				pitch: hit.pitch
			};
			return;
		}
		const id = uid("n");
		const start = snapTo(beat, snap);
		const created = {
			id,
			pitch,
			start,
			duration: noteLength,
			velocity: 104
		};
		addNote(active.id, created);
		dragRef.current = {
			mode: "create",
			id,
			originBeat: beat,
			originPitch: pitch,
			startBeat: start,
			duration: noteLength,
			pitch
		};
		engine.preview(active, pitch);
	}
	function onGridMove(event) {
		const drag = dragRef.current;
		if (!drag) return;
		const { beat, pitch } = point(event);
		if (drag.mode === "resize" || drag.mode === "create") {
			const end = Math.max(drag.startBeat + snap, snapTo(beat, snap));
			updateNote(activeId, drag.id, {
				duration: Math.max(snap, end - drag.startBeat),
				pitch: drag.pitch
			});
			return;
		}
		const nextStart = snapTo(drag.startBeat + (beat - drag.originBeat), snap);
		const nextPitch = Math.max(0, Math.min(127, drag.pitch + (pitch - drag.originPitch)));
		updateNote(activeId, drag.id, {
			start: nextStart,
			pitch: nextPitch
		});
	}
	function onGridUp() {
		dragRef.current = null;
	}
	function onKeyDown(event) {
		const rect = event.currentTarget.getBoundingClientRect();
		const y = event.clientY - rect.top;
		const pitch = viewLow + rows - 1 - Math.floor((y - RULER) / rowH);
		const active = tracks.find((track) => track.id === activeId);
		if (!active || pitch < 0 || pitch > 127 || y < RULER) return;
		engine.preview(active, pitch);
		if (!record) return;
		const start = snapTo(engine.playing ? engine.beat : cursor, snap);
		addNote(active.id, {
			id: uid("n"),
			pitch,
			start,
			duration: noteLength,
			velocity: 104
		});
	}
	const selected = tracks.find((track) => track.id === activeId)?.notes.find((note) => note.id === selectedId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col bg-bg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 border-b border-line px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: "Rejilla"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": "Rejilla",
						className: "h-11 rounded-md border border-line bg-surface px-2 text-sm text-fg",
						value: String(snap),
						onChange: (event) => setSnap(Number(event.target.value)),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "1",
								children: "1/4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0.5",
								children: "1/8"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0.25",
								children: "1/16"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0.125",
								children: "1/32"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: "Duración"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						"aria-label": "Duración de nota nueva",
						className: "h-11 rounded-md border border-line bg-surface px-2 text-sm text-fg",
						value: String(noteLength),
						onChange: (event) => setNoteLength(Number(event.target.value)),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "1",
								children: "1 tiempo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0.5",
								children: "1/2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0.25",
								children: "1/4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0.125",
								children: "1/8"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "px-2",
						onClick: () => setViewLow(viewLow + 12),
						"aria-label": "Subir octava",
						children: "+ oct"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "px-2",
						onClick: () => setViewLow(viewLow - 12),
						"aria-label": "Bajar octava",
						children: "− oct"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "px-2",
						onClick: () => setZoom(pxPerBeat - 8),
						"aria-label": "Alejar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "px-2",
						onClick: () => setZoom(pxPerBeat + 8),
						"aria-label": "Acercar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
					}),
					selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						tone: "ghost",
						onClick: () => deleteNote(activeId, selected.id),
						children: ["Borrar ", noteName(selected.pitch)]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-11 items-center gap-2 text-xs text-muted",
						children: [
							"Velocidad",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "h-11 w-24",
								type: "range",
								min: 1,
								max: 127,
								value: selected.velocity,
								"aria-label": "Velocidad de la nota",
								onChange: (event) => updateNote(activeId, selected.id, { velocity: Number(event.target.value) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-8 tabular-nums text-fg",
								children: selected.velocity
							})
						]
					})] }) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-auto hidden text-xs text-muted lg:inline",
						children: "Clic dibuja · arrastra mueve · borde derecho alarga"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: hostRef,
				className: "relative min-h-0 flex-1 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: keysRef,
					className: "absolute top-0 left-0",
					style: {
						width: KEY_W,
						height: size.h
					},
					onPointerDown: onKeyDown
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
					ref: gridRef,
					className: "absolute top-0 touch-none",
					style: {
						left: KEY_W,
						width: `calc(100% - ${KEY_W}px)`,
						height: size.h
					},
					onPointerDown: onGridDown,
					onPointerMove: onGridMove,
					onPointerUp: onGridUp,
					onPointerCancel: onGridUp
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-center gap-3 border-t border-line px-3 py-2 text-xs text-muted",
				children: ["Línea de tiempo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "h-11 min-w-0 flex-1",
					type: "range",
					min: 0,
					max: Math.max(4, song - visibleBeats / 2),
					step: .25,
					value: Math.min(scrollBeat, Math.max(0, song)),
					onChange: (event) => {
						const next = Number(event.target.value);
						scrollRef.current = next;
						setScrollBeat(next);
					},
					"aria-label": "Desplazar el piano roll"
				})]
			})
		]
	});
}
function drawRoll(opts) {
	const { grid, keys } = opts;
	if (!grid || !keys) return;
	const dpr = window.devicePixelRatio || 1;
	paintCanvas(keys, KEY_W, opts.height, dpr, (ctx) => {
		const bg = tokenColor("--color-surface");
		const raised = tokenColor("--color-raised");
		const fg = tokenColor("--color-fg");
		const muted = tokenColor("--color-muted");
		const line = tokenColor("--color-line");
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, KEY_W, opts.height);
		ctx.fillStyle = raised;
		ctx.fillRect(0, 0, KEY_W, RULER);
		ctx.font = "11px Outfit, sans-serif";
		ctx.textBaseline = "middle";
		for (let i = 0; i < opts.rows; i++) {
			const pitch = opts.viewLow + opts.rows - 1 - i;
			const y = RULER + i * opts.rowH;
			const black = BLACK.has((pitch % 12 + 12) % 12);
			ctx.fillStyle = black ? tokenColor("--color-bg") : bg;
			ctx.fillRect(0, y, KEY_W, opts.rowH);
			ctx.fillStyle = black ? muted : fg;
			ctx.fillText(noteName(pitch), 6, y + opts.rowH / 2);
			ctx.strokeStyle = line;
			ctx.beginPath();
			ctx.moveTo(0, y + opts.rowH);
			ctx.lineTo(KEY_W, y + opts.rowH);
			ctx.moveTo(55, y);
			ctx.lineTo(55, y + opts.rowH);
			ctx.stroke();
		}
	});
	paintCanvas(grid, opts.width, opts.height, dpr, (ctx) => {
		const bg = tokenColor("--color-bg");
		const raised = tokenColor("--color-raised");
		const line = tokenColor("--color-line");
		const muted = tokenColor("--color-muted");
		const ginger = tokenColor("--color-ginger");
		const phosphor = tokenColor("--color-phosphor");
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, opts.width, opts.height);
		ctx.fillStyle = raised;
		ctx.fillRect(0, 0, opts.width, RULER);
		for (let i = 0; i < opts.rows; i++) {
			const pitch = opts.viewLow + opts.rows - 1 - i;
			const y = RULER + i * opts.rowH;
			if (BLACK.has((pitch % 12 + 12) % 12)) {
				ctx.fillStyle = raised;
				ctx.fillRect(0, y, opts.width, opts.rowH);
			}
			ctx.strokeStyle = line;
			ctx.beginPath();
			ctx.moveTo(0, y + opts.rowH);
			ctx.lineTo(opts.width, y + opts.rowH);
			ctx.stroke();
		}
		const beatsOnScreen = opts.width / opts.pxPerBeat + 2;
		ctx.font = "11px Outfit, sans-serif";
		ctx.textBaseline = "middle";
		for (let b = Math.floor(opts.scrollBeat); b < opts.scrollBeat + beatsOnScreen; b++) {
			if (b < 0 || b > opts.song + 4) continue;
			const x = (b - opts.scrollBeat) * opts.pxPerBeat;
			const bar = b % 4 === 0;
			ctx.strokeStyle = bar ? muted : line;
			ctx.beginPath();
			ctx.moveTo(x, bar ? 0 : RULER);
			ctx.lineTo(x, opts.height);
			ctx.stroke();
			if (bar) {
				ctx.fillStyle = muted;
				ctx.fillText(String(b / 4 + 1), x + 4, RULER / 2);
			}
		}
		const drawNotes = (active) => {
			for (const track of opts.tracks) {
				if (track.id === opts.activeId !== active) continue;
				ctx.globalAlpha = active ? 1 : .28;
				ctx.fillStyle = toneColor(track.tone);
				for (const note of track.notes) {
					if (note.pitch < opts.viewLow || note.pitch >= opts.viewLow + opts.rows) continue;
					const x = (note.start - opts.scrollBeat) * opts.pxPerBeat;
					const w = Math.max(4, note.duration * opts.pxPerBeat - 2);
					if (x + w < 0 || x > opts.width) continue;
					roundRect(ctx, x, RULER + (opts.viewLow + opts.rows - 1 - note.pitch) * opts.rowH + 2, w, Math.max(6, opts.rowH - 4), 4);
					ctx.fill();
					if (active && note.id === opts.selectedId) {
						ctx.strokeStyle = phosphor;
						ctx.lineWidth = 2;
						ctx.stroke();
						ctx.lineWidth = 1;
					}
				}
			}
			ctx.globalAlpha = 1;
		};
		drawNotes(false);
		drawNotes(true);
		const px = ((engine.playing ? engine.beat : opts.cursor) - opts.scrollBeat) * opts.pxPerBeat;
		if (px >= 0 && px <= opts.width) {
			ctx.strokeStyle = engine.playing ? phosphor : ginger;
			ctx.beginPath();
			ctx.moveTo(px, 0);
			ctx.lineTo(px, opts.height);
			ctx.stroke();
		}
	});
}
function paintCanvas(canvas, width, height, dpr, draw) {
	const pxW = Math.max(1, Math.floor(width * dpr));
	const pxH = Math.max(1, Math.floor(height * dpr));
	if (canvas.width !== pxW || canvas.height !== pxH) {
		canvas.width = pxW;
		canvas.height = pxH;
	}
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	draw(ctx);
}
function roundRect(ctx, x, y, w, h, r) {
	const radius = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + radius, y);
	ctx.arcTo(x + w, y, x + w, y + h, radius);
	ctx.arcTo(x + w, y + h, x, y + h, radius);
	ctx.arcTo(x, y + h, x, y, radius);
	ctx.arcTo(x, y, x + w, y, radius);
	ctx.closePath();
}
var WHITES = [
	0,
	2,
	4,
	5,
	7,
	9,
	11
];
var BLACKS = [
	1,
	3,
	6,
	8,
	10
];
function TrackPanel() {
	const tracks = useStudio((s) => s.tracks);
	const activeId = useStudio((s) => s.activeTrackId);
	const kbOctave = useStudio((s) => s.kbOctave);
	const snap = useStudio((s) => s.snap);
	const setActive = useStudio((s) => s.setActive);
	const patchTrack = useStudio((s) => s.patchTrack);
	const addTrack = useStudio((s) => s.addTrack);
	const duplicateTrack = useStudio((s) => s.duplicateTrack);
	const removeTrack = useStudio((s) => s.removeTrack);
	const transpose = useStudio((s) => s.transpose);
	const quantizeTrack = useStudio((s) => s.quantizeTrack);
	const scaleVelocity = useStudio((s) => s.scaleVelocity);
	const setOctave = useStudio((s) => s.setOctave);
	const [library, setLibrary] = (0, import_react.useState)([]);
	const [copyName, setCopyName] = (0, import_react.useState)("");
	const active = tracks.find((track) => track.id === activeId) ?? tracks[0];
	(0, import_react.useEffect)(() => {
		setLibrary(libraryItems());
	}, [tracks, copyName]);
	if (!active) return null;
	const base = 12 * (kbOctave + 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "flex min-h-0 w-full flex-1 flex-col gap-3 overflow-y-auto bg-surface p-3 md:w-80 md:flex-none md:border-r md:border-line",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-lg text-fg",
					children: "Pistas"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => addTrack(),
					"aria-label": "Nueva pista",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Nueva"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: tracks.map((track) => {
					const on = track.id === active.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActive(track.id),
						className: cn("flex w-full items-center gap-2 rounded-md border px-2 py-2 text-left", on ? "border-ginger bg-raised" : "border-line bg-bg"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-3 shrink-0 rounded-full", track.tone === "phosphor" && "bg-phosphor", track.tone === "ivory" && "bg-fg", track.tone === "clay" && "bg-muted", track.tone === "ginger" && "bg-ginger") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm text-fg",
									children: track.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-xs text-muted",
									children: track.channel === 9 ? "Kit GM · canal 10" : `${familyOf(track.program)} · ${programName(track.program)}`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tabular-nums text-muted",
								children: track.notes.length
							})
						]
					}) }, track.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Nombre",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: active.name,
						onChange: (event) => patchTrack(active.id, { name: event.target.value })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Volumen",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "h-11",
						type: "range",
						min: 0,
						max: 1,
						step: .01,
						value: active.volume,
						"aria-label": `Volumen de ${active.name}`,
						onChange: (event) => patchTrack(active.id, { volume: Number(event.target.value) })
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Instrumento",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: fieldClass,
					value: active.channel === 9 ? 0 : active.program,
					disabled: active.channel === 9,
					onChange: (event) => void changeInstrument(active.id, { program: Number(event.target.value) }),
					children: groupedPrograms().map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
						label: group.family,
						children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: item.program,
							children: [
								item.program.toString().padStart(3, "0"),
								" ",
								item.name
							]
						}, item.program))
					}, group.family))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: INSTRUMENT_PRESETS.map((preset) => {
					const on = active.channel !== 9 && active.program === preset.program;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: on ? "primary" : "quiet",
						className: "shrink-0",
						onClick: () => void changeInstrument(active.id, {
							program: preset.program,
							channel: active.channel === 9 ? freeMelodicChannel(tracks, active.channel) : active.channel
						}),
						children: preset.label
					}, preset.label);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					active.channel === 9 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "ghost",
						onClick: () => void changeInstrument(active.id, {
							channel: freeMelodicChannel(tracks, 9),
							program: active.program || 0
						}),
						children: "Pasar a melódico"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						tone: "ghost",
						onClick: () => void changeInstrument(active.id, {
							channel: 9,
							program: 0
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Drum, { className: "size-4" }), "Usar batería"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "quiet",
						onClick: () => void auditionTrack(active.id),
						children: "Oír timbre"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: "quiet",
						onClick: () => patchTrack(active.id, { mute: !active.mute }),
						children: active.mute ? "Activar" : "Silenciar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: active.solo ? "primary" : "quiet",
						onClick: () => patchTrack(active.id, { solo: !active.solo }),
						children: "Solo"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => transpose(active.id, -12),
						disabled: active.channel === 9,
						children: "−12"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => transpose(active.id, -1),
						disabled: active.channel === 9,
						children: "−1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => transpose(active.id, 1),
						disabled: active.channel === 9,
						children: "+1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => transpose(active.id, 12),
						disabled: active.channel === 9,
						children: "+12"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => quantizeTrack(active.id),
						children: ["Cuantizar ", snap === .25 ? "1/16" : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => scaleVelocity(active.id, .85),
						children: "Más suave"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => scaleVelocity(active.id, 1.15),
						children: "Más fuerte"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => duplicateTrack(active.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), "Duplicar"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => removeTrack(active.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "Borrar pista"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: "Teclado · octava"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "px-2",
								onClick: () => setOctave(kbOctave - 1),
								"aria-label": "Octava más grave",
								children: "−"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex h-11 items-center tabular-nums text-sm text-fg",
								children: ["C", kbOctave]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "px-2",
								onClick: () => setOctave(kbOctave + 1),
								"aria-label": "Octava más aguda",
								children: "+"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-16 select-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-full gap-px",
						children: WHITES.map((off) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": noteLabel(base + off),
							className: "h-full flex-1 rounded-sm bg-fg text-ink",
							onPointerDown: (event) => {
								event.preventDefault();
								playPitch(base + off);
							}
						}, off))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-x-0 top-0 h-9",
						children: BLACKS.map((off) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": noteLabel(base + off),
							style: { left: `${blackLeft(off)}%` },
							className: "pointer-events-auto absolute h-full w-[9%] rounded-sm bg-bg text-fg",
							onPointerDown: (event) => {
								event.preventDefault();
								playPitch(base + off);
							}
						}, off))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted",
					children: "En un teclado de ordenador: A S D F G H J tocan, W E T Y U son las negras. Espacio reproduce."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-auto flex flex-col gap-2 border-t border-line pt-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => newProject(),
							children: "Nuevo"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => resetDemo(),
							children: "Demo"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "flex gap-2",
						onSubmit: (event) => {
							event.preventDefault();
							saveCopy(copyName);
							setCopyName("");
							setLibrary(libraryItems());
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							placeholder: "Nombre de la copia",
							value: copyName,
							onChange: (event) => setCopyName(event.target.value),
							"aria-label": "Nombre para guardar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							tone: "primary",
							type: "submit",
							children: "Guardar"
						})]
					}),
					library.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-1",
						children: library.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 min-w-0 flex-1 truncate rounded-md bg-bg px-2 text-left text-sm text-fg",
								onClick: () => openLibraryItem(index),
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "px-2",
								onClick: () => {
									forgetLibraryItem(index);
									setLibrary(libraryItems());
								},
								"aria-label": `Olvidar ${item.name}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							})]
						}, `${item.savedAt}-${item.name}`))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Las copias se quedan en este aparato."
					})
				]
			})
		]
	});
}
function freeMelodicChannel(tracks, current) {
	if (current !== 9) return current;
	const used = new Set(tracks.map((track) => track.channel));
	let channel = 0;
	while ((used.has(channel) || channel === 9) && channel < 16) channel += 1;
	return Math.min(15, channel === 9 ? 0 : channel);
}
function noteLabel(midi) {
	return `${[
		"C",
		"C#",
		"D",
		"D#",
		"E",
		"F",
		"F#",
		"G",
		"G#",
		"A",
		"A#",
		"B"
	][midi % 12]}${Math.floor(midi / 12) - 1}`;
}
function blackLeft(off) {
	return WHITES.filter((white) => white < off).length / WHITES.length * 100 - 4.5;
}
var MODES = [
	{
		id: "estudio",
		label: "Estudio"
	},
	{
		id: "stems",
		label: "Stems"
	},
	{
		id: "amidi",
		label: "A MIDI"
	}
];
var KEYS = {
	KeyA: 0,
	KeyW: 1,
	KeyS: 2,
	KeyE: 3,
	KeyD: 4,
	KeyF: 5,
	KeyT: 6,
	KeyG: 7,
	KeyY: 8,
	KeyH: 9,
	KeyU: 10,
	KeyJ: 11,
	KeyK: 12
};
function Studio() {
	const mode = useStudio((s) => s.mode);
	const name = useStudio((s) => s.name);
	const bpm = useStudio((s) => s.bpm);
	const bars = useStudio((s) => s.bars);
	const loop = useStudio((s) => s.loop);
	const record = useStudio((s) => s.record);
	const status = useStudio((s) => s.status);
	const progress = useStudio((s) => s.progress);
	const busy = useStudio((s) => s.busy);
	const error = useStudio((s) => s.error);
	const setMode = useStudio((s) => s.setMode);
	const setName = useStudio((s) => s.setName);
	const setBpm = useStudio((s) => s.setBpm);
	const setBars = useStudio((s) => s.setBars);
	const setLoop = useStudio((s) => s.setLoop);
	const setRecord = useStudio((s) => s.setRecord);
	const cursor = useStudio((s) => s.cursor);
	const fileRef = (0, import_react.useRef)(null);
	const [desk, setDesk] = (0, import_react.useState)("roll");
	(0, import_react.useEffect)(() => {
		const saved = readSession();
		if (saved) {
			useStudio.getState().loadTracks(saved.name, saved.bpm, saved.bars, saved.tracks);
			useStudio.getState().setStatus(`Proyecto «${saved.name}» restaurado en este aparato.`);
		}
		let timer = 0;
		const unsubStore = useStudio.subscribe((state, prev) => {
			if (state.tracks !== prev.tracks) engine.sync(state.tracks);
			if (state.tracks !== prev.tracks || state.bpm !== prev.bpm || state.bars !== prev.bars || state.name !== prev.name) {
				window.clearTimeout(timer);
				timer = window.setTimeout(() => saveSession(snapshotProject()), 350);
			}
		});
		const held = /* @__PURE__ */ new Set();
		const onDown = (event) => {
			const tag = event.target?.tagName;
			if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
			if (event.code === "Space") {
				event.preventDefault();
				togglePlay();
				return;
			}
			if ((event.code === "Backspace" || event.code === "Delete") && useStudio.getState().selectedNoteId) {
				event.preventDefault();
				const state = useStudio.getState();
				if (state.selectedNoteId) state.deleteNote(state.activeTrackId, state.selectedNoteId);
				return;
			}
			if (useStudio.getState().mode !== "estudio") return;
			const off = KEYS[event.code];
			if (off === void 0 || event.repeat || held.has(event.code)) return;
			held.add(event.code);
			event.preventDefault();
			playPitch(12 * (useStudio.getState().kbOctave + 1) + off);
		};
		const onUp = (event) => held.delete(event.code);
		window.addEventListener("keydown", onDown);
		window.addEventListener("keyup", onUp);
		return () => {
			unsubStore();
			window.clearTimeout(timer);
			window.removeEventListener("keydown", onDown);
			window.removeEventListener("keyup", onUp);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex h-dvh min-w-0 flex-col overflow-hidden bg-bg pb-16 text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "min-w-0 border-b border-line px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "size-9 shrink-0 text-ginger" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl leading-none",
							children: "Meow Stems"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted",
							children: "MIDI, stems y WAV 48 kHz · 24-bit"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-col gap-2 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Nombre del proyecto",
						className: "h-11 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-sm text-fg",
						value: name,
						onChange: (event) => setName(event.target.value)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 rounded-lg bg-raised p-1 sm:flex",
						role: "tablist",
						"aria-label": "Modo",
						children: MODES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": mode === item.id,
							className: cn("h-10 rounded-md px-3 text-sm", mode === item.id ? "bg-ginger text-ink" : "text-muted"),
							onClick: () => setMode(item.id),
							children: item.label
						}, item.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-wrap items-center gap-2 border-b border-line px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayButton, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "px-2",
						"aria-label": "Detener y volver al inicio",
						onClick: () => stopToStart(),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						tone: loop ? "primary" : "quiet",
						"aria-pressed": loop,
						onClick: () => setLoop(!loop),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" }), "Loop"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						tone: record ? "primary" : "quiet",
						"aria-pressed": record,
						onClick: () => setRecord(!record),
						children: "Grabar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { cursor }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-xs text-muted",
						children: ["BPM", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 w-16 rounded-md border border-line bg-bg px-2 text-fg tabular-nums",
							type: "number",
							min: 40,
							max: 240,
							value: bpm,
							onChange: (event) => {
								engine.stop();
								setBpm(Number(event.target.value));
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-xs text-muted",
						children: ["Compases", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "h-11 w-16 rounded-md border border-line bg-bg px-2 text-fg tabular-nums",
							type: "number",
							min: 1,
							max: 128,
							value: bars,
							onChange: (event) => setBars(Number(event.target.value))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => fileRef.current?.click(),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), "Importar"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileRef,
						className: "sr-only",
						type: "file",
						accept: ".flac,.wav,.wave,.mp3,.mid,.midi,audio/flac,audio/wav,audio/mpeg,audio/mp3,audio/*",
						onChange: (event) => {
							const file = event.target.files?.[0];
							event.target.value = "";
							if (file) importFile(file);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportMenu, {})
				]
			}),
			busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1 bg-raised",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-ginger",
					style: { width: `${Math.max(4, Math.round(progress * 100))}%` }
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 border-b border-line px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "min-w-0 truncate text-sm text-muted",
					role: "status",
					children: error || status
				}), busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => {
						requestCancel();
					},
					children: "Cancelar"
				}) : null]
			}),
			mode === "estudio" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col md:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 border-b border-line md:hidden",
						role: "tablist",
						"aria-label": "Vista del estudio",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": desk === "roll",
							className: cn("h-11 text-sm", desk === "roll" ? "bg-ginger text-ink" : "text-muted"),
							onClick: () => setDesk("roll"),
							children: "Piano roll"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": desk === "pistas",
							className: cn("h-11 text-sm", desk === "pistas" ? "bg-ginger text-ink" : "text-muted"),
							onClick: () => setDesk("pistas"),
							children: "Instrumentos"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("min-h-0 md:flex md:w-80 md:shrink-0", desk === "pistas" ? "flex flex-1" : "hidden", "md:flex"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackPanel, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("min-h-0 min-w-0 md:flex md:flex-1", desk === "roll" ? "flex flex-1" : "hidden", "md:flex"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PianoRoll, {})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioLab, { mode })
		]
	});
}
function ExportMenu() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const box = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onDown = (event) => {
			if (!box.current?.contains(event.target)) setOpen(false);
		};
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("pointerdown", onDown);
		window.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("pointerdown", onDown);
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);
	const item = (label, run) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "h-11 w-full rounded-md px-3 text-left text-sm text-fg hover:bg-raised",
		onClick: () => {
			setOpen(false);
			run();
		},
		children: label
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative ml-auto",
		ref: box,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			tone: "primary",
			"aria-expanded": open,
			onClick: () => setOpen((value) => !value),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "Exportar"]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute right-0 z-20 mt-2 w-64 rounded-lg border border-line bg-surface p-1",
			children: [
				item("MIDI multipista", () => downloadMidi("multi")),
				item("MIDI una sola pista", () => downloadMidi("single")),
				item("MIDI de la pista activa", () => downloadMidi("active")),
				item("ZIP de MIDI por pista", () => downloadStemMidis()),
				item("WAV mezcla 48 kHz 24-bit", () => void downloadMixWav()),
				item("ZIP WAV por pista", () => void downloadTrackWavs())
			]
		}) : null]
	});
}
function PlayButton() {
	const [playing, setPlaying] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => engine.subscribe((snap) => setPlaying(snap.playing)), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: cn("inline-flex size-11 items-center justify-center rounded-full", playing ? "bg-phosphor text-phosphor-ink" : "bg-ginger text-ink"),
		"aria-label": playing ? "Pausa" : "Reproducir",
		onClick: () => void togglePlay(),
		children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5" })
	});
}
function Clock({ cursor }) {
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [beat, setBeat] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => engine.subscribe((snap) => {
		setPlaying(snap.playing);
		if (snap.playing) setBeat(snap.beat);
	}), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "min-w-16 font-display text-lg tabular-nums text-fg",
		children: formatBeat(playing ? beat : cursor)
	});
}
function Meter() {
	const [level, setLevel] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let frame = 0;
		let shown = -1;
		const data = /* @__PURE__ */ new Uint8Array(128);
		const tick = () => {
			let peak = 0;
			if (engine.playing && engine.analyser) {
				engine.analyser.getByteTimeDomainData(data);
				for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs((data[i] ?? 128) - 128) / 128);
			}
			const bucket = Math.round(peak * 8);
			if (bucket !== shown) {
				shown = bucket;
				setLevel(peak);
			}
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "hidden h-8 w-16 items-end gap-px sm:flex",
		"aria-hidden": "true",
		children: Array.from({ length: 8 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: cn("w-1.5 rounded-sm", level * 8 > index ? "bg-phosphor" : "bg-raised"),
			style: { height: `${8 + index * 3}px` }
		}, index))
	});
}
var SplitComponent = Studio;
export { SplitComponent as component };
