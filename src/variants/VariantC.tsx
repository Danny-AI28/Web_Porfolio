import { useState } from 'react';
import { Crown, ExternalLink, GitBranch, Layers, User } from 'lucide-react';
import {
  AUTHOR_PROFILE,
  DASHBOARD_SURFACES,
  MEDALLION_STAGES,
  PORTFOLIO_LINKS,
  type DashboardSurface,
  type Locale,
} from '../data/portfolioData';
import { getSurfaceById, SmartEmbedStage } from '../components/SmartEmbedStage';

interface VariantProps {
  locale: Locale;
  onToggleLocale: () => void;
}

/**
 * Variant C: Split Story & Sticky Live Stage
 * Two-column editorial layout: scrollable narrative + Medallion blueprint + CV on the left,
 * sticky always-visible Smart Embed Dashboard & API Stage pinned on the right.
 */
export function VariantC({ locale, onToggleLocale }: VariantProps) {
  const [activeSurfaceId, setActiveSurfaceId] = useState<DashboardSurface['id']>('marketing');

  return (
    <div className="min-h-screen bg-[#f7f4ef] pb-24 text-[#595554]">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-5 lg:grid-cols-[0.9fr_1.15fr] lg:px-6">
        {/* Left Scrollable Narrative Column */}
        <div className="space-y-6">
          {/* Header Card */}
          <div className="king-card bg-gradient-to-br from-[#fffcf9] to-[#fffaeb] p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#462c17] bg-[#ff6a00] text-white">
                  <Crown className="h-5 w-5" />
                </div>
                <span className="font-display text-base font-bold text-[#462c17]">
                  King Studio Portfolio
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleLocale}
                className="king-btn rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#462c17]"
              >
                {locale === 'vi' ? 'VI / EN' : 'EN / VI'}
              </button>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <img
                src={AUTHOR_PROFILE.avatarUrl}
                alt={AUTHOR_PROFILE.fullName}
                className="h-16 w-16 rounded-2xl border-2 border-[#462c17] object-cover shadow-[0_3px_0_0_#462c17]"
              />
              <div>
                <h1 className="font-display text-2xl font-bold text-[#462c17]">
                  {AUTHOR_PROFILE.fullName}
                </h1>
                <p className="text-xs font-bold text-[#fa4092]">{AUTHOR_PROFILE.role[locale]}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#595554]">
                  {AUTHOR_PROFILE.email} · {AUTHOR_PROFILE.phone}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#595554]">
              {AUTHOR_PROFILE.summary[locale]}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PORTFOLIO_LINKS.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="king-btn flex items-center gap-1.5 rounded-full bg-[#00b67d] px-4 py-1.5 text-xs font-extrabold text-white"
              >
                <GitBranch className="h-3.5 w-3.5" />
                KING-STUDIO-PROJECT
              </a>
              <a
                href={PORTFOLIO_LINKS.kingReference}
                target="_blank"
                rel="noopener noreferrer"
                className="king-btn flex items-center gap-1.5 rounded-full bg-[#f5d346] px-4 py-1.5 text-xs font-extrabold text-[#462c17]"
              >
                King.com/game
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Pipeline Story */}
          <div className="king-card space-y-4 p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
              <Layers className="h-5 w-5 text-[#ff6a00]" />
              {locale === 'vi'
                ? 'Kiến trúc Multi-Cloud & Medallion'
                : 'Multi-Cloud & Medallion Story'}
            </h2>
            <img
              src="/images/king-studio-architecture.png"
              alt="King Studio Architecture"
              className="w-full rounded-2xl border border-[#462c17]/20"
            />
            <div className="space-y-2.5">
              {MEDALLION_STAGES.map((stage) => (
                <div
                  key={stage.id}
                  className="rounded-xl border border-[#462c17]/20 bg-[#f7f4ef] p-3 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-full border border-[#462c17] px-2 py-0.5 text-[10px] font-extrabold text-[#462c17]"
                      style={{ backgroundColor: stage.color }}
                    >
                      {stage.tier}
                    </span>
                    <span className="font-bold text-[#462c17]">{stage.title[locale]}</span>
                  </div>
                  <p className="mt-1 text-[#595554]">{stage.detail[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience & Education */}
          <div className="king-card space-y-4 p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
              <User className="h-5 w-5 text-[#fa4092]" />
              {locale === 'vi' ? 'Kinh nghiệm & Học vấn' : 'Experience & Education'}
            </h2>
            {AUTHOR_PROFILE.experience.map((exp) => (
              <div
                key={exp.company}
                className="rounded-xl border border-[#462c17]/20 bg-[#fffaeb] p-3 text-xs"
              >
                <div className="flex justify-between font-bold text-[#462c17]">
                  <span>
                    {exp.company} · {exp.role}
                  </span>
                  <span className="font-mono text-[#6d1233]">{exp.period}</span>
                </div>
                <ul className="mt-1.5 space-y-1 text-[#595554]">
                  {exp.highlights[locale].map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sticky Live Dashboard Stage */}
        <div className="lg:sticky lg:top-5 lg:self-start">
          <div className="mb-3 flex flex-wrap gap-2">
            {DASHBOARD_SURFACES.map((surface) => {
              const active = surface.id === activeSurfaceId;
              return (
                <button
                  key={surface.id}
                  type="button"
                  onClick={() => setActiveSurfaceId(surface.id)}
                  className={`king-btn rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                    active ? 'bg-[#ff6a00] text-white' : 'bg-[#fffcf9] text-[#462c17]'
                  }`}
                >
                  {surface.title[locale]}
                </button>
              );
            })}
          </div>
          <SmartEmbedStage
            surface={getSurfaceById(activeSurfaceId)}
            locale={locale}
            compact
          />
        </div>
      </div>
    </div>
  );
}
