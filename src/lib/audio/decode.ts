import { bufferFromChannels, decodeWavPcm } from "@/lib/audio/wav";

function isFlac(bytes: Uint8Array): boolean {
  return bytes.length > 4 && bytes[0] === 0x66 && bytes[1] === 0x4c && bytes[2] === 0x61 && bytes[3] === 0x43;
}

async function decodeFlacBytes(bytes: Uint8Array): Promise<{ channels: Float32Array[]; sampleRate: number }> {
  const { FLACDecoder } = await import("@wasm-audio-decoders/flac");
  const decoder = new FLACDecoder();
  await decoder.ready;
  try {
    const decoded = await decoder.decodeFile(bytes);
    const count = decoded.samplesDecoded;
    if (!count || decoded.channelData.length === 0 || !decoded.sampleRate) {
      throw new Error("FLAC sin audio");
    }
    const channels = decoded.channelData.map((channel) => {
      const copy = new Float32Array(count);
      copy.set(channel.subarray(0, count));
      return copy;
    });
    return { channels, sampleRate: decoded.sampleRate };
  } finally {
    try {
      decoder.free();
    } catch {
      /* already released */
    }
  }
}

/** WAV is parsed here (16/24/32-bit). FLAC uses a WASM decoder. MP3 falls back to the browser. */
export async function decodeImportedAudio(ctx: AudioContext, name: string, raw: ArrayBuffer): Promise<AudioBuffer> {
  const bytes = new Uint8Array(raw);
  const lower = name.toLowerCase();
  const wav = decodeWavPcm(bytes);
  if (wav) return bufferFromChannels(ctx, wav.channels, wav.sampleRate);

  if (lower.endsWith(".flac") || isFlac(bytes)) {
    try {
      const flac = await decodeFlacBytes(bytes);
      return bufferFromChannels(ctx, flac.channels, flac.sampleRate);
    } catch {
      /* Safari a veces abre FLAC por sí mismo */
    }
  }

  try {
    return await ctx.decodeAudioData(raw.slice(0));
  } catch {
    throw new Error(
      lower.endsWith(".flac")
        ? "No pude abrir ese FLAC. Prueba a exportarlo como WAV."
        : "No pude leer ese archivo. Usa WAV, MP3 o FLAC.",
    );
  }
}
