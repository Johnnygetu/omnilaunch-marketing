const ITEMS = [
  'Logistics',
  'Healthcare',
  'Energy',
  'Financial Services',
  'Technology',
  'Manufacturing',
  'Insurance',
  'Exporters',
  'Real Estate',
  'Education',
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-mask overflow-hidden border-y border-navy-700/60 py-5">
      <div className="marquee-track gap-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-ink-500">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
