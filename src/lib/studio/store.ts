import { create } from "zustand";
import { demoProject } from "@/lib/midi/demo";
import { emptyTrack } from "@/lib/midi/smf";
import { clamp, toneAt, uid, type MidiNote, type MidiTrack, type StemId } from "@/lib/midi/types";

export type StudioMode = "estudio" | "stems" | "amidi";

const demo = demoProject();

export type StudioState = {
  mode: StudioMode;
  name: string;
  bpm: number;
  bars: number;
  snap: number;
  noteLength: number;
  cursor: number;
  loop: boolean;
  record: boolean;
  kbOctave: number;
  viewLow: number;
  pxPerBeat: number;
  activeTrackId: string;
  tracks: MidiTrack[];
  selectedNoteId: string | null;
  sourceName: string;
  sourceDuration: number;
  sourceRate: number;
  sourcePeaks: number[];
  sourceId: string | null;
  stemPeaks: Partial<Record<StemId, number[]>>;
  stemIds: Partial<Record<StemId, string>>;
  normalizeStems: boolean;
  quantizeImport: boolean;
  importBpm: number;
  status: string;
  progress: number;
  busy: boolean;
  error: string;
  setMode: (mode: StudioMode) => void;
  setName: (name: string) => void;
  setBpm: (bpm: number) => void;
  setBars: (bars: number) => void;
  setSnap: (snap: number) => void;
  setNoteLength: (beats: number) => void;
  setCursor: (beat: number) => void;
  setLoop: (loop: boolean) => void;
  setRecord: (record: boolean) => void;
  setOctave: (octave: number) => void;
  setViewLow: (midi: number) => void;
  setZoom: (px: number) => void;
  setActive: (id: string) => void;
  selectNote: (id: string | null) => void;
  patchTrack: (id: string, patch: Partial<MidiTrack>) => void;
  addNote: (trackId: string, note: MidiNote) => void;
  updateNote: (trackId: string, noteId: string, patch: Partial<MidiNote>) => void;
  deleteNote: (trackId: string, noteId: string) => void;
  addTrack: () => void;
  duplicateTrack: (id: string) => void;
  removeTrack: (id: string) => void;
  transpose: (id: string, semis: number) => void;
  quantizeTrack: (id: string) => void;
  scaleVelocity: (id: string, factor: number) => void;
  loadTracks: (name: string, bpm: number, bars: number, tracks: MidiTrack[]) => void;
  setAudioMeta: (meta: {
    sourceName: string;
    sourceDuration: number;
    sourceRate: number;
    sourcePeaks: number[];
    sourceId: string | null;
  }) => void;
  setStems: (stemIds: Partial<Record<StemId, string>>, stemPeaks: Partial<Record<StemId, number[]>>) => void;
  setNormalize: (value: boolean) => void;
  setQuantizeImport: (value: boolean) => void;
  setImportBpm: (bpm: number) => void;
  setStatus: (status: string, progress?: number) => void;
  setBusy: (busy: boolean) => void;
  setError: (error: string) => void;
};

function mapTrack(tracks: MidiTrack[], id: string, fn: (track: MidiTrack) => MidiTrack): MidiTrack[] {
  return tracks.map((track) => (track.id === id ? fn(track) : track));
}

function growBars(bars: number, notes: MidiNote[]): number {
  let end = bars * 4;
  for (const note of notes) end = Math.max(end, note.start + note.duration);
  return clamp(Math.ceil(end / 4), 1, 128);
}

export const useStudio = create<StudioState>((set) => ({
  mode: "estudio",
  name: demo.name,
  bpm: demo.bpm,
  bars: demo.bars,
  snap: 0.25,
  noteLength: 1,
  cursor: 0,
  loop: true,
  record: false,
  kbOctave: 4,
  viewLow: 48,
  pxPerBeat: 36,
  activeTrackId: demo.tracks[3]?.id ?? demo.tracks[0]!.id,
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
  setActive: (activeTrackId) => set({ activeTrackId, selectedNoteId: null }),
  selectNote: (selectedNoteId) => set({ selectedNoteId }),
  patchTrack: (id, patch) => set((state) => ({ tracks: mapTrack(state.tracks, id, (track) => ({ ...track, ...patch })) })),
  addNote: (trackId, note) =>
    set((state) => {
      const tracks = mapTrack(state.tracks, trackId, (track) => ({ ...track, notes: [...track.notes, note] }));
      const owner = tracks.find((track) => track.id === trackId);
      return {
        tracks,
        bars: owner ? growBars(state.bars, owner.notes) : state.bars,
        selectedNoteId: note.id,
        activeTrackId: trackId,
      };
    }),
  updateNote: (trackId, noteId, patch) =>
    set((state) => {
      const tracks = mapTrack(state.tracks, trackId, (track) => ({
        ...track,
        notes: track.notes.map((note) => (note.id === noteId ? { ...note, ...patch } : note)),
      }));
      const owner = tracks.find((track) => track.id === trackId);
      return { tracks, bars: owner ? growBars(state.bars, owner.notes) : state.bars };
    }),
  deleteNote: (trackId, noteId) =>
    set((state) => ({
      tracks: mapTrack(state.tracks, trackId, (track) => ({
        ...track,
        notes: track.notes.filter((note) => note.id !== noteId),
      })),
      selectedNoteId: state.selectedNoteId === noteId ? null : state.selectedNoteId,
    })),
  addTrack: () =>
    set((state) => {
      const track = emptyTrack(state.tracks.length);
      return { tracks: [...state.tracks, track], activeTrackId: track.id, selectedNoteId: null };
    }),
  duplicateTrack: (id) =>
    set((state) => {
      const source = state.tracks.find((track) => track.id === id);
      if (!source) return {};
      const copy: MidiTrack = {
        ...source,
        id: uid("trk"),
        name: `${source.name} copia`,
        channel: source.channel === 9 ? 9 : Math.min(15, state.tracks.length + 1 === 9 ? 10 : state.tracks.length),
        tone: toneAt(state.tracks.length),
        notes: source.notes.map((note) => ({ ...note, id: uid("n") })),
      };
      return { tracks: [...state.tracks, copy], activeTrackId: copy.id };
    }),
  removeTrack: (id) =>
    set((state) => {
      const tracks = state.tracks.filter((track) => track.id !== id);
      const next = tracks.length > 0 ? tracks : [emptyTrack(0)];
      return {
        tracks: next,
        activeTrackId: next.some((track) => track.id === state.activeTrackId) ? state.activeTrackId : next[0]!.id,
        selectedNoteId: null,
      };
    }),
  transpose: (id, semis) =>
    set((state) => ({
      tracks: mapTrack(state.tracks, id, (track) =>
        track.channel === 9
          ? track
          : {
              ...track,
              notes: track.notes.map((note) => ({ ...note, pitch: clamp(note.pitch + semis, 0, 127) })),
            },
      ),
    })),
  quantizeTrack: (id) =>
    set((state) => ({
      tracks: mapTrack(state.tracks, id, (track) => ({
        ...track,
        notes: track.notes.map((note) => {
          const start = Math.max(0, Math.round(note.start / state.snap) * state.snap);
          const duration = Math.max(state.snap, Math.round(note.duration / state.snap) * state.snap);
          return { ...note, start, duration };
        }),
      })),
    })),
  scaleVelocity: (id, factor) =>
    set((state) => ({
      tracks: mapTrack(state.tracks, id, (track) => ({
        ...track,
        notes: track.notes.map((note) => ({
          ...note,
          velocity: clamp(Math.round(note.velocity * factor), 1, 127),
        })),
      })),
    })),
  loadTracks: (name, bpm, bars, tracks) =>
    set({
      name,
      bpm: clamp(Math.round(bpm) || 120, 40, 240),
      bars: clamp(bars, 1, 128),
      tracks: tracks.length > 0 ? tracks : [emptyTrack(0)],
      activeTrackId: tracks[0]?.id ?? "",
      selectedNoteId: null,
      cursor: 0,
      mode: "estudio",
    }),
  setAudioMeta: (meta) => set({ ...meta, stemIds: {}, stemPeaks: {}, error: "" }),
  setStems: (stemIds, stemPeaks) => set({ stemIds, stemPeaks }),
  setNormalize: (normalizeStems) => set({ normalizeStems }),
  setQuantizeImport: (quantizeImport) => set({ quantizeImport }),
  setImportBpm: (importBpm) => set({ importBpm: clamp(Math.round(importBpm) || 120, 40, 240) }),
  setStatus: (status, progress) => set({ status, error: "", ...(progress === undefined ? {} : { progress }) }),
  setBusy: (busy) => set({ busy }),
  setError: (error) => set({ error, busy: false }),
}));

export function snapshotProject() {
  const state = useStudio.getState();
  return { name: state.name, bpm: state.bpm, bars: state.bars, tracks: state.tracks };
}

export function activeTrack(): MidiTrack | undefined {
  const state = useStudio.getState();
  return state.tracks.find((track) => track.id === state.activeTrackId) ?? state.tracks[0];
}
