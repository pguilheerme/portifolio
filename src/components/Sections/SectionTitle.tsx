export function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground ${className}`}
    >
      {children}
    </h2>
  );
}
