import { BEHAVIOR_PREVIEW_METRICS, type Locale } from '../../data/portfolioData';
import { KpiMetricGrid } from './KpiMetricGrid';

export function BehaviorPreview({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-4">
      <KpiMetricGrid
        items={BEHAVIOR_PREVIEW_METRICS.kpis}
        cardBgClass="bg-[#fff4ee]"
        labelClass="text-[#5e5863]"
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#231f20]/20 bg-white p-4">
          <h4 className="font-display text-sm font-bold text-[#231f20]">
            {locale === 'vi'
              ? 'Phễu hành trình người chơi (4-Step Funnel)'
              : 'Player Journey Funnel (4 Steps)'}
          </h4>
          <div className="mt-3 space-y-2.5">
            {BEHAVIOR_PREVIEW_METRICS.funnel.map((step) => (
              <div key={step.step} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#231f20]">
                  <span>{step.step}</span>
                  <span>
                    {step.count.toLocaleString()} ({step.pct}%)
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#e7e1da]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${step.pct}%`, backgroundColor: step.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#231f20]/20 bg-white p-4">
          <h4 className="font-display text-sm font-bold text-[#231f20]">
            {locale === 'vi'
              ? 'Doanh thu IAP & Ads theo Quốc gia (gold.user_daily)'
              : 'IAP & Ad Monetization by Country (gold.user_daily)'}
          </h4>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b-2 border-[#231f20]/20 text-[#5e5863]">
                  <th className="py-1.5">Country</th>
                  <th className="py-1.5">DAU</th>
                  <th className="py-1.5">IAP</th>
                  <th className="py-1.5">Ads</th>
                  <th className="py-1.5">ARPDAU</th>
                </tr>
              </thead>
              <tbody>
                {BEHAVIOR_PREVIEW_METRICS.monetization.map((row) => (
                  <tr key={row.country} className="border-b border-[#231f20]/10 font-medium">
                    <td className="py-2 font-bold text-[#231f20]">{row.country}</td>
                    <td className="py-2 font-mono">{row.dau}</td>
                    <td className="py-2 font-mono text-[#00835a]">{row.iapUsd}</td>
                    <td className="py-2 font-mono text-[#c2410c]">{row.adUsd}</td>
                    <td className="py-2 font-mono font-bold text-[#231f20]">{row.arpdau}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
