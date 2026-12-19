import assert from "node:assert/strict";
import test from "node:test";
import { fft } from "./fft.ts";
import { separateFloat } from "./separate.ts";
import { transcribeFloat } from "./transcribe.ts";
import { encodeWav24, decodeWavPcm } from "./wav.ts";
import { zipStore } from "./zip.ts";
import { GM_PROGRAMS } from "../midi/gm.ts";
import { demoProject } from "../midi/demo.ts";
import { parseMidi, writeMidi } from "../midi/smf.ts";

test("fft peaks on a real sine", () => {
  const n = 2048;
  const bin = 10;
  const re = new Float32Array(n);
  const im = new Float32Array(n);
  for (let i = 0; i < n; i++) re[i] = Math.cos((2 * Math.PI * bin * i) / n);
  fft(re, im, false);
  let best = 0;
  let at = 0;
  for (let k = 0; k < n / 2; k++) {
    const mag = Math.hypot(re[k] ?? 0, im[k] ?? 0);
    if (mag > best) {
      best = mag;
      at = k;
    }
  }
  assert.equal(at, bin);
});

test("midi roundtrip keeps the demo arrangement", () => {
  const project = demoProject();
  const bytes = writeMidi(project, "multi");
  const back = parseMidi(bytes);
  assert.equal(back.bpm, project.bpm);
  assert.equal(back.tracks.length, project.tracks.length);
  project.tracks.forEach((track, index) => {
    const parsed = back.tracks[index];
    assert.ok(parsed);
    assert.equal(parsed.notes.length, track.notes.length);
    assert.equal(parsed.channel, track.channel);
    assert.equal(parsed.program, track.program);
    const srcPitches = track.notes.map((note) => note.pitch).sort((a, b) => a - b);
    const dstPitches = parsed.notes.map((note) => note.pitch).sort((a, b) => a - b);
    assert.deepEqual(dstPitches, srcPitches);
  });
  const single = parseMidi(writeMidi(project, "single"));
  const notes = single.tracks.reduce((sum, track) => sum + track.notes.length, 0);
  assert.equal(notes, project.tracks.reduce((sum, track) => sum + track.notes.length, 0));
});

test("wav is 24-bit 48 kHz", () => {
  const tone = new Float32Array(480);
  for (let i = 0; i < tone.length; i++) tone[i] = Math.sin((2 * Math.PI * 440 * i) / 48000) * 0.4;
  const wav = encodeWav24([tone, tone], 48000);
  const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  assert.equal(String.fromCharCode(wav[0]!, wav[1]!, wav[2]!, wav[3]!), "RIFF");
  assert.equal(view.getUint16(22, true), 2);
  assert.equal(view.getUint32(24, true), 48000);
  assert.equal(view.getUint16(34, true), 24);
});

test("wav 24-bit roundtrip", () => {
  const tone = new Float32Array(8);
  for (let i = 0; i < tone.length; i++) tone[i] = i % 2 === 0 ? 0.5 : -0.25;
  const decoded = decodeWavPcm(encodeWav24([tone, tone], 48000));
  assert.ok(decoded);
  assert.equal(decoded.sampleRate, 48000);
  assert.equal(decoded.channels.length, 2);
  assert.equal(decoded.channels[0]?.length, 8);
  assert.ok(Math.abs((decoded.channels[0]?.[0] ?? 0) - 0.5) < 0.0001);
  assert.ok(Math.abs((decoded.channels[1]?.[1] ?? 0) + 0.25) < 0.0001);
  assert.equal(decodeWavPcm(new Uint8Array([1, 2, 3, 4])), null);
});

test("zip store roundtrip", async () => {
  const { execFileSync } = await import("node:child_process");
  const { writeFileSync, mkdtempSync, readFileSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const zip = zipStore([{ name: "hola.txt", data: new TextEncoder().encode("meow") }]);
  const dir = mkdtempSync(join(tmpdir(), "meow-"));
  const file = join(dir, "stems.zip");
  writeFileSync(file, zip);
  const out = execFileSync("unzip", ["-p", file, "hola.txt"], { encoding: "utf8" });
  assert.equal(out, "meow");
  assert.ok(readFileSync(file).byteLength > 20);
});

test("stems sum back to the source", async () => {
  const sr = 22050;
  const length = sr;
  const left = new Float32Array(length);
  const right = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const t = i / sr;
    const bass = Math.sin(2 * Math.PI * 82 * t) * 0.3;
    const voice = Math.sin(2 * Math.PI * 440 * t) * 0.2;
    const wide = Math.sin(2 * Math.PI * 660 * t) * 0.15;
    left[i] = bass + voice + wide;
    right[i] = bass + voice - wide;
  }
  const { stems } = await separateFloat([left, right], sr);
  let err = 0;
  let energy = 0;
  for (let i = 2000; i < length - 2000; i += 8) {
    const sum =
      (stems.vocals[0]?.[i] ?? 0) + (stems.bass[0]?.[i] ?? 0) + (stems.drums[0]?.[i] ?? 0) + (stems.other[0]?.[i] ?? 0);
    const diff = sum - (left[i] ?? 0);
    err += diff * diff;
    energy += (left[i] ?? 0) ** 2;
  }
  assert.ok(err / energy < 0.02, `reconstruction error ${err / energy}`);
});

test("a pure tone becomes a MIDI note", async () => {
  const sr = 22050;
  const length = sr;
  const data = new Float32Array(length);
  for (let i = 0; i < length; i++) data[i] = Math.sin((2 * Math.PI * 440 * i) / sr) * 0.4;
  const notes = await transcribeFloat([data], sr, "mono", 120, 0.25);
  assert.ok(notes.length >= 1);
  assert.ok(notes.some((note) => Math.abs(note.pitch - 69) <= 1));
});

test("general midi has 128 programs", () => {
  assert.equal(GM_PROGRAMS.length, 128);
});
