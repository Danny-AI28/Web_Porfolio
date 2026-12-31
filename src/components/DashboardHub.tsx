import { useState } from 'react';
import { DASHBOARD_SURFACES, type DashboardSurface, type Locale } from '../data/portfolioData';
import { getSurfaceById, SmartEmbedStage } from './SmartEmbedStage';

interface DashboardHubProps {
  locale: Locale;
  activeSurfaceId?: DashboardSurface['id'];
  onSelectSurface?: (id: DashboardSurface['id']) => void;
}

export function DashboardHub({
  locale,
  activeSurfaceId: controlledId,
  onSelectSurface,
}: DashboardHubProps) {
  const [internalId, setInternalId] = useState<DashboardSurface['id']>('marketing');
  const activeSurfaceId = controlledId ?? internalId;
  const setActiveSurfaceId = onSelectSurface ?? setInternalId;
  const activeSurface = getSurfaceById(activeSurfaceId);

  return (
    <section className="mx-auto max-w-6xl space-y-5 px-4 pt-6 sm:px-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#231f20] sm:text-3xl">
          {locale === 'vi'
            ? 'Dashboard + Airflow + API + Grafana'
            : 'Dashboards + Airflow + API + Grafana'}
        </h1>
        <p className="mt-1 text-sm text-[#5e5863]">
          {locale === 'vi'
            ? 'Chọn công cụ bên trái để chuyển giữa bản Xem trước (Offline), Chạy trực tiếp (Iframe) và Ảnh minh chứng.'
            : 'Choose a tool on the left to switch between Interactive Preview, Live Iframe, and Evidence Snapshot.'}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr] lg:items-start">
        <aside
          aria-label={locale === 'vi' ? 'Danh sách công cụ' : 'Platform tools'}
          className="king-card flex gap-2 overflow-x-auto p-2 lg:flex-col"
        >
          {DASHBOARD_SURFACES.map((surface) => {
            const active = surface.id === activeSurfaceId;
            return (
              <button
                key={surface.id}
                type="button"
                onClick={() => setActiveSurfaceId(surface.id)}
                aria-current={active ? 'true' : undefined}
                className={`flex min-w-[200px] shrink-0 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition lg:min-w-0 lg:w-full ${
                  active
                    ? 'bg-[#fff7ed] text-[#231f20] ring-1 ring-[#c2410c]/45'
                    : 'text-[#5e5863] hover:bg-[#faf8f5] hover:text-[#231f20]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: surface.accentColor }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">{surface.title[locale]}</div>
                    <div className="truncate font-mono text-[10px] text-[#5e5863]">
                      {surface.badge}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        <div className="min-w-0">
          <SmartEmbedStage surface={activeSurface} locale={locale} />
        </div>
      </div>
    </section>
  );
}
