export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-foreground/[0.06] text-foreground/50 border border-foreground/[0.06]">
      {children}
    </span>
  );
}
