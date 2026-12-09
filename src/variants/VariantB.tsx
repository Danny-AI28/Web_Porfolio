import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Crown,
  ExternalLink,
  GitBranch,
  Layers,
  Terminal,
  UserCheck,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  DASHBOARD_SURFACES,
  MEDALLION_STAGES,
  PORTFOLIO_LINKS,
  type Locale,
} from '../data/portfolioData';
import { getSurfaceById, SmartEmbedStage } from '../components/SmartEmbedStage';

interface VariantProps {
  locale: Locale;
  onToggleLocale: () => void;
}

type ConsoleView = 'overview' | 'marketing' | 'behavior' | 'grafana' | 'api' | 'cv';

/**
 * Variant B: Studio Command Console (Persistent Left Sidebar)
 * Workspace layout optimized for full-screen embedded BI inspection:
 * persistent deep-berry sidebar switching directly between Overview, Superset Marketing,
 * Superset Behavior, Grafana, FastAPI Gold Marts, and Author CV.
 */
export function VariantB({ locale, onToggleLocale }: VariantProps) {
  const [view, setView] = useState<ConsoleView>('marketing');

  const navItems: { id: ConsoleView; label: string; sub: string; icon: typeof Crown }[] = [
    {
      id: 'overview',
      label: locale === 'vi' ? 'Tổng quan & Kiến trúc' : 'Overview & Architecture',
      sub: 'Multi-Cloud Medallion',
      icon: Layers,
    },
    {
      id: 'marketing',
      label: 'Superset: Marketing UA',
      sub: '172.197.177.235:8088',
      icon: BarChart3,
    },
    {
      id: 'behavior',
      label: 'Superset: Player Behavior',
      sub: '172.197.177.235:8088',
      icon: BarChart3,
    },
    {
      id: 'grafana',
      label: 'Grafana: Infra Monitor',
      sub: '172.197.177.235:3000',
      icon: Activity,
    },
    {
      id: 'api',
      label: 'FastAPI & 5 Gold Marts',
      sub: '85.211.196.207:8000',
      icon: Terminal,
    },
    {
      id: 'cv',
      label: locale === 'vi' ? 'Hồ sơ CV: Hai Duong' : 'Author CV: Hai Duong',
      sub: AUTHOR_PROFILE.handle,
      icon: UserCheck,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f4ef] pb-20 lg:flex-row">
      {/* Persistent Left Rail */}
      <aside className="w-full shrink-0 border-b-2 border-[#462c17] bg-[#6d1233] p-4 text-white lg:w-72 lg:border-r-2 lg:border-b-0">
        <div className="flex items-center gap-3 border-b border-white/20 pb-4">
          <img
            src={AUTHOR_PROFILE.avatarUrl}
            alt={AUTHOR_PROFILE.fullName}
            className="h-12 w-12 rounded-2xl border-2 border-[#f5d346] object-cover"
          />
          <div>
            <div className="flex items-center gap-1.5">
              <Crown className="h-4 w-4 text-[#f5d346]" />
              <span className="font-display text-sm font-bold text-[#f5d346]">KING STUDIO</span>
            </div>
            <p className="text-xs font-bold">{AUTHOR_PROFILE.fullName}</p>
            <p className="font-mono text-[10px] text-white/75">Data Platform Console</p>
          </div>
        </div>

        <nav className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`flex items-start gap-2.5 rounded-2xl border-2 px-3 py-2.5 text-left transition ${
                  active
                    ? 'border-[#462c17] bg-[#ff6a00] text-white shadow-[0_3px_0_0_#462c17]'
                    : 'border-transparent bg-white/10 text-white/90 hover:bg-white/20'
                }`}
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold">{item.label}</p>
                  <p className="truncate font-mono text-[10px] opacity-80">{item.sub}</p>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 space-y-2 rounded-2xl border border-white/20 bg-black/20 p-3 text-xs">
          <p className="font-bold text-[#f5d346]">FinOps VM Schedule (VN)</p>
          <p className="font-mono text-[11px]">VM1 Airflow/API: 05:30–11:00</p>
          <p className="font-mono text-[11px]">VM2 Superset/Grafana: 07:00–23:00</p>
        </div>
      </aside>

      {/* Main Workspace Stage */}
      <main className="flex-1 p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#462c17] bg-[#fffcf9] px-4 py-3 shadow-[0_4px_0_0_#462c17]">
          <div>
            <h1 className="font-display text-lg font-bold text-[#462c17] sm:text-xl">
              KING-STUDIO-PROJECT — {navItems.find((n) => n.id === view)?.label}
            </h1>
            <p className="text-xs text-[#595554]">
              10 Mobile Games · 14 Countries · BigQuery + Meta/TikTok/Google Ads → AWS S3 & Redshift
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLocale}
              className="king-btn rounded-full bg-[#fffaeb] px-3 py-1.5 text-xs font-extrabold text-[#462c17]"
            >
              {locale === 'vi' ? 'VI / EN' : 'EN / VI'}
            </button>
            <a
              href={PORTFOLIO_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="king-btn flex items-center gap-1.5 rounded-full bg-[#00b67d] px-3.5 py-1.5 text-xs font-extrabold text-white"
            >
              <GitBranch className="h-3.5 w-3.5" />
              Repo
            </a>
          </div>
        </div>

        {view === 'overview' && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {MEDALLION_STAGES.map((s) => (
                <div key={s.id} className="king-card p-4">
                  <span
                    className="inline-block rounded-full border border-[#462c17] px-2.5 py-0.5 text-[11px] font-extrabold text-[#462c17]"
                    style={{ backgroundColor: s.color }}
                  >
                    {s.tier}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#462c17]">
                    {s.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-[#595554]">{s.detail[locale]}</p>
                </div>
              ))}
            </div>

            <div className="king-card p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#462c17]">
                  Multi-Cloud Architecture Blueprint
                </h2>
                <div className="flex gap-2">
                  {DASHBOARD_SURFACES.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setView(d.id)}
                      className="rounded-full border border-[#462c17] bg-[#fffaeb] px-2.5 py-1 text-[11px] font-bold text-[#462c17] hover:bg-[#ff6a00] hover:text-white"
                    >
                      {d.badge}
                    </button>
                  ))}
                </div>
              </div>
              <img
                src="/images/king-studio-architecture.png"
                alt="King Studio Architecture"
                className="w-full rounded-2xl border border-[#462c17]/20"
              />
            </div>
          </div>
        )}

        {(view === 'marketing' || view === 'behavior' || view === 'grafana' || view === 'api') && (
          <SmartEmbedStage surface={getSurfaceById(view)} locale={locale} />
        )}

        {view === 'cv' && (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="king-card space-y-4 p-5">
              <div className="flex items-center gap-3">
                <img
                  src={AUTHOR_PROFILE.avatarUrl}
                  alt={AUTHOR_PROFILE.fullName}
                  className="h-16 w-16 rounded-2xl border-2 border-[#462c17] object-cover"
                />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#462c17]">
                    {AUTHOR_PROFILE.fullName}
                  </h2>
                  <p className="text-xs font-bold text-[#fa4092]">{AUTHOR_PROFILE.role[locale]}</p>
                  <p className="font-mono text-xs text-[#595554]">
                    {AUTHOR_PROFILE.email} · {AUTHOR_PROFILE.phone}
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#595554]">
                {AUTHOR_PROFILE.summary[locale]}
              </p>
              <div className="space-y-3">
                {AUTHOR_PROFILE.experience.map((exp) => (
                  <div
                    key={exp.company}
                    className="rounded-2xl border border-[#462c17]/20 bg-[#f7f4ef] p-3.5 text-xs"
                  >
                    <div className="flex justify-between font-bold text-[#462c17]">
                      <span>{exp.company}</span>
                      <span className="font-mono text-[#6d1233]">{exp.period}</span>
                    </div>
                    <p className="font-bold text-[#00835a]">{exp.role}</p>
                    <ul className="mt-1.5 space-y-1 text-[#595554]">
                      {exp.highlights[locale].map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="king-card space-y-4 p-5">
              <h3 className="font-display text-lg font-bold text-[#462c17]">
                {locale === 'vi'
                  ? 'Học vấn, Dự án & Thành tích'
                  : 'Education, Projects & Achievements'}
              </h3>
              {AUTHOR_PROFILE.education.map((edu) => (
                <div
                  key={edu.school}
                  className="rounded-xl border border-[#462c17]/20 bg-[#fffaeb] p-3 text-xs"
                >
                  <p className="font-bold text-[#462c17]">
                    {edu.school} ({edu.period})
                  </p>
                  <p className="text-[#595554]">
                    {edu.detail} — {edu.note[locale]}
                  </p>
                </div>
              ))}
              {AUTHOR_PROFILE.otherProjects.map((proj) => (
                <div
                  key={proj.name}
                  className="rounded-xl border border-[#462c17]/20 bg-white p-3 text-xs"
                >
                  <p className="font-bold text-[#462c17]">{proj.name}</p>
                  <p className="font-mono text-[11px] text-[#ff6a00]">{proj.stack}</p>
                  <p className="mt-1 text-[#595554]">{proj.summary[locale]}</p>
                </div>
              ))}
              <a
                href={AUTHOR_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="king-btn inline-flex items-center gap-2 rounded-full bg-[#ff6a00] px-4 py-2 text-xs font-extrabold text-white"
              >
                github.com/{AUTHOR_PROFILE.handle}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
