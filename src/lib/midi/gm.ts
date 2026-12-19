export const GM_PROGRAMS: readonly string[] = [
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
  "Gunshot",
];

export const GM_FAMILIES: readonly string[] = [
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
  "Efectos",
];

export type VoiceKind =
  | "piano"
  | "epiano"
  | "organ"
  | "guitar"
  | "bass"
  | "strings"
  | "brass"
  | "reed"
  | "lead"
  | "pad"
  | "mallet"
  | "fx"
  | "drums";

export const INSTRUMENT_PRESETS: readonly { label: string; program: number }[] = [
  { label: "Piano", program: 0 },
  { label: "Rhodes", program: 4 },
  { label: "Órgano", program: 16 },
  { label: "Guitarra", program: 25 },
  { label: "Bajo", program: 33 },
  { label: "Cuerdas", program: 48 },
  { label: "Coro", program: 52 },
  { label: "Trompeta", program: 56 },
  { label: "Saxo", program: 65 },
  { label: "Flauta", program: 73 },
  { label: "Lead", program: 81 },
  { label: "Pad", program: 89 },
];

export function programName(program: number): string {
  return GM_PROGRAMS[program & 127] ?? "Piano";
}

export function familyOf(program: number): string {
  return GM_FAMILIES[Math.floor((program & 127) / 8)] ?? "Piano";
}

export function voiceKind(program: number, channel: number): VoiceKind {
  if (channel === 9) return "drums";
  const p = program & 127;
  if (p >= 32 && p <= 39) return "bass";
  if ((p >= 24 && p <= 31) || p === 45 || (p >= 104 && p <= 111)) return "guitar";
  if (p >= 16 && p <= 23) return "organ";
  if (p >= 40 && p <= 51) return "strings";
  if (p >= 56 && p <= 63) return "brass";
  if ((p >= 64 && p <= 79) || p === 21 || p === 22) return "reed";
  if (p >= 80 && p <= 87) return "lead";
  if ((p >= 88 && p <= 103) || (p >= 52 && p <= 54)) return "pad";
  if (p === 4 || p === 5 || p === 7) return "epiano";
  if ((p >= 8 && p <= 15) || (p >= 112 && p <= 119)) return "mallet";
  if (p >= 120) return "fx";
  return "piano";
}

export function groupedPrograms(): { family: string; items: { program: number; name: string }[] }[] {
  return GM_FAMILIES.map((family, fi) => ({
    family,
    items: Array.from({ length: 8 }, (_, i) => {
      const program = fi * 8 + i;
      return { program, name: GM_PROGRAMS[program] ?? "Instrumento" };
    }),
  }));
}
