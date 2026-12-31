import { Activity } from 'lucide-react';
import { GRAFANA_PREVIEW_METRICS, type Locale } from '../../data/portfolioData';

export function GrafanaPreview({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-[#231f20]/20 bg-white p-4">
        <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#231f20]">
          <Activity className="h-4 w-4 text-[#15803d]" />
          Azure VM FinOps Nodes
        </h4>
        {GRAFANA_PREVIEW_METRICS.nodes.map((node) => (
          <div
            key={node.name}
            className="rounded-xl border border-[#231f20]/20 bg-[#faf8f5] p-3 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#231f20]">{node.name}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                  node.status === 'ONLINE'
                    ? 'bg-[#15803d] text-white'
                    : 'border border-[#d97706]/35 bg-[#fffbeb] text-[#9a3412]'
                }`}
              >
                {node.status}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-[#5e5863]">
              Schedule: {node.schedule} · CPU: {node.cpu} · RAM: {node.ram}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#231f20]/20 bg-white p-4">
        <h4 className="font-display text-sm font-bold text-[#231f20]">
          {locale === 'vi' ? 'Trạng thái Docker Services & SLA' : 'Docker Services & SLA Status'}
        </h4>
        <div className="mt-3 space-y-2">
          {GRAFANA_PREVIEW_METRICS.containers.map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-between rounded-xl border border-[#231f20]/15 bg-[#fff4ee] px-3 py-2 text-xs"
            >
              <span className="font-mono font-semibold text-[#231f20]">{c.name}</span>
              <span className="font-bold text-[#00835a]">
                {c.state} · {c.uptime}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
