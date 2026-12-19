import type { Project } from "@/lib/midi/types";

const SESSION = "meow-stems-session-v1";
const LIBRARY = "meow-stems-library-v1";

export type LibraryItem = { name: string; savedAt: number; project: Project };

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== "object") return false;
  const project = value as Project;
  return typeof project.name === "string" && typeof project.bpm === "number" && Array.isArray(project.tracks);
}

export function saveSession(project: Project): void {
  try {
    localStorage.setItem(SESSION, JSON.stringify(project));
  } catch {
    /* private mode or full storage */
  }
}

export function readSession(): Project | null {
  try {
    const raw = localStorage.getItem(SESSION);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isProject(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function readLibrary(): LibraryItem[] {
  try {
    const raw = localStorage.getItem(LIBRARY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is LibraryItem => {
      if (!item || typeof item !== "object") return false;
      const row = item as LibraryItem;
      return typeof row.name === "string" && isProject(row.project);
    });
  } catch {
    return [];
  }
}

export function writeLibrary(items: LibraryItem[]): void {
  localStorage.setItem(LIBRARY, JSON.stringify(items.slice(0, 10)));
}
