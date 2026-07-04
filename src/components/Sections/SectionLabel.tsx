export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
      <span className="text-xs font-mono tracking-[0.15em] uppercase text-indigo-400">
        {children}
      </span>
    </div>
  );
}
