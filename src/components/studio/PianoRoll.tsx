import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Minus, Plus } from "lucide-react";
import { engine } from "@/lib/audio/engine";
import { seek } from "@/lib/studio/actions";
import { useStudio } from "@/lib/studio/store";
import { uid, type MidiNote, type Tone } from "@/lib/midi/types";
import { Button, tokenColor, toneColor } from "@/components/studio/ui";

const NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const BLACK = new Set([1, 3, 6, 8, 10]);
const RULER = 22;
const KEY_W = 56;

function noteName(midi: number): string {
  return `${NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
}

function snapTo(value: number, grid: number): number {
  return Math.max(0, Math.round(value / grid) * grid);
}

export function PianoRoll() {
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

  const hostRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 320, h: 240 });
  const [scrollBeat, setScrollBeat] = useState(0);
  const scrollRef = useRef(0);
  const dragRef = useRef<{
    mode: "move" | "resize" | "create";
    id: string;
    originBeat: number;
    originPitch: number;
    startBeat: number;
    duration: number;
    pitch: number;
  } | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const watch = new ResizeObserver(() => {
      setSize({ w: Math.max(200, host.clientWidth), h: Math.max(160, host.clientHeight) });
    });
    watch.observe(host);
    setSize({ w: Math.max(200, host.clientWidth), h: Math.max(160, host.clientHeight) });
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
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

  useEffect(() => {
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
        height: size.h,
      });
    };
    paint();
    const unsub = engine.subscribe((snapState) => {
      if (snapState.playing) {
        const vis = gridW / pxPerBeat;
        if (snapState.beat < scrollRef.current || snapState.beat > scrollRef.current + vis * 0.82) {
          scrollRef.current = Math.max(0, snapState.beat - 0.5);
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
  }, [tracks, activeId, selectedId, snap, cursor, song, viewLow, rows, rowH, pxPerBeat, gridW, size.h, scrollBeat]);

  function point(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const beat = scrollRef.current + x / pxPerBeat;
    const pitchIndex = Math.floor((y - RULER) / rowH);
    const pitch = viewLow + rows - 1 - pitchIndex;
    return { x, y, beat, pitch };
  }

  function onGridDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    const active = tracks.find((track) => track.id === activeId);
    if (!active) return;
    const { x, y, beat, pitch } = point(event);
    if (y < RULER) {
      void seek(snapTo(beat, snap));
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
        pitch: hit.pitch,
      };
      return;
    }
    const id = uid("n");
    const start = snapTo(beat, snap);
    const created: MidiNote = { id, pitch, start, duration: noteLength, velocity: 104 };
    addNote(active.id, created);
    dragRef.current = {
      mode: "create",
      id,
      originBeat: beat,
      originPitch: pitch,
      startBeat: start,
      duration: noteLength,
      pitch,
    };
    engine.preview(active, pitch);
  }

  function onGridMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    const { beat, pitch } = point(event);
    if (drag.mode === "resize" || drag.mode === "create") {
      const end = Math.max(drag.startBeat + snap, snapTo(beat, snap));
      updateNote(activeId, drag.id, { duration: Math.max(snap, end - drag.startBeat), pitch: drag.pitch });
      return;
    }
    const nextStart = snapTo(drag.startBeat + (beat - drag.originBeat), snap);
    const nextPitch = Math.max(0, Math.min(127, drag.pitch + (pitch - drag.originPitch)));
    updateNote(activeId, drag.id, { start: nextStart, pitch: nextPitch });
  }

  function onGridUp() {
    dragRef.current = null;
  }

  function onKeyDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const y = event.clientY - rect.top;
    const pitch = viewLow + rows - 1 - Math.floor((y - RULER) / rowH);
    const active = tracks.find((track) => track.id === activeId);
    if (!active || pitch < 0 || pitch > 127 || y < RULER) return;
    engine.preview(active, pitch);
    if (!record) return;
    const start = snapTo(engine.playing ? engine.beat : cursor, snap);
    addNote(active.id, { id: uid("n"), pitch, start, duration: noteLength, velocity: 104 });
  }

  const selected = tracks.find((track) => track.id === activeId)?.notes.find((note) => note.id === selectedId) ?? null;

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-bg">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2">
        <span className="text-xs text-muted">Rejilla</span>
        <select
          aria-label="Rejilla"
          className="h-11 rounded-md border border-line bg-surface px-2 text-sm text-fg"
          value={String(snap)}
          onChange={(event) => setSnap(Number(event.target.value))}
        >
          <option value="1">1/4</option>
          <option value="0.5">1/8</option>
          <option value="0.25">1/16</option>
          <option value="0.125">1/32</option>
        </select>
        <span className="text-xs text-muted">Duración</span>
        <select
          aria-label="Duración de nota nueva"
          className="h-11 rounded-md border border-line bg-surface px-2 text-sm text-fg"
          value={String(noteLength)}
          onChange={(event) => setNoteLength(Number(event.target.value))}
        >
          <option value="1">1 tiempo</option>
          <option value="0.5">1/2</option>
          <option value="0.25">1/4</option>
          <option value="0.125">1/8</option>
        </select>
        <Button className="px-2" onClick={() => setViewLow(viewLow + 12)} aria-label="Subir octava">
          + oct
        </Button>
        <Button className="px-2" onClick={() => setViewLow(viewLow - 12)} aria-label="Bajar octava">
          − oct
        </Button>
        <Button className="px-2" onClick={() => setZoom(pxPerBeat - 8)} aria-label="Alejar">
          <Minus className="size-4" />
        </Button>
        <Button className="px-2" onClick={() => setZoom(pxPerBeat + 8)} aria-label="Acercar">
          <Plus className="size-4" />
        </Button>
        {selected ? (
          <>
            <Button tone="ghost" onClick={() => deleteNote(activeId, selected.id)}>
              Borrar {noteName(selected.pitch)}
            </Button>
            <label className="flex h-11 items-center gap-2 text-xs text-muted">
              Velocidad
              <input
                className="h-11 w-24"
                type="range"
                min={1}
                max={127}
                value={selected.velocity}
                aria-label="Velocidad de la nota"
                onChange={(event) => updateNote(activeId, selected.id, { velocity: Number(event.target.value) })}
              />
              <span className="w-8 tabular-nums text-fg">{selected.velocity}</span>
            </label>
          </>
        ) : null}
        <span className="ml-auto hidden text-xs text-muted lg:inline">Clic dibuja · arrastra mueve · borde derecho alarga</span>
      </div>
      <div ref={hostRef} className="relative min-h-0 flex-1 overflow-hidden">
        <canvas
          ref={keysRef}
          className="absolute top-0 left-0"
          style={{ width: KEY_W, height: size.h }}
          onPointerDown={onKeyDown}
        />
        <canvas
          ref={gridRef}
          className="absolute top-0 touch-none"
          style={{ left: KEY_W, width: `calc(100% - ${KEY_W}px)`, height: size.h }}
          onPointerDown={onGridDown}
          onPointerMove={onGridMove}
          onPointerUp={onGridUp}
          onPointerCancel={onGridUp}
        />
      </div>
      <label className="flex items-center gap-3 border-t border-line px-3 py-2 text-xs text-muted">
        Línea de tiempo
        <input
          className="h-11 min-w-0 flex-1"
          type="range"
          min={0}
          max={Math.max(4, song - visibleBeats / 2)}
          step={0.25}
          value={Math.min(scrollBeat, Math.max(0, song))}
          onChange={(event) => {
            const next = Number(event.target.value);
            scrollRef.current = next;
            setScrollBeat(next);
          }}
          aria-label="Desplazar el piano roll"
        />
      </label>
    </section>
  );
}

function drawRoll(opts: {
  grid: HTMLCanvasElement | null;
  keys: HTMLCanvasElement | null;
  tracks: { id: string; tone: Tone; notes: MidiNote[] }[];
  activeId: string;
  selectedId: string | null;
  snap: number;
  cursor: number;
  song: number;
  viewLow: number;
  rows: number;
  rowH: number;
  pxPerBeat: number;
  scrollBeat: number;
  width: number;
  height: number;
}) {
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
      const black = BLACK.has(((pitch % 12) + 12) % 12);
      ctx.fillStyle = black ? tokenColor("--color-bg") : bg;
      ctx.fillRect(0, y, KEY_W, opts.rowH);
      ctx.fillStyle = black ? muted : fg;
      ctx.fillText(noteName(pitch), 6, y + opts.rowH / 2);
      ctx.strokeStyle = line;
      ctx.beginPath();
      ctx.moveTo(0, y + opts.rowH);
      ctx.lineTo(KEY_W, y + opts.rowH);
      ctx.moveTo(KEY_W - 1, y);
      ctx.lineTo(KEY_W - 1, y + opts.rowH);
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
      if (BLACK.has(((pitch % 12) + 12) % 12)) {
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
    const drawNotes = (active: boolean) => {
      for (const track of opts.tracks) {
        if ((track.id === opts.activeId) !== active) continue;
        ctx.globalAlpha = active ? 1 : 0.28;
        ctx.fillStyle = toneColor(track.tone);
        for (const note of track.notes) {
          if (note.pitch < opts.viewLow || note.pitch >= opts.viewLow + opts.rows) continue;
          const x = (note.start - opts.scrollBeat) * opts.pxPerBeat;
          const w = Math.max(4, note.duration * opts.pxPerBeat - 2);
          if (x + w < 0 || x > opts.width) continue;
          const row = opts.viewLow + opts.rows - 1 - note.pitch;
          const y = RULER + row * opts.rowH + 2;
          const h = Math.max(6, opts.rowH - 4);
          roundRect(ctx, x, y, w, h, 4);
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
    const playBeat = engine.playing ? engine.beat : opts.cursor;
    const px = (playBeat - opts.scrollBeat) * opts.pxPerBeat;
    if (px >= 0 && px <= opts.width) {
      ctx.strokeStyle = engine.playing ? phosphor : ginger;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, opts.height);
      ctx.stroke();
    }
  });
}

function paintCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  dpr: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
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

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}
