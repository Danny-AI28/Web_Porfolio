import { Activity } from 'lucide-react';
import { GRAFANA_PREVIEW_METRICS, type Locale } from '../../data/portfolioData';

export function GrafanaPreview({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-[#462c17]/20 bg-white p-4">
        <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#462c17]">
          <Activity className="h-4 w-4 text-[#00b67d]" />
          Azure VM FinOps Nodes
        </h4>
        {GRAFANA_PREVIEW_METRICS.nodes.map((node) => (
          <div
            key={node.name}
            className="rounded-xl border border-[#462c17]/20 bg-[#f7f4ef] p-3 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#462c17]">{node.name}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                  node.status === 'ONLINE'
                    ? 'bg-[#00b67d] text-white'
                    : 'border border-[#d97706]/35 bg-[#fffbeb] text-[#92400e]'
                }`}
              >
                {node.status}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-[#595554]">
              Schedule: {node.schedule} · CPU: {node.cpu} · RAM: {node.ram}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#462c17]/20 bg-white p-4">
        <h4 className="font-display text-sm font-bold text-[#462c17]">
          {locale === 'vi' ? 'Trạng thái Docker Services & SLA' : 'Docker Services & SLA Status'}
        </h4>
        <div className="mt-3 space-y-2">
          {GRAFANA_PREVIEW_METRICS.containers.map((c) => (
            <div
              key={c.name}
              className="flex items-center justify-between rounded-xl border border-[#462c17]/15 bg-[#fffaeb] px-3 py-2 text-xs"
            >
              <span className="font-mono font-semibold text-[#462c17]">{c.name}</span>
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
