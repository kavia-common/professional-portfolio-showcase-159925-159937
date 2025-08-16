 // PUBLIC_INTERFACE
/**
 * Renders a pill-like tag for a skill item.
 * Accessible and keyboard-focusable via parent context.
 */
export function SkillTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent ring-1 ring-inset ring-accent/20">
      {label}
    </span>
  );
}
