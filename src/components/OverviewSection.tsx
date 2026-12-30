import type { ReactNode } from 'react';
import { AlertCircle, ArrowRight, Database, ExternalLink, Gamepad2, Layers, Target } from 'lucide-react';
import {
  DASHBOARD_SURFACES,
  KING_GAMES,
  MEDALLION_STAGES,
  OVERVIEW_CONTENT,
  PORTFOLIO_LINKS,
  type DashboardSurface,
  type Locale,
  type PortfolioSection,
} from '../data/portfolioData';

interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (section: PortfolioSection) => void;
  onOpenSurface?: (surfaceId: DashboardSurface['id']) => void;
}

interface NumberedCardProps {
  title: string;
  icon: ReactNode;
  items: string[];
  badgeBg: string;
  itemBg: string;
}

function NumberedHighlightCard({ title, icon, items, badgeBg, itemBg }: NumberedCardProps) {
  return (
    <div className="king-card space-y-4 p-6">
      <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
        {icon}
        {title}
      </h2>
      <ol className="space-y-2.5 text-xs leading-relaxed text-[#595554] sm:text-sm">
        {items.map((text, idx) => (
          <li
            key={text}
            className={`flex items-start gap-3 rounded-xl p-3 ${itemBg}`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${badgeBg}`}
            >
              {idx + 1}
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function OverviewSection({ locale, onNavigate, onOpenSurface }: OverviewSectionProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6">
      <div className="king-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#c2410c]">
              <Gamepad2 className="h-3.5 w-3.5" />
              {locale === 'vi'
                ? '10 Tựa Game · 14 Quốc Gia · SLA 08:30 VN'
                : '10 Mobile Games · 14 Countries · 08:30 VN SLA'}
            </span>
            <h1 className="font-display text-2xl font-bold leading-snug tracking-tight text-[#462c17] sm:text-3xl">
              {locale === 'vi'
                ? 'Xây dựng Data Warehouse và Dashboard phục vụ vận hành Marketing và Phân tích cho hãng game King Studio'
                : 'Building Data Warehouse & Analytics Dashboards for King Studio Marketing & Game Operations'}
            </h1>
            <p className="text-sm leading-relaxed text-[#595554]">
              {OVERVIEW_CONTENT.context[locale]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('dashboards')}
              className="king-btn flex items-center gap-1.5 rounded-xl border-transparent bg-[#ff6a00] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#ea580c]"
            >
              {locale === 'vi' ? 'Xem các Dashboard & API' : 'Open Dashboards & API'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={PORTFOLIO_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="king-btn flex items-center gap-1.5 rounded-xl bg-[#f7f4ef] px-4 py-2.5 text-xs font-bold text-[#462c17] hover:bg-[#fffaeb]"
            >
              KING-STUDIO-PROJECT
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-6 border-t border-[#462c17]/10 pt-4">
          <p className="mb-2 text-xs font-bold text-[#462c17]">10 Games:</p>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
            {KING_GAMES.map((game) => (
              <span
                key={game}
                className="truncate rounded-lg bg-[#f7f4ef] px-2.5 py-1.5 text-[11px] font-medium text-[#595554]"
                title={game}
              >
                {game}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="outputs-heading" className="king-card space-y-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="outputs-heading" className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
              <Layers className="h-5 w-5 text-[#ff6a00]" />
              {locale === 'vi'
                ? 'Sản phẩm đầu ra (Data Warehouse & Dashboards)'
                : 'Project Deliverables (Data Warehouse & Dashboards)'}
            </h2>
            <p className="mt-0.5 text-xs text-[#595554]">
              {locale === 'vi'
                ? 'Luồng dữ liệu Medallion 3 tầng tự động và 5 giao diện vận hành thực tế — nhấn vào từng thẻ để mở.'
                : 'Automated 3-tier Medallion Data Warehouse and 5 operational surfaces — click any card to inspect.'}
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {DASHBOARD_SURFACES.map((surface) => (
            <button
              key={surface.id}
              type="button"
              onClick={() => (onOpenSurface ? onOpenSurface(surface.id) : onNavigate('dashboards'))}
              className="flex cursor-pointer flex-col justify-between rounded-xl border border-[#462c17]/12 bg-[#faf8f5] p-4 text-left transition hover:border-[#ff6a00]/50 hover:bg-[#fff7ed]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#462c17]">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: surface.accentColor }}
                    />
                    {surface.title[locale]}
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#595554] ring-1 ring-[#462c17]/10">
                    {surface.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#595554]">{surface.summary[locale]}</p>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#462c17]/10 pt-2.5">
                <span className="truncate font-mono text-[10px] font-medium text-[#595554]">
                  {surface.goldTables.slice(0, 2).join(' · ')}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#ff6a00]">
                  {locale === 'vi' ? 'Mở' : 'Open'}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="border-t border-[#462c17]/10 pt-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold text-[#462c17]">
            <Database className="h-4 w-4 text-[#00b67d]" />
            {locale === 'vi'
              ? 'Kiến trúc Data Warehouse 3 tầng (Medallion Lakehouse)'
              : '3-Tier Medallion Data Warehouse Output'}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MEDALLION_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-xl border border-[#462c17]/10 bg-white p-3.5"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wide text-[#00835a]">
                  {stage.tier}
                </span>
                <h3 className="mt-1 font-display text-sm font-bold text-[#462c17]">
                  {stage.title[locale]}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-[#595554]">
                  {stage.detail[locale]}
                </p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {stage.items.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-[#f7f4ef] px-1.5 py-0.5 font-mono text-[10px] text-[#462c17]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <NumberedHighlightCard
          title={locale === 'vi' ? 'Mục tiêu bài toán' : 'Core Goals'}
          icon={<Target className="h-5 w-5 text-[#00b67d]" />}
          items={OVERVIEW_CONTENT.goals[locale]}
          badgeBg="bg-[#ecfdf5] text-[#065f46]"
          itemBg="bg-[#f8faf9]"
        />
        <NumberedHighlightCard
          title={locale === 'vi' ? 'Khó khăn khi thực hiện' : 'Key Engineering Challenges'}
          icon={<AlertCircle className="h-5 w-5 text-[#ff6a00]" />}
          items={OVERVIEW_CONTENT.challenges[locale]}
          badgeBg="bg-[#fff7ed] text-[#c2410c]"
          itemBg="bg-[#fdfaf6]"
        />
      </div>

      <div className="king-card overflow-hidden p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[#462c17]">
            {locale === 'vi'
              ? 'Hình kiến trúc tổng thể Multi-Cloud'
              : 'Overall Multi-Cloud Architecture Blueprint'}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('evidence')}
            className="cursor-pointer text-xs font-bold text-[#ff6a00] hover:underline"
          >
            {locale === 'vi' ? 'Xem minh chứng vận hành →' : 'View Operations Evidence →'}
          </button>
        </div>
        <img
          src="/images/Gemini_Generated_Image_1rcsmt1rcsmt1rcs.png"
          alt="King Studio Multi-Cloud Data Platform Architecture"
          className="w-full rounded-xl border border-[#462c17]/10 object-contain"
        />
      </div>
    </div>
  );
}
