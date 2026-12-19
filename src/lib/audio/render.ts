import { triggerVoice } from "@/lib/audio/synth";
import { songBeats, type MidiTrack, type Project } from "@/lib/midi/types";

function heard(tracks: MidiTrack[]): MidiTrack[] {
  const solo = tracks.some((track) => track.solo);
  return tracks.filter((track) => track.notes.length > 0 && !track.mute && (!solo || track.solo));
}

/** Offline mix at 48 kHz. One track if `onlyId` is set, otherwise the audible mix. */
export async function renderProject(project: Project, onlyId?: string): Promise<AudioBuffer> {
  const tracks = heard(onlyId ? project.tracks.filter((track) => track.id === onlyId) : project.tracks);
  const beats = songBeats(project.bars);
  const seconds = beats * (60 / Math.max(40, project.bpm)) + 0.75;
  const rate = 48000;
  const offline = new OfflineAudioContext(2, Math.max(1, Math.ceil(seconds * rate)), rate);
  const master = offline.createGain();
  master.gain.value = 0.92;
  master.connect(offline.destination);
  const spb = 60 / Math.max(40, project.bpm);
  for (const track of tracks) {
    const gain = offline.createGain();
    gain.gain.value = track.volume;
    gain.connect(master);
    for (const note of track.notes) {
      if (note.start >= beats) continue;
      const duration = Math.min(note.duration, beats - note.start);
      if (duration <= 0.02) continue;
      triggerVoice(offline, gain, {
        program: track.program,
        channel: track.channel,
        midi: note.pitch,
        velocity: note.velocity,
        time: note.start * spb,
        duration: duration * spb,
      });
    }
  }
  return offline.startRendering();
}
