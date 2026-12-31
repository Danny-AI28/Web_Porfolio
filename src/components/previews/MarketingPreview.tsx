import { AlertTriangle } from 'lucide-react';
import { MARKETING_PREVIEW_METRICS, type Locale } from '../../data/portfolioData';
import { KpiMetricGrid } from './KpiMetricGrid';

export function MarketingPreview({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-4">
      <KpiMetricGrid items={MARKETING_PREVIEW_METRICS.kpis} />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#231f20]/20 bg-white p-4">
          <h4 className="font-display text-sm font-bold text-[#231f20]">
            {locale === 'vi'
              ? 'Hiệu suất theo Kênh Ads (gold.ua_roas_daily)'
              : 'Channel Performance (gold.ua_roas_daily)'}
          </h4>
          <div className="mt-3 space-y-3">
            {MARKETING_PREVIEW_METRICS.byChannel.map((ch) => (
              <div key={ch.channel} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#231f20]">
                  <span>{ch.channel}</span>
                  <span>
                    ${ch.spend.toLocaleString()} · CPI ${ch.cpi.toFixed(2)} · ROAS {ch.roas}x
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#e7e1da]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((ch.spend / 75000) * 100)}%`,
                      backgroundColor: ch.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#231f20]/20 bg-white p-4">
          <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#231f20]">
            <AlertTriangle className="h-4 w-4 text-[#c2410c]" />
            {locale === 'vi'
              ? 'Giám sát biến động chi phí (gold.cost_monitoring)'
              : 'Spend Anomaly Monitor (gold.cost_monitoring)'}
          </h4>
          <div className="mt-3 space-y-2">
            {MARKETING_PREVIEW_METRICS.costAlerts.map((item) => (
              <div
                key={item.game}
                className="flex items-center justify-between rounded-xl border border-[#231f20]/20 bg-[#faf8f5] px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-bold text-[#231f20]">{item.game}</p>
                  <p className="text-[11px] text-[#5e5863]">
                    {item.platform} · 7d Avg: {item.avg7d}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-[#231f20]">{item.spend}</p>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      item.status.startsWith('SPIKE')
                        ? 'bg-[#c2410c]/15 text-[#c2410c]'
                        : item.status.startsWith('DROP')
                          ? 'bg-[#fffbeb] text-[#9a3412]'
                          : 'bg-[#ecfdf5] text-[#065f46]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
