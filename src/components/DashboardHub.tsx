import { useState } from 'react';
import { DASHBOARD_SURFACES, type DashboardSurface, type Locale } from '../data/portfolioData';
import { getSurfaceById, SmartEmbedStage } from './SmartEmbedStage';

interface DashboardHubProps {
  locale: Locale;
}

export function DashboardHub({ locale }: DashboardHubProps) {
  const [activeSurfaceId, setActiveSurfaceId] = useState<DashboardSurface['id']>('marketing');
  const activeSurface = getSurfaceById(activeSurfaceId);

  return (
    <section className="mx-auto max-w-6xl space-y-4 px-4 pt-6 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#462c17] sm:text-3xl">
            {locale === 'vi'
              ? 'Dashboard + Airflow + API + Grafana'
              : 'Dashboards + Airflow + API + Grafana'}
          </h1>
          <p className="text-sm text-[#595554]">
            {locale === 'vi'
              ? 'Chọn công cụ bên dưới để chuyển giữa Interactive Preview, Live Iframe (Embedded SDK) và Minh chứng.'
              : 'Switch across Superset Marketing, Superset Behavior, Airflow 3, Grafana, and FastAPI Gold Marts.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {DASHBOARD_SURFACES.map((surface) => {
          const active = surface.id === activeSurfaceId;
          return (
            <button
              key={surface.id}
              type="button"
              onClick={() => setActiveSurfaceId(surface.id)}
              className={`king-btn flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold sm:text-sm ${
                active
                  ? 'bg-[#ff6a00] text-white'
                  : 'bg-[#fffcf9] text-[#462c17] hover:bg-[#fffaeb]'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#462c17]/40"
                style={{ backgroundColor: active ? '#fffcf9' : surface.accentColor }}
              />
              {surface.title[locale]}
            </button>
          );
        })}
      </div>

      <SmartEmbedStage surface={activeSurface} locale={locale} />
    </section>
  );
}
