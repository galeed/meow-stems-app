import { useRef, useState } from "react";
import { Download, Music, Sparkles, Upload, Waves } from "lucide-react";
import {
  detectImportBpm,
  downloadAllStemWavs,
  downloadOriginalWav,
  downloadStemWav,
  importFile,
  loadDemoMix,
  playSource,
  playStem,
  transcribe,
  separateCurrent,
} from "@/lib/studio/actions";
import { useStudio, type StudioMode } from "@/lib/studio/store";
import { STEM_LABEL, STEM_ORDER, type StemId } from "@/lib/midi/types";
import { Button, cn, formatDuration } from "@/components/studio/ui";

export function AudioLab({ mode }: { mode: StudioMode }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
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

  return (
    <section className="min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-4">
        <div>
          <h2 className="font-display text-3xl text-fg">{mode === "stems" ? "Separar en stems" : "Convertir a MIDI"}</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            {mode === "stems"
              ? "Solo separación: voces, batería, bajo y el resto. Es un corte espectral en este aparato, y si sumas las cuatro pistas vuelve la mezcla. Exporta cada stem o el ZIP en WAV 48 kHz 24-bit."
              : "Convierte el audio a una sola pista MIDI, o separa primero y saca una pista por instrumento. Después, en Estudio, cambias el timbre y exportas MIDI o WAV."}
          </p>
        </div>

        <div
          className={cn(
            "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-4 py-8 text-center",
            over ? "border-ginger bg-raised" : "border-line bg-surface",
          )}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            const file = event.dataTransfer.files[0];
            if (file) void importFile(file);
          }}
        >
          <Upload className="size-6 text-ginger" />
          <p className="text-sm text-fg">Suelta un FLAC, WAV, MP3 o MIDI</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Button tone="primary" onClick={() => inputRef.current?.click()} disabled={busy}>
              Importar archivo
            </Button>
            <Button onClick={() => void loadDemoMix()} disabled={busy}>
              <Sparkles className="size-4" />
              Mezcla demo
            </Button>
          </div>
          <input
            ref={inputRef}
            className="sr-only"
            type="file"
            accept=".flac,.wav,.mp3,.mid,.midi,audio/flac,audio/wav,audio/mpeg,audio/mp3,audio/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void importFile(file);
            }}
          />
        </div>

        {sourceId ? (
          <article className="rounded-lg border border-line bg-surface p-3">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="truncate text-base text-fg">{sourceName}</h3>
              <p className="text-xs tabular-nums text-muted">
                {formatDuration(sourceDuration)} · {sourceRate} Hz
              </p>
            </div>
            <Wave peaks={sourcePeaks} tone="ginger" />
            <div className="mt-3 flex flex-wrap gap-2">
              <Button onClick={() => void playSource()}>Oír original</Button>
              <Button tone="ghost" onClick={() => downloadOriginalWav()}>
                WAV 48 kHz 24-bit
              </Button>
            </div>
          </article>
        ) : null}

        <div className="flex flex-wrap items-end gap-3">
          {mode === "amidi" ? (
            <>
              <label className="flex flex-col gap-1 text-xs text-muted">
                BPM para el MIDI
                <input
                  className="h-11 w-24 rounded-md border border-line bg-bg px-2 text-fg tabular-nums"
                  type="number"
                  min={40}
                  max={240}
                  value={importBpm}
                  onChange={(event) => setImportBpm(Number(event.target.value))}
                />
              </label>
              <Button onClick={() => void detectImportBpm()} disabled={!sourceId || busy}>
                Detectar tempo
              </Button>
              <label className="flex h-11 items-center gap-2 text-sm text-fg">
                <input
                  type="checkbox"
                  checked={quantizeImport}
                  onChange={(event) => setQuantizeImport(event.target.checked)}
                />
                Cuantizar a 1/16
              </label>
            </>
          ) : (
            <label className="flex h-11 items-center gap-2 text-sm text-fg">
              <input type="checkbox" checked={normalizeStems} onChange={(event) => setNormalize(event.target.checked)} />
              Normalizar cada stem
            </label>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {mode === "stems" ? (
            <Button tone="primary" onClick={() => void separateCurrent()} disabled={!sourceId || busy}>
              <Waves className="size-4" />
              Separar en 4 stems
            </Button>
          ) : (
            <>
              <Button tone="primary" onClick={() => void transcribe("single")} disabled={!sourceId || busy}>
                <Music className="size-4" />
                MIDI una pista
              </Button>
              <Button tone="ghost" onClick={() => void transcribe("stems")} disabled={!sourceId || busy}>
                MIDI por instrumento
              </Button>
            </>
          )}
        </div>

        {stemsReady ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl text-fg">Stems</h3>
              <Button tone="primary" onClick={() => void downloadAllStemWavs()} disabled={busy}>
                <Download className="size-4" />
                ZIP WAV 48 kHz 24-bit
              </Button>
            </div>
            {STEM_ORDER.map((id) => (
              <StemRow key={id} id={id} peaks={stemPeaks[id] ?? []} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function StemRow({ id, peaks }: { id: StemId; peaks: number[] }) {
  const tone = id === "drums" ? "phosphor" : id === "bass" ? "ivory" : id === "other" ? "clay" : "ginger";
  return (
    <article className="rounded-lg border border-line bg-surface p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm text-fg">{STEM_LABEL[id]}</h4>
        <div className="flex gap-2">
          <Button onClick={() => void playStem(id)}>Oír</Button>
          <Button tone="ghost" onClick={() => void downloadStemWav(id)}>
            WAV
          </Button>
        </div>
      </div>
      <Wave peaks={peaks} tone={tone} />
    </article>
  );
}

function Wave({ peaks, tone }: { peaks: number[]; tone: "ginger" | "phosphor" | "ivory" | "clay" }) {
  const max = Math.max(0.001, ...peaks);
  return (
    <div className="flex h-16 items-center gap-px" aria-hidden="true">
      {peaks.map((peak, index) => (
        <span
          key={index}
          className={cn(
            "flex-1 rounded-sm",
            tone === "ginger" && "bg-ginger",
            tone === "phosphor" && "bg-phosphor",
            tone === "ivory" && "bg-fg",
            tone === "clay" && "bg-muted",
          )}
          style={{ height: `${Math.max(8, (peak / max) * 100)}%`, opacity: 0.35 + (peak / max) * 0.65 }}
        />
      ))}
    </div>
  );
}
