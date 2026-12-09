import { ExternalLink, Sparkles } from 'lucide-react';
import {
  AUTHOR_PROFILE,
  KING_GAMES,
  PORTFOLIO_LINKS,
  type Locale,
} from '../data/portfolioData';

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#462c17] bg-gradient-to-br from-[#ff6a00] via-[#fa4092] to-[#6d1233] p-6 text-white shadow-[0_7px_0_0_#462c17] sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.85fr]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#462c17] bg-[#f5d346] px-3.5 py-1 text-xs font-extrabold text-[#462c17]">
                <Sparkles className="h-3.5 w-3.5" />
                {locale === 'vi'
                  ? '10 Tựa Game · 14 Quốc Gia · SLA 08:30 AM'
                  : '10 Mobile Games · 14 Countries · 08:30 AM SLA'}
              </div>
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
                Multi-Cloud Game Analytics & UA Pipeline
              </h1>
              <p className="max-w-xl text-sm font-medium text-white/95 sm:text-base">
                {locale === 'vi'
                  ? 'Nền tảng dữ liệu hợp nhất quảng cáo (Meta, TikTok, Google Ads) và hành vi GA4 (BigQuery) qua AWS S3 & Redshift Medallion 3 tầng, điều phối bởi Airflow 3 Asset-Driven, phục vụ Apache Superset, Grafana & FastAPI.'
                  : 'End-to-end data platform unifying Meta/TikTok/Google Ads and BigQuery GA4 events through a 3-tier AWS S3 & Redshift Medallion warehouse, orchestrated by Airflow 3 Asset Scheduling, serving Apache Superset, Grafana & FastAPI.'}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#dashboards"
                  className="king-btn rounded-full bg-[#00b67d] px-5 py-2.5 text-sm font-extrabold text-white"
                >
                  {locale === 'vi' ? 'Mở Dashboard Hub' : 'Open Dashboard Hub'}
                </a>
                <a
                  href={PORTFOLIO_LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="king-btn flex items-center gap-1.5 rounded-full bg-[#fffcf9] px-5 py-2.5 text-sm font-extrabold text-[#462c17]"
                >
                  <span>KING-STUDIO-PROJECT</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border-2 border-[#462c17] bg-[#fffcf9] p-5 text-[#462c17] shadow-[0_5px_0_0_#462c17]">
              <div className="flex items-center gap-3.5">
                <img
                  src={AUTHOR_PROFILE.avatarUrl}
                  alt={AUTHOR_PROFILE.fullName}
                  className="h-16 w-16 rounded-2xl border-2 border-[#462c17] object-cover"
                />
                <div>
                  <span className="rounded-full bg-[#f9e7f7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6d1233]">
                    {AUTHOR_PROFILE.role[locale]}
                  </span>
                  <h2 className="mt-1 font-display text-lg font-bold">
                    {AUTHOR_PROFILE.fullName}
                  </h2>
                  <p className="font-mono text-xs text-[#595554]">@{AUTHOR_PROFILE.handle}</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#595554]">
                {AUTHOR_PROFILE.summary[locale]}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
                <span className="rounded-full border border-[#462c17]/20 bg-[#fffaeb] px-2.5 py-1">
                  M.Sc. Data Science (VNUHCM)
                </span>
                <span className="rounded-full border border-[#462c17]/20 bg-[#fffaeb] px-2.5 py-1">
                  UEH Actuarial Science
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-[#462c17] bg-[#fffaeb] px-4 py-3">
          <span className="font-display text-xs font-bold uppercase tracking-wider text-[#6d1233]">
            King Ecosystem (10 Games):
          </span>
          {KING_GAMES.map((game) => (
            <span
              key={game}
              className="rounded-full border border-[#462c17]/25 bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#462c17]"
            >
              {game}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
