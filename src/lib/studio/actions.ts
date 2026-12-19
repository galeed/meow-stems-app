import { getBuffer, putBuffer } from "@/lib/audio/bank";
import { decodeImportedAudio } from "@/lib/audio/decode";
import { engine, playBuffer, stopBuffer } from "@/lib/audio/engine";
import { renderProject } from "@/lib/audio/render";
import { mixPeaks, peakNormalize, separateFloat } from "@/lib/audio/separate";
import { detectBpm, transcribeFloat } from "@/lib/audio/transcribe";
import { audioBufferToChannels, bufferFromChannels, encodeWav24, resampleChannels } from "@/lib/audio/wav";
import { zipStore } from "@/lib/audio/zip";
import { demoMix, demoProject } from "@/lib/midi/demo";
import { programName } from "@/lib/midi/gm";
import { parseMidi, writeMidi } from "@/lib/midi/smf";
import { STEM_LABEL, STEM_ORDER, toneAt, uid, type MidiTrack, type Project, type StemId } from "@/lib/midi/types";
import { readLibrary, saveSession, writeLibrary, type LibraryItem } from "@/lib/studio/persist";
import { activeTrack, snapshotProject, useStudio } from "@/lib/studio/store";

let cancelFlag = false;

const STEM_PROGRAM: Record<StemId, { program: number; channel: number; name: string }> = {
  vocals: { program: 53, channel: 2, name: "Voces" },
  drums: { program: 0, channel: 9, name: "Batería" },
  bass: { program: 33, channel: 0, name: "Bajo" },
  other: { program: 0, channel: 1, name: "Otros" },
};

export function requestCancel(): void {
  cancelFlag = true;
}

function slug(name: string): string {
  const clean = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return clean || "meow-stems";
}

export function downloadBytes(data: Uint8Array, filename: string, mime: string): void {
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
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function seek(beat: number): Promise<void> {
  const was = engine.playing;
  const loop = useStudio.getState().loop;
  engine.stop();
  useStudio.getState().setCursor(Math.max(0, beat));
  if (!was) return;
  await engine.resume();
  engine.play(snapshotProject(), Math.max(0, beat), loop);
}

export async function togglePlay(): Promise<void> {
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

export function stopToStart(): void {
  engine.stop();
  stopBuffer();
  useStudio.getState().setCursor(0);
}

export function playPitch(midi: number): void {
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
    velocity: 104,
  };
  state.addNote(track.id, note);
  if (!engine.playing) state.setCursor(start + state.noteLength);
}

let phraseToken = 0;

function playPhrase(track: MidiTrack): void {
  const token = ++phraseToken;
  const notes = track.channel === 9 ? [36, 38, 42, 46] : [60, 64, 67, 72];
  notes.forEach((midi, index) => {
    window.setTimeout(() => {
      if (token !== phraseToken) return;
      engine.preview(track, midi);
    }, index * 150);
  });
}

export async function changeInstrument(
  id: string,
  patch: Partial<Pick<MidiTrack, "program" | "channel">>,
): Promise<void> {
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

export async function auditionTrack(id: string): Promise<void> {
  const track = useStudio.getState().tracks.find((item) => item.id === id);
  if (!track || engine.playing) return;
  await engine.resume();
  playPhrase(track);
}

export async function importFile(file: File): Promise<void> {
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
    state.setStatus("Decodificando audio…", 0.2);
    await engine.resume();
    const ctx = engine.context();
    const raw = await file.arrayBuffer();
    const buffer = await decodeImportedAudio(ctx, file.name, raw);
    rememberSource(buffer, file.name);
    const where = useStudio.getState().mode === "estudio" ? "stems" : useStudio.getState().mode;
    if (useStudio.getState().mode === "estudio") useStudio.getState().setMode("stems");
    useStudio.getState().setStatus(
      `${file.name} · ${buffer.sampleRate} Hz · ${buffer.numberOfChannels === 1 ? "mono" : "estéreo"}. Listo en ${where === "amidi" ? "A MIDI" : "Stems"}.`,
      1,
    );
  } catch (error) {
    useStudio.getState().setError(error instanceof Error ? error.message : "No se pudo importar.");
  } finally {
    useStudio.getState().setBusy(false);
  }
}

export async function loadDemoMix(): Promise<void> {
  const state = useStudio.getState();
  if (state.busy) return;
  state.setBusy(true);
  state.setError("");
  try {
    await engine.resume();
    const mix = demoMix(44100);
    const buffer = bufferFromChannels(engine.context(), mix.channels, mix.sampleRate);
    rememberSource(buffer, "Mezcla demo");
    useStudio.getState().setImportBpm(120);
    useStudio.getState().setStatus("Mezcla demo lista: bajo, melodía, acorde estéreo y batería.", 1);
  } catch (error) {
    useStudio.getState().setError(error instanceof Error ? error.message : "No pude crear la demo.");
  } finally {
    useStudio.getState().setBusy(false);
  }
}

function rememberSource(buffer: AudioBuffer, name: string): void {
  const id = uid("src");
  putBuffer(id, buffer);
  const channels = audioBufferToChannels(buffer);
  useStudio.getState().setAudioMeta({
    sourceName: name,
    sourceDuration: buffer.duration,
    sourceRate: buffer.sampleRate,
    sourcePeaks: mixPeaks(channels, 180),
    sourceId: id,
  });
}

function sourceBuffer(): AudioBuffer {
  const buffer = getBuffer(useStudio.getState().sourceId);
  if (!buffer) throw new Error("Primero importa un WAV, MP3 o FLAC, o carga la mezcla demo.");
  return buffer;
}

export async function separateCurrent(): Promise<void> {
  const state = useStudio.getState();
  if (state.busy) return;
  cancelFlag = false;
  state.setBusy(true);
  state.setError("");
  try {
    const buffer = sourceBuffer();
    const channels = audioBufferToChannels(buffer);
    const result = await separateFloat(channels, buffer.sampleRate, {
      shouldCancel: () => cancelFlag,
      onProgress: (progress, label) => useStudio.getState().setStatus(label, progress),
    });
    const ctx = engine.context();
    const stemIds: Partial<Record<StemId, string>> = {};
    const stemPeaks: Partial<Record<StemId, number[]>> = {};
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

export async function detectImportBpm(): Promise<void> {
  try {
    const buffer = sourceBuffer();
    const bpm = detectBpm(audioBufferToChannels(buffer), buffer.sampleRate);
    useStudio.getState().setImportBpm(bpm);
    useStudio.getState().setStatus(`Tempo detectado: ${bpm} BPM. Ajústalo si el compás no cae en su sitio.`);
  } catch (error) {
    useStudio.getState().setError(error instanceof Error ? error.message : "No pude detectar el tempo.");
  }
}

export async function transcribe(mode: "single" | "stems"): Promise<void> {
  const state = useStudio.getState();
  if (state.busy) return;
  cancelFlag = false;
  state.setBusy(true);
  state.setError("");
  try {
    const buffer = sourceBuffer();
    const bpm = state.importBpm;
    const grid = state.quantizeImport ? 0.25 : null;
    let tracks: MidiTrack[] = [];
    if (mode === "single") {
      useStudio.getState().setStatus("Transcribiendo a una pista…", 0.05);
      const notes = await transcribeFloat(
        audioBufferToChannels(buffer),
        buffer.sampleRate,
        "poly",
        bpm,
        grid,
        (progress, label) => useStudio.getState().setStatus(label, progress),
      );
      tracks = [makeTrack("Mezcla", 0, 0, notes, 0)];
    } else {
      let stems = currentStemChannels();
      if (!stems) {
        const separated = await separateFloat(audioBufferToChannels(buffer), buffer.sampleRate, {
          shouldCancel: () => cancelFlag,
          onProgress: (progress, label) => useStudio.getState().setStatus(label, progress * 0.55),
        });
        const ctx = engine.context();
        const stemIds: Partial<Record<StemId, string>> = {};
        const stemPeaks: Partial<Record<StemId, number[]>> = {};
        stems = {} as Record<StemId, Float32Array[]>;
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
        const id = STEM_ORDER[i]!;
        const spec = STEM_PROGRAM[id];
        const transcribeMode = id === "drums" ? "drums" : id === "other" ? "poly" : "mono";
        const notes = await transcribeFloat(stems[id], sampleRate, transcribeMode, bpm, grid, (progress, label) =>
          useStudio.getState().setStatus(`${spec.name}: ${label}`, 0.55 + (i + progress) / STEM_ORDER.length * 0.45),
        );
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

function longest(tracks: MidiTrack[]): number {
  let end = 4;
  for (const track of tracks) {
    for (const note of track.notes) end = Math.max(end, note.start + note.duration);
  }
  return end;
}

function makeTrack(name: string, program: number, channel: number, notes: MidiTrack["notes"], index: number): MidiTrack {
  return {
    id: uid("trk"),
    name,
    program,
    channel,
    notes,
    mute: false,
    solo: false,
    volume: channel === 9 ? 0.75 : 0.84,
    tone: toneAt(index),
  };
}

function currentStemChannels(): Record<StemId, Float32Array[]> | null {
  const ids = useStudio.getState().stemIds;
  if (!STEM_ORDER.every((id) => ids[id] && getBuffer(ids[id]))) return null;
  const out = {} as Record<StemId, Float32Array[]>;
  for (const id of STEM_ORDER) {
    const buffer = getBuffer(ids[id]);
    if (!buffer) return null;
    out[id] = audioBufferToChannels(buffer);
  }
  return out;
}

export async function playSource(): Promise<void> {
  const buffer = getBuffer(useStudio.getState().sourceId);
  if (!buffer) return;
  engine.stop();
  await playBuffer(buffer);
}

export async function playStem(id: StemId): Promise<void> {
  const buffer = getBuffer(useStudio.getState().stemIds[id]);
  if (!buffer) return;
  engine.stop();
  await playBuffer(buffer);
}

async function wavBytes(buffer: AudioBuffer): Promise<Uint8Array> {
  const resampled = await resampleChannels(audioBufferToChannels(buffer), buffer.sampleRate, 48000);
  return encodeWav24(resampled.channels, resampled.sampleRate);
}

export async function downloadStemWav(id: StemId): Promise<void> {
  const buffer = getBuffer(useStudio.getState().stemIds[id]);
  if (!buffer) return;
  const bytes = await wavBytes(buffer);
  downloadBytes(bytes, `meow-stems-${id}-48k24.wav`, "audio/wav");
}

export async function downloadAllStemWavs(): Promise<void> {
  const state = useStudio.getState();
  if (state.busy) return;
  state.setBusy(true);
  try {
    const files: { name: string; data: Uint8Array }[] = [];
    for (const id of STEM_ORDER) {
      const buffer = getBuffer(state.stemIds[id]);
      if (!buffer) continue;
      files.push({ name: `${STEM_LABEL[id].toLowerCase()}-48k24.wav`, data: await wavBytes(buffer) });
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

export function downloadOriginalWav(): void {
  const buffer = getBuffer(useStudio.getState().sourceId);
  if (!buffer) return;
  void wavBytes(buffer).then((bytes) => downloadBytes(bytes, "meow-stems-original-48k24.wav", "audio/wav"));
}

function project(): Project {
  return snapshotProject();
}

export function downloadMidi(mode: "multi" | "single" | "active"): void {
  const current = project();
  const active = activeTrack();
  const bytes =
    mode === "active" && active
      ? writeMidi({ ...current, tracks: [active] }, "multi")
      : writeMidi(current, mode === "single" ? "single" : "multi");
  const suffix = mode === "single" ? "una-pista" : mode === "active" ? "pista-activa" : "multipista";
  downloadBytes(bytes, `${slug(current.name)}-${suffix}.mid`, "audio/midi");
}

export function downloadStemMidis(): void {
  const current = project();
  const files = current.tracks.map((track) => ({
    name: `${slug(track.name)}.mid`,
    data: writeMidi({ ...current, tracks: [track] }, "multi"),
  }));
  downloadBytes(zipStore(files), `${slug(current.name)}-midi-stems.zip`, "application/zip");
}

export async function downloadMixWav(): Promise<void> {
  const state = useStudio.getState();
  if (state.busy) return;
  state.setBusy(true);
  state.setStatus("Renderizando mezcla a 48 kHz…", 0.3);
  try {
    const rendered = await renderProject(project());
    const bytes = encodeWav24(audioBufferToChannels(rendered), rendered.sampleRate);
    downloadBytes(bytes, `${slug(state.name)}-mezcla-48k24.wav`, "audio/wav");
    useStudio.getState().setStatus("WAV de la mezcla listo: 48 kHz, 24 bits.", 1);
  } catch (error) {
    useStudio.getState().setError(error instanceof Error ? error.message : "No se pudo renderizar.");
  } finally {
    useStudio.getState().setBusy(false);
  }
}

export async function downloadTrackWavs(): Promise<void> {
  const state = useStudio.getState();
  if (state.busy) return;
  state.setBusy(true);
  try {
    const current = project();
    const files: { name: string; data: Uint8Array }[] = [];
    for (let i = 0; i < current.tracks.length; i++) {
      const track = current.tracks[i]!;
      useStudio.getState().setStatus(`Renderizando ${track.name}…`, (i + 1) / current.tracks.length);
      const rendered = await renderProject(current, track.id);
      files.push({
        name: `${slug(track.name)}-48k24.wav`,
        data: encodeWav24(audioBufferToChannels(rendered), rendered.sampleRate),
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

export function saveCopy(name: string): void {
  const items = readLibrary();
  const project = { ...snapshotProject(), name: name.trim() || snapshotProject().name };
  const next: LibraryItem[] = [{ name: project.name, savedAt: Date.now(), project }, ...items].slice(0, 10);
  writeLibrary(next);
  useStudio.getState().setStatus(`«${project.name}» guardado en este aparato.`);
}

export function libraryItems(): LibraryItem[] {
  return readLibrary();
}

export function openLibraryItem(index: number): void {
  const item = readLibrary()[index];
  if (!item) return;
  engine.stop();
  useStudio.getState().loadTracks(item.project.name, item.project.bpm, item.project.bars, item.project.tracks);
  saveSession(snapshotProject());
}

export function forgetLibraryItem(index: number): void {
  const items = readLibrary().filter((_, i) => i !== index);
  writeLibrary(items);
}

export function newProject(): void {
  engine.stop();
  const track = makeTrack("Piano", 0, 0, [], 0);
  useStudio.getState().loadTracks("Sin título", 100, 8, [track]);
  useStudio.getState().setStatus("Proyecto vacío. Dibuja en el piano roll o graba con el teclado.");
  saveSession(snapshotProject());
}

export function resetDemo(): void {
  engine.stop();
  const project = demoProject();
  useStudio.getState().loadTracks(project.name, project.bpm, project.bars, project.tracks);
  useStudio.getState().setStatus("Gato Nocturno restaurado.");
  saveSession(snapshotProject());
}
