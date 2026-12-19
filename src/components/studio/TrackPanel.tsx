import { useEffect, useState } from "react";
import { Copy, Drum, Plus, Trash2 } from "lucide-react";
import { familyOf, groupedPrograms, INSTRUMENT_PRESETS, programName } from "@/lib/midi/gm";
import { auditionTrack, changeInstrument, forgetLibraryItem, libraryItems, newProject, openLibraryItem, playPitch, resetDemo, saveCopy } from "@/lib/studio/actions";
import { useStudio } from "@/lib/studio/store";
import type { LibraryItem } from "@/lib/studio/persist";
import { Button, Field, cn, fieldClass } from "@/components/studio/ui";

const WHITES = [0, 2, 4, 5, 7, 9, 11];
const BLACKS = [1, 3, 6, 8, 10];

export function TrackPanel() {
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
  const [library, setLibrary] = useState<LibraryItem[]>([]);
  const [copyName, setCopyName] = useState("");
  const active = tracks.find((track) => track.id === activeId) ?? tracks[0];

  useEffect(() => {
    setLibrary(libraryItems());
  }, [tracks, copyName]);

  if (!active) return null;
  const base = 12 * (kbOctave + 1);

  return (
    <aside className="flex min-h-0 w-full flex-1 flex-col gap-3 overflow-y-auto bg-surface p-3 md:w-80 md:flex-none md:border-r md:border-line">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-lg text-fg">Pistas</h2>
        <Button onClick={() => addTrack()} aria-label="Nueva pista">
          <Plus className="size-4" />
          Nueva
        </Button>
      </div>
      <ul className="flex flex-col gap-2">
        {tracks.map((track) => {
          const on = track.id === active.id;
          return (
            <li key={track.id}>
              <button
                type="button"
                onClick={() => setActive(track.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md border px-2 py-2 text-left",
                  on ? "border-ginger bg-raised" : "border-line bg-bg",
                )}
              >
                <span
                  className={cn(
                    "size-3 shrink-0 rounded-full",
                    track.tone === "phosphor" && "bg-phosphor",
                    track.tone === "ivory" && "bg-fg",
                    track.tone === "clay" && "bg-muted",
                    track.tone === "ginger" && "bg-ginger",
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-fg">{track.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {track.channel === 9 ? "Kit GM · canal 10" : `${familyOf(track.program)} · ${programName(track.program)}`}
                  </span>
                </span>
                <span className="text-xs tabular-nums text-muted">{track.notes.length}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="grid grid-cols-2 gap-2">
        <Field label="Nombre">
          <input
            className={fieldClass}
            value={active.name}
            onChange={(event) => patchTrack(active.id, { name: event.target.value })}
          />
        </Field>
        <Field label="Volumen">
          <input
            className="h-11"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={active.volume}
            aria-label={`Volumen de ${active.name}`}
            onChange={(event) => patchTrack(active.id, { volume: Number(event.target.value) })}
          />
        </Field>
      </div>

      <Field label="Instrumento">
        <select
          className={fieldClass}
          value={active.channel === 9 ? 0 : active.program}
          disabled={active.channel === 9}
          onChange={(event) => void changeInstrument(active.id, { program: Number(event.target.value) })}
        >
          {groupedPrograms().map((group) => (
            <optgroup key={group.family} label={group.family}>
              {group.items.map((item) => (
                <option key={item.program} value={item.program}>
                  {item.program.toString().padStart(3, "0")} {item.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {INSTRUMENT_PRESETS.map((preset) => {
          const on = active.channel !== 9 && active.program === preset.program;
          return (
            <Button
              key={preset.label}
              tone={on ? "primary" : "quiet"}
              className="shrink-0"
              onClick={() =>
                void changeInstrument(active.id, {
                  program: preset.program,
                  channel: active.channel === 9 ? freeMelodicChannel(tracks, active.channel) : active.channel,
                })
              }
            >
              {preset.label}
            </Button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {active.channel === 9 ? (
          <Button
            tone="ghost"
            onClick={() =>
              void changeInstrument(active.id, { channel: freeMelodicChannel(tracks, 9), program: active.program || 0 })
            }
          >
            Pasar a melódico
          </Button>
        ) : (
          <Button tone="ghost" onClick={() => void changeInstrument(active.id, { channel: 9, program: 0 })}>
            <Drum className="size-4" />
            Usar batería
          </Button>
        )}
        <Button tone="quiet" onClick={() => void auditionTrack(active.id)}>
          Oír timbre
        </Button>
        <Button tone="quiet" onClick={() => patchTrack(active.id, { mute: !active.mute })}>
          {active.mute ? "Activar" : "Silenciar"}
        </Button>
        <Button tone={active.solo ? "primary" : "quiet"} onClick={() => patchTrack(active.id, { solo: !active.solo })}>
          Solo
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => transpose(active.id, -12)} disabled={active.channel === 9}>
          −12
        </Button>
        <Button onClick={() => transpose(active.id, -1)} disabled={active.channel === 9}>
          −1
        </Button>
        <Button onClick={() => transpose(active.id, 1)} disabled={active.channel === 9}>
          +1
        </Button>
        <Button onClick={() => transpose(active.id, 12)} disabled={active.channel === 9}>
          +12
        </Button>
        <Button onClick={() => quantizeTrack(active.id)}>Cuantizar {snap === 0.25 ? "1/16" : ""}</Button>
        <Button onClick={() => scaleVelocity(active.id, 0.85)}>Más suave</Button>
        <Button onClick={() => scaleVelocity(active.id, 1.15)}>Más fuerte</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => duplicateTrack(active.id)}>
          <Copy className="size-4" />
          Duplicar
        </Button>
        <Button onClick={() => removeTrack(active.id)}>
          <Trash2 className="size-4" />
          Borrar pista
        </Button>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs text-muted">Teclado · octava</span>
          <span className="flex gap-2">
            <Button className="px-2" onClick={() => setOctave(kbOctave - 1)} aria-label="Octava más grave">
              −
            </Button>
            <span className="flex h-11 items-center tabular-nums text-sm text-fg">C{kbOctave}</span>
            <Button className="px-2" onClick={() => setOctave(kbOctave + 1)} aria-label="Octava más aguda">
              +
            </Button>
          </span>
        </div>
        <div className="relative h-16 select-none">
          <div className="flex h-full gap-px">
            {WHITES.map((off) => (
              <button
                key={off}
                type="button"
                aria-label={noteLabel(base + off)}
                className="h-full flex-1 rounded-sm bg-fg text-ink"
                onPointerDown={(event) => {
                  event.preventDefault();
                  playPitch(base + off);
                }}
              />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-9">
            {BLACKS.map((off) => (
              <button
                key={off}
                type="button"
                aria-label={noteLabel(base + off)}
                style={{ left: `${blackLeft(off)}%` }}
                className="pointer-events-auto absolute h-full w-[9%] rounded-sm bg-bg text-fg"
                onPointerDown={(event) => {
                  event.preventDefault();
                  playPitch(base + off);
                }}
              />
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-muted">En un teclado de ordenador: A S D F G H J tocan, W E T Y U son las negras. Espacio reproduce.</p>
      </div>

      <div className="mt-auto flex flex-col gap-2 border-t border-line pt-3">
        <div className="flex gap-2">
          <Button onClick={() => newProject()}>Nuevo</Button>
          <Button onClick={() => resetDemo()}>Demo</Button>
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            saveCopy(copyName);
            setCopyName("");
            setLibrary(libraryItems());
          }}
        >
          <input
            className={fieldClass}
            placeholder="Nombre de la copia"
            value={copyName}
            onChange={(event) => setCopyName(event.target.value)}
            aria-label="Nombre para guardar"
          />
          <Button tone="primary" type="submit">
            Guardar
          </Button>
        </form>
        {library.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {library.map((item, index) => (
              <li key={`${item.savedAt}-${item.name}`} className="flex gap-2">
                <button
                  type="button"
                  className="h-11 min-w-0 flex-1 truncate rounded-md bg-bg px-2 text-left text-sm text-fg"
                  onClick={() => openLibraryItem(index)}
                >
                  {item.name}
                </button>
                <Button className="px-2" onClick={() => { forgetLibraryItem(index); setLibrary(libraryItems()); }} aria-label={`Olvidar ${item.name}`}>
                  <Trash2 className="size-4" />
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted">Las copias se quedan en este aparato.</p>
        )}
      </div>
    </aside>
  );
}

function freeMelodicChannel(tracks: { channel: number }[], current: number): number {
  if (current !== 9) return current;
  const used = new Set(tracks.map((track) => track.channel));
  let channel = 0;
  while ((used.has(channel) || channel === 9) && channel < 16) channel += 1;
  return Math.min(15, channel === 9 ? 0 : channel);
}

function noteLabel(midi: number): string {
  const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  return `${names[midi % 12]}${Math.floor(midi / 12) - 1}`;
}

function blackLeft(off: number): number {
  const before = WHITES.filter((white) => white < off).length;
  return (before / WHITES.length) * 100 - 4.5;
}
