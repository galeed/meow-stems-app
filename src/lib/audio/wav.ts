function floatTo24(sample: number): number {
  const s = Math.max(-1, Math.min(1, sample));
  return s < 0 ? Math.round(s * 8388608) : Math.round(s * 8388607);
}

/** Interleaved PCM WAV, 24-bit little-endian. */
export function encodeWav24(channels: Float32Array[], sampleRate: number): Uint8Array {
  const count = Math.max(1, channels.length);
  const frames = channels[0]?.length ?? 0;
  const blockAlign = count * 3;
  const dataSize = frames * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset: number, text: string) => {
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
  for (let i = 0; i < frames; i++) {
    for (let c = 0; c < count; c++) {
      const v = floatTo24(channels[c]?.[i] ?? 0);
      view.setUint8(offset, v & 0xff);
      view.setUint8(offset + 1, (v >> 8) & 0xff);
      view.setUint8(offset + 2, (v >> 16) & 0xff);
      offset += 3;
    }
  }
  return new Uint8Array(buffer);
}

function fourCC(bytes: Uint8Array, offset: number): string {
  return String.fromCharCode(bytes[offset] ?? 0, bytes[offset + 1] ?? 0, bytes[offset + 2] ?? 0, bytes[offset + 3] ?? 0);
}

function readSample(view: DataView, offset: number, bits: number, format: number): number {
  if (format === 3 && bits === 32) return view.getFloat32(offset, true);
  if (bits === 8) return ((view.getUint8(offset) - 128) / 128);
  if (bits === 16) return view.getInt16(offset, true) / 32768;
  if (bits === 24) {
    const v = view.getUint8(offset) | (view.getUint8(offset + 1) << 8) | (view.getUint8(offset + 2) << 16);
    const signed = v & 0x800000 ? v | ~0xffffff : v;
    return signed / 8388608;
  }
  if (bits === 32) return view.getInt32(offset, true) / 2147483648;
  return 0;
}

/** PCM and float WAV, including 24-bit and WAVEFORMATEXTENSIBLE. Null if it is not PCM/float. */
export function decodeWavPcm(bytes: Uint8Array): { channels: Float32Array[]; sampleRate: number } | null {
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
      if (format === 0xfffe && size >= 40) format = view.getUint16(start + 24, true);
    } else if (id === "data") {
      dataOffset = start;
      dataSize = size;
      break;
    }
    offset = start + size + (size & 1);
  }

  const width = bits >> 3;
  if (format !== 1 && format !== 3) return null;
  if (channels < 1 || channels > 8 || sampleRate < 1000 || sampleRate > 384000) return null;
  if (width < 1 || width > 4 || blockAlign < channels * width) return null;
  if (dataOffset < 0) return null;

  const frames = Math.floor(Math.min(dataSize, bytes.length - dataOffset) / blockAlign);
  if (frames < 1) return null;
  const out = Array.from({ length: channels }, () => new Float32Array(frames));
  for (let i = 0; i < frames; i++) {
    const base = dataOffset + i * blockAlign;
    for (let c = 0; c < channels; c++) {
      out[c]![i] = readSample(view, base + c * width, bits, format);
    }
  }
  return { channels: out, sampleRate };
}

export async function resampleChannels(
  channels: Float32Array[],
  sampleRate: number,
  targetRate = 48000,
): Promise<{ channels: Float32Array[]; sampleRate: number }> {
  if (sampleRate === targetRate || typeof OfflineAudioContext === "undefined") {
    return { channels, sampleRate };
  }
  const length = Math.max(1, Math.ceil(((channels[0]?.length ?? 1) / sampleRate) * targetRate));
  const offline = new OfflineAudioContext(Math.max(1, channels.length), length, targetRate);
  const buffer = offline.createBuffer(Math.max(1, channels.length), channels[0]?.length ?? 1, sampleRate);
  channels.forEach((ch, i) => buffer.copyToChannel(new Float32Array(ch), i));
  const src = offline.createBufferSource();
  src.buffer = buffer;
  src.connect(offline.destination);
  src.start(0);
  const rendered = await offline.startRendering();
  const out: Float32Array[] = [];
  for (let c = 0; c < rendered.numberOfChannels; c++) out.push(new Float32Array(rendered.getChannelData(c)));
  return { channels: out, sampleRate: targetRate };
}

export function audioBufferToChannels(buffer: AudioBuffer): Float32Array[] {
  const channels: Float32Array[] = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    channels.push(new Float32Array(buffer.getChannelData(c)));
  }
  return channels;
}

export function bufferFromChannels(
  ctx: BaseAudioContext,
  channels: Float32Array[],
  sampleRate: number,
): AudioBuffer {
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
