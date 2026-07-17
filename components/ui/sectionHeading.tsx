interface SectionHeadingProps {
  label: string;
}

export function SectionHeading({ label }: SectionHeadingProps) {
  return (
    <div className="flex items-start gap-3 md:w-40 md:shrink-0">
      <span className="mt-2 h-px w-8 bg-accent" aria-hidden />
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {label}
      </h2>
    </div>
  );
}
