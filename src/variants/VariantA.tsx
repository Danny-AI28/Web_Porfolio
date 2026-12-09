import { useState } from 'react';
import {
  Award,
  Briefcase,
  Crown,
  Database,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Mail,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  AUTHOR_PROFILE,
  DASHBOARD_SURFACES,
  KING_GAMES,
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
 * Variant A: Arcade Portal (Top-Nav Showcase)
 * Classic King.com playful top navigation, full-width candy-gradient hero banner,
 * horizontal 4-tier Medallion strip, centered 4-tab Dashboard Hub, and Author CV below.
 */
export function VariantA({ locale, onToggleLocale }: VariantProps) {
  const [activeSurfaceId, setActiveSurfaceId] = useState<DashboardSurface['id']>('marketing');
  const activeSurface = getSurfaceById(activeSurfaceId);

  return (
    <div className="min-h-screen bg-[#f7f4ef] pb-24 text-[#595554]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-30 border-b-2 border-[#462c17] bg-[#fffcf9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#462c17] bg-[#ff6a00] text-white shadow-[0_3px_0_0_#462c17]">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold text-[#462c17]">
                King Studio Data Platform
              </span>
              <p className="text-[11px] font-semibold text-[#595554]">
                {AUTHOR_PROFILE.fullName} · {AUTHOR_PROFILE.handle}
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-5 text-sm font-bold text-[#462c17] md:flex">
            <a href="#architecture" className="hover:text-[#ff6a00]">
              {locale === 'vi' ? 'Kiến trúc' : 'Architecture'}
            </a>
            <a href="#dashboards" className="hover:text-[#ff6a00]">
              {locale === 'vi' ? 'Dashboards & API' : 'Dashboards & API'}
            </a>
            <a href="#author" className="hover:text-[#ff6a00]">
              {locale === 'vi' ? 'Hồ sơ CV' : 'Author CV'}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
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
              className="king-btn flex items-center gap-1.5 rounded-full bg-[#00b67d] px-4 py-1.5 text-xs font-extrabold text-white"
            >
              <GitBranch className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Playful King Hero Banner */}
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
                {locale === 'vi'
                  ? 'Multi-Cloud Game Analytics & UA Pipeline'
                  : 'Multi-Cloud Game Analytics & UA Pipeline'}
              </h1>
              <p className="max-w-xl text-sm font-medium text-white/95 sm:text-base">
                {locale === 'vi'
                  ? 'Nền tảng dữ liệu hợp nhất dữ liệu quảng cáo (Meta, TikTok, Google Ads) và hành vi GA4 (BigQuery) qua AWS S3 & Redshift Medallion 3 tầng, điều phối bởi Airflow 3 Asset-Driven, nhúng trực tiếp Apache Superset, Grafana & FastAPI.'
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

            {/* Author Mini Showcase Card */}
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
                <span className="rounded-full bg-[#fffaeb] px-2.5 py-1 border border-[#462c17]/20">
                  M.Sc. Data Science (VNUHCM)
                </span>
                <span className="rounded-full bg-[#fffaeb] px-2.5 py-1 border border-[#462c17]/20">
                  UEH Actuarial Science
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Games Ecosystem Pill Ribbon */}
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

      {/* Medallion Architecture Section */}
      <section id="architecture" className="mx-auto mt-10 max-w-6xl space-y-5 px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#462c17] sm:text-3xl">
              {locale === 'vi'
                ? 'Kiến trúc Multi-Cloud Medallion'
                : 'Multi-Cloud Medallion Architecture'}
            </h2>
            <p className="text-sm text-[#595554]">
              {locale === 'vi'
                ? 'Tách lớp Compute trên Azure VM, Data Lake trên AWS S3 và Data Warehouse trên AWS Redshift.'
                : 'Compute decoupled on Azure VMs, Data Lake on AWS S3, and Medallion DW on AWS Redshift.'}
            </p>
          </div>
          <span className="rounded-full border-2 border-[#462c17] bg-[#f5d346] px-3 py-1 text-xs font-extrabold text-[#462c17]">
            Airflow 3 Asset-Triggered
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {MEDALLION_STAGES.map((stage, idx) => (
            <div key={stage.id} className="king-card flex flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full border-2 border-[#462c17] px-3 py-0.5 text-xs font-extrabold text-[#462c17]"
                    style={{ backgroundColor: stage.color }}
                  >
                    0{idx + 1} · {stage.tier}
                  </span>
                  <Database className="h-4 w-4 text-[#462c17]" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#462c17]">
                  {stage.title[locale]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#595554]">
                  {stage.detail[locale]}
                </p>
              </div>
              <ul className="mt-4 space-y-1.5 border-t border-[#462c17]/15 pt-3 text-xs font-semibold text-[#462c17]">
                {stage.items.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff6a00]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Real Architecture Diagram */}
        <div className="king-card overflow-hidden p-4">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#462c17]">
            <span>
              {locale === 'vi'
                ? 'Sơ đồ hệ thống thực tế từ repo (images/king-studio-architecture.png)'
                : 'Repository Architecture Diagram (images/king-studio-architecture.png)'}
            </span>
            <span className="font-mono text-[#595554]">Azure VM1/VM2 · AWS S3/Redshift · GCP BigQuery</span>
          </div>
          <img
            src="/images/king-studio-architecture.png"
            alt="King Studio Multi-Cloud Data Platform Architecture"
            className="w-full rounded-2xl border border-[#462c17]/20 object-contain"
          />
        </div>
      </section>

      {/* Dashboard Hub (Smart Embeds) */}
      <section id="dashboards" className="mx-auto mt-12 max-w-6xl space-y-4 px-4 sm:px-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#462c17] sm:text-3xl">
            {locale === 'vi'
              ? 'Trung tâm Dashboard & Serving API (Smart Embed)'
              : 'Embedded BI & Telemetry Hub (Smart Embed)'}
          </h2>
          <p className="text-sm text-[#595554]">
            {locale === 'vi'
              ? 'Chuyển tab để xem Apache Superset Marketing, Superset Behavior, Grafana và FastAPI Gold Marts.'
              : 'Switch tabs across Apache Superset Marketing, Superset Behavior, Grafana, and FastAPI Gold Marts.'}
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap gap-2.5">
          {DASHBOARD_SURFACES.map((surface) => {
            const active = surface.id === activeSurfaceId;
            return (
              <button
                key={surface.id}
                type="button"
                onClick={() => setActiveSurfaceId(surface.id)}
                className={`king-btn flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold sm:text-sm ${
                  active
                    ? 'bg-[#6d1233] text-white'
                    : 'bg-[#fffcf9] text-[#462c17] hover:bg-[#fffaeb]'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#462c17]"
                  style={{ backgroundColor: surface.accentColor }}
                />
                {surface.title[locale]}
              </button>
            );
          })}
        </div>

        <SmartEmbedStage surface={activeSurface} locale={locale} />
      </section>

      {/* Author Profile & Full CV Section */}
      <section id="author" className="mx-auto mt-12 max-w-6xl space-y-6 px-4 sm:px-6">
        <div className="king-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#462c17]/15 pb-5">
            <div className="flex items-center gap-4">
              <img
                src={AUTHOR_PROFILE.avatarUrl}
                alt={AUTHOR_PROFILE.fullName}
                className="h-20 w-20 rounded-3xl border-2 border-[#462c17] object-cover shadow-[0_4px_0_0_#462c17]"
              />
              <div>
                <h2 className="font-display text-2xl font-bold text-[#462c17]">
                  {AUTHOR_PROFILE.fullName}
                </h2>
                <p className="text-sm font-bold text-[#fa4092]">{AUTHOR_PROFILE.role[locale]}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs font-semibold text-[#595554]">
                  <a
                    href={`mailto:${AUTHOR_PROFILE.email}`}
                    className="flex items-center gap-1 hover:text-[#ff6a00]"
                  >
                    <Mail className="h-3.5 w-3.5" /> {AUTHOR_PROFILE.email}
                  </a>
                  <span className="flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> {AUTHOR_PROFILE.phone}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={AUTHOR_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="king-btn flex items-center gap-2 rounded-full bg-[#ff6a00] px-5 py-2 text-xs font-extrabold text-white"
            >
              github.com/{AUTHOR_PROFILE.handle}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Experience */}
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
                <Briefcase className="h-5 w-5 text-[#ff6a00]" />
                {locale === 'vi' ? 'Kinh nghiệm làm việc' : 'Experience'}
              </h3>
              {AUTHOR_PROFILE.experience.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-2xl border-2 border-[#462c17]/20 bg-[#f7f4ef] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h4 className="font-bold text-[#462c17]">{exp.company}</h4>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#6d1233]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#00835a]">{exp.role}</p>
                  <ul className="mt-2 space-y-1 text-xs text-[#595554]">
                    {exp.highlights[locale].map((bullet) => (
                      <li key={bullet}>• {bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education, Achievements & Skills */}
            <div className="space-y-5">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
                  <GraduationCap className="h-5 w-5 text-[#fa4092]" />
                  {locale === 'vi' ? 'Học vấn & Chứng chỉ' : 'Education & Certifications'}
                </h3>
                {AUTHOR_PROFILE.education.map((edu) => (
                  <div
                    key={edu.school}
                    className="rounded-2xl border-2 border-[#462c17]/20 bg-[#fffaeb] p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap justify-between gap-1 font-bold text-[#462c17]">
                      <span>{edu.school}</span>
                      <span className="font-mono text-[#6d1233]">{edu.period}</span>
                    </div>
                    <p className="mt-0.5 font-semibold text-[#595554]">{edu.detail}</p>
                    <p className="mt-1 text-[#595554]">{edu.note[locale]}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
                  <Award className="h-5 w-5 text-[#00b67d]" />
                  {locale === 'vi' ? 'Giải thưởng & Kỹ năng' : 'Achievements & Technical Skills'}
                </h3>
                <div className="space-y-2">
                  {AUTHOR_PROFILE.achievements.map((ach) => (
                    <div
                      key={ach.title}
                      className="rounded-xl border border-[#462c17]/20 bg-[#f9e7f7]/70 px-3.5 py-2 text-xs"
                    >
                      <p className="font-bold text-[#6d1233]">{ach.title}</p>
                      <p className="text-[#595554]">{ach.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-2 pt-2 sm:grid-cols-2">
                  {Object.entries(AUTHOR_PROFILE.skills).map(([group, items]) => (
                    <div
                      key={group}
                      className="rounded-xl border border-[#462c17]/20 bg-white p-3 text-xs"
                    >
                      <p className="font-bold text-[#462c17]">{group}</p>
                      <p className="mt-1 text-[#595554]">{items.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
