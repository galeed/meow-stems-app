const bank = new Map<string, AudioBuffer>();

export function putBuffer(id: string, buffer: AudioBuffer): void {
  bank.set(id, buffer);
}

export function getBuffer(id: string | null | undefined): AudioBuffer | undefined {
  if (!id) return undefined;
  return bank.get(id);
}

export function dropBuffer(id: string | null | undefined): void {
  if (id) bank.delete(id);
}
