/** The live dot is the site's one signature detail: it only marks things that are actually live. */
export function LiveDot({ active = true }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${active ? 'bg-live' : 'bg-zinc-600'}`}
    />
  );
}

export function StatusBadge() {
  return (
    <p className="mb-6 inline-flex items-center gap-2 text-sm text-text-secondary">
      <LiveDot />
      Available for opportunities
    </p>
  );
}

export function TechBadge({ text }: { text: string }) {
  return (
    <span className="rounded-md border border-hairline bg-surface-raised px-2 py-1 font-mono text-xs text-text-secondary">
      {text}
    </span>
  );
}
