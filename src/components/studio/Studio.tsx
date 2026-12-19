import { useEffect, useRef, useState } from "react";
import { Download, Pause, Play, RotateCcw, Square, Upload } from "lucide-react";
import { engine } from "@/lib/audio/engine";
import {
  downloadMidi,
  downloadMixWav,
  downloadStemMidis,
  downloadTrackWavs,
  importFile,
  playPitch,
  requestCancel,
  togglePlay,
  stopToStart,
} from "@/lib/studio/actions";
import { readSession, saveSession } from "@/lib/studio/persist";
import { snapshotProject, useStudio, type StudioMode } from "@/lib/studio/store";
import { AudioLab } from "@/components/studio/AudioLab";
import { PianoRoll } from "@/components/studio/PianoRoll";
import { TrackPanel } from "@/components/studio/TrackPanel";
import { Button, Mark, cn, formatBeat } from "@/components/studio/ui";

const MODES: { id: StudioMode; label: string }[] = [
  { id: "estudio", label: "Estudio" },
  { id: "stems", label: "Stems" },
  { id: "amidi", label: "A MIDI" },
];

const KEYS: Record<string, number> = {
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
  KeyK: 12,
};

export function Studio() {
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
  const fileRef = useRef<HTMLInputElement>(null);
  const [desk, setDesk] = useState<"roll" | "pistas">("roll");

  useEffect(() => {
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
    const held = new Set<string>();
    const onDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (event.code === "Space") {
        event.preventDefault();
        void togglePlay();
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
      if (off === undefined || event.repeat || held.has(event.code)) return;
      held.add(event.code);
      event.preventDefault();
      playPitch(12 * (useStudio.getState().kbOctave + 1) + off);
    };
    const onUp = (event: KeyboardEvent) => held.delete(event.code);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      unsubStore();
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, []);

  return (
    <main className="flex h-dvh min-w-0 flex-col overflow-hidden bg-bg pb-16 text-fg">
      <header className="min-w-0 border-b border-line px-3 py-2">
        <div className="flex items-center gap-2">
          <Mark className="size-9 shrink-0 text-ginger" />
          <div className="min-w-0">
            <h1 className="font-display text-xl leading-none">Meow Stems</h1>
            <p className="truncate text-xs text-muted">MIDI, stems y WAV 48 kHz · 24-bit</p>
          </div>
        </div>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            aria-label="Nombre del proyecto"
            className="h-11 min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-sm text-fg"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <div className="grid grid-cols-3 rounded-lg bg-raised p-1 sm:flex" role="tablist" aria-label="Modo">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                className={cn(
                  "h-10 rounded-md px-3 text-sm",
                  mode === item.id ? "bg-ginger text-ink" : "text-muted",
                )}
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="flex min-w-0 flex-wrap items-center gap-2 border-b border-line px-3 py-2">
        <PlayButton />
        <Button className="px-2" aria-label="Detener y volver al inicio" onClick={() => stopToStart()}>
          <Square className="size-4" />
        </Button>
        <Button tone={loop ? "primary" : "quiet"} aria-pressed={loop} onClick={() => setLoop(!loop)}>
          <RotateCcw className="size-4" />
          Loop
        </Button>
        <Button tone={record ? "primary" : "quiet"} aria-pressed={record} onClick={() => setRecord(!record)}>
          Grabar
        </Button>
        <Clock cursor={cursor} />
        <Meter />
        <label className="flex items-center gap-2 text-xs text-muted">
          BPM
          <input
            className="h-11 w-16 rounded-md border border-line bg-bg px-2 text-fg tabular-nums"
            type="number"
            min={40}
            max={240}
            value={bpm}
            onChange={(event) => {
              engine.stop();
              setBpm(Number(event.target.value));
            }}
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-muted">
          Compases
          <input
            className="h-11 w-16 rounded-md border border-line bg-bg px-2 text-fg tabular-nums"
            type="number"
            min={1}
            max={128}
            value={bars}
            onChange={(event) => setBars(Number(event.target.value))}
          />
        </label>
        <Button onClick={() => fileRef.current?.click()} disabled={busy}>
          <Upload className="size-4" />
          Importar
        </Button>
        <input
          ref={fileRef}
          className="sr-only"
          type="file"
          accept=".flac,.wav,.wave,.mp3,.mid,.midi,audio/flac,audio/wav,audio/mpeg,audio/mp3,audio/*"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) void importFile(file);
          }}
        />
        <ExportMenu />
      </div>

      {busy ? (
        <div className="h-1 bg-raised" aria-hidden="true">
          <div className="h-full bg-ginger" style={{ width: `${Math.max(4, Math.round(progress * 100))}%` }} />
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
        <p className="min-w-0 truncate text-sm text-muted" role="status">
          {error || status}
        </p>
        {busy ? (
          <Button
            onClick={() => {
              requestCancel();
            }}
          >
            Cancelar
          </Button>
        ) : null}
      </div>

      {mode === "estudio" ? (
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="grid grid-cols-2 border-b border-line md:hidden" role="tablist" aria-label="Vista del estudio">
            <button
              type="button"
              role="tab"
              aria-selected={desk === "roll"}
              className={cn("h-11 text-sm", desk === "roll" ? "bg-ginger text-ink" : "text-muted")}
              onClick={() => setDesk("roll")}
            >
              Piano roll
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={desk === "pistas"}
              className={cn("h-11 text-sm", desk === "pistas" ? "bg-ginger text-ink" : "text-muted")}
              onClick={() => setDesk("pistas")}
            >
              Instrumentos
            </button>
          </div>
          <div className={cn("min-h-0 md:flex md:w-80 md:shrink-0", desk === "pistas" ? "flex flex-1" : "hidden", "md:flex")}>
            <TrackPanel />
          </div>
          <div className={cn("min-h-0 min-w-0 md:flex md:flex-1", desk === "roll" ? "flex flex-1" : "hidden", "md:flex")}>
            <PianoRoll />
          </div>
        </div>
      ) : (
        <AudioLab mode={mode} />
      )}
    </main>
  );
}

function ExportMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const item = (label: string, run: () => void) => (
    <button
      type="button"
      className="h-11 w-full rounded-md px-3 text-left text-sm text-fg hover:bg-raised"
      onClick={() => {
        setOpen(false);
        run();
      }}
    >
      {label}
    </button>
  );
  return (
    <div className="relative ml-auto" ref={box}>
      <Button tone="primary" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <Download className="size-4" />
        Exportar
      </Button>
      {open ? (
        <div className="absolute right-0 z-20 mt-2 w-64 rounded-lg border border-line bg-surface p-1">
          {item("MIDI multipista", () => downloadMidi("multi"))}
          {item("MIDI una sola pista", () => downloadMidi("single"))}
          {item("MIDI de la pista activa", () => downloadMidi("active"))}
          {item("ZIP de MIDI por pista", () => downloadStemMidis())}
          {item("WAV mezcla 48 kHz 24-bit", () => void downloadMixWav())}
          {item("ZIP WAV por pista", () => void downloadTrackWavs())}
        </div>
      ) : null}
    </div>
  );
}

function PlayButton() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => engine.subscribe((snap) => setPlaying(snap.playing)), []);
  return (
    <button
      type="button"
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full",
        playing ? "bg-phosphor text-phosphor-ink" : "bg-ginger text-ink",
      )}
      aria-label={playing ? "Pausa" : "Reproducir"}
      onClick={() => void togglePlay()}
    >
      {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
    </button>
  );
}

function Clock({ cursor }: { cursor: number }) {
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  useEffect(
    () =>
      engine.subscribe((snap) => {
        setPlaying(snap.playing);
        if (snap.playing) setBeat(snap.beat);
      }),
    [],
  );
  return (
    <p className="min-w-16 font-display text-lg tabular-nums text-fg">
      {formatBeat(playing ? beat : cursor)}
    </p>
  );
}

function Meter() {
  const [level, setLevel] = useState(0);
  useEffect(() => {
    let frame = 0;
    let shown = -1;
    const data = new Uint8Array(128);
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
  return (
    <span className="hidden h-8 w-16 items-end gap-px sm:flex" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <span
          key={index}
          className={cn("w-1.5 rounded-sm", level * 8 > index ? "bg-phosphor" : "bg-raised")}
          style={{ height: `${8 + index * 3}px` }}
        />
      ))}
    </span>
  );
}
