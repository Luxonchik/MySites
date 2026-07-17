interface MarqueeProps {
  items: string[];
}

// Бегущая строка: трек с двумя копиями списка уезжает на -50% и зацикливается.
export function Marquee({ items }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line py-3" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-8">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-muted"
          >
            {item}
            <span className="text-accent">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
