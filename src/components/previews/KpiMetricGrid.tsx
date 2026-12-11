interface KpiMetricItem {
  label: string;
  value: string;
  delta: string;
}

interface KpiMetricGridProps {
  items: KpiMetricItem[];
  cardBgClass?: string;
  labelClass?: string;
}

export function KpiMetricGrid({
  items,
  cardBgClass = 'bg-[#fffaeb]',
  labelClass = 'text-[#595554]',
}: KpiMetricGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((kpi) => (
        <div
          key={kpi.label}
          className={`rounded-2xl border border-[#462c17]/20 p-3 ${cardBgClass}`}
        >
          <p className={`text-[11px] font-bold uppercase tracking-wide ${labelClass}`}>
            {kpi.label}
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-[#462c17]">{kpi.value}</p>
          <span className="mt-1 inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#00835a]">
            {kpi.delta}
          </span>
        </div>
      ))}
    </div>
  );
}
