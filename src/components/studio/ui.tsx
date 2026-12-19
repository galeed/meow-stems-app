import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { Tone } from "@/lib/midi/types";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "ghost" | "quiet" | "live";
};

export function Button({ tone = "quiet", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        tone === "primary" && "bg-ginger text-ink",
        tone === "live" && "bg-phosphor text-phosphor-ink",
        tone === "ghost" && "border border-line bg-surface text-fg",
        tone === "quiet" && "bg-raised text-fg",
        className,
      )}
      {...props}
    />
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 16.5 12.2 7.2 15.2 15.2 18 9.4 20.8 15.2 23.8 7.2 28 16.5c2.2 1.2 3.4 3.4 3.4 6.1 0 4.2-3.2 7.4-7.6 7.4h-9.6C8.4 30 5.2 26.8 5.2 22.6c0-2.7 1.1-4.9 2.8-6.1Z"
      />
      <rect x="11" y="20" width="3" height="7" rx="1" className="fill-phosphor" />
      <rect x="16.5" y="17.5" width="3" height="9.5" rx="1" className="fill-ginger" />
      <rect x="22" y="19" width="3" height="8" rx="1" className="fill-bg" />
    </svg>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs text-muted">
      <span>{label}</span>
      {children}
    </label>
  );
}

export const fieldClass =
  "h-11 w-full rounded-md border border-line bg-bg px-2 text-sm text-fg outline-none";

export function formatBeat(beat: number): string {
  const safe = Math.max(0, beat);
  const bar = Math.floor(safe / 4) + 1;
  const inside = safe % 4;
  const quarter = Math.floor(inside) + 1;
  const sixteenth = Math.floor((inside - Math.floor(inside)) * 4) + 1;
  return `${bar}.${quarter}.${sixteenth}`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function toneColor(tone: Tone): string {
  const token =
    tone === "phosphor" ? "--color-phosphor" : tone === "ivory" ? "--color-fg" : tone === "clay" ? "--color-muted" : "--color-ginger";
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

export function tokenColor(token: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}
