import { AlertTriangle } from 'lucide-react';
import { MARKETING_PREVIEW_METRICS, type Locale } from '../../data/portfolioData';
import { KpiMetricGrid } from './KpiMetricGrid';

export function MarketingPreview({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-4">
      <KpiMetricGrid items={MARKETING_PREVIEW_METRICS.kpis} />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
          <h4 className="font-display text-sm font-bold text-[#462c17]">
            {locale === 'vi'
              ? 'Hiệu suất theo Kênh Ads (gold.ua_roas_daily)'
              : 'Channel Performance (gold.ua_roas_daily)'}
          </h4>
          <div className="mt-3 space-y-3">
            {MARKETING_PREVIEW_METRICS.byChannel.map((ch) => (
              <div key={ch.channel} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#462c17]">
                  <span>{ch.channel}</span>
                  <span>
                    ${ch.spend.toLocaleString()} · CPI ${ch.cpi.toFixed(2)} · ROAS {ch.roas}x
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full border border-[#462c17] bg-[#f0eadf]">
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

        <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
          <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#462c17]">
            <AlertTriangle className="h-4 w-4 text-[#ff6a00]" />
            {locale === 'vi'
              ? 'Giám sát biến động chi phí (gold.cost_monitoring)'
              : 'Spend Anomaly Monitor (gold.cost_monitoring)'}
          </h4>
          <div className="mt-3 space-y-2">
            {MARKETING_PREVIEW_METRICS.costAlerts.map((item) => (
              <div
                key={item.game}
                className="flex items-center justify-between rounded-xl border border-[#462c17]/20 bg-[#f7f4ef] px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-bold text-[#462c17]">{item.game}</p>
                  <p className="text-[11px] text-[#595554]">
                    {item.platform} · 7d Avg: {item.avg7d}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-bold text-[#462c17]">{item.spend}</p>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      item.status.startsWith('SPIKE')
                        ? 'bg-[#fa4092]/20 text-[#6d1233]'
                        : item.status.startsWith('DROP')
                          ? 'bg-[#edb23f]/25 text-[#683105]'
                          : 'bg-[#00b67d]/20 text-[#00835a]'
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
