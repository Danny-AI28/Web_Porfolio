import type { ReactNode } from 'react';
import { AlertCircle, ArrowRight, ExternalLink, Gamepad2, Target } from 'lucide-react';
import {
  KING_GAMES,
  OVERVIEW_CONTENT,
  PORTFOLIO_LINKS,
  type Locale,
  type PortfolioSection,
} from '../data/portfolioData';

interface OverviewSectionProps {
  locale: Locale;
  onNavigate: (section: PortfolioSection) => void;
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
    <div className="king-card space-y-3 p-5">
      <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#462c17]">
        {icon}
        {title}
      </h2>
      <ol className="space-y-2.5 text-xs leading-relaxed text-[#595554] sm:text-sm">
        {items.map((text, idx) => (
          <li
            key={text}
            className={`flex gap-3 rounded-xl border border-[#462c17]/10 p-3 ${itemBg}`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white ${badgeBg}`}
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

export function OverviewSection({ locale, onNavigate }: OverviewSectionProps) {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-6 sm:px-6">
      <div className="king-card bg-gradient-to-br from-[#fffcf9] via-[#fffaeb] to-[#f7f4ef] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#462c17]/25 bg-[#ff6a00]/10 px-3 py-1 text-xs font-bold text-[#c2410c]">
              <Gamepad2 className="h-3.5 w-3.5" />
              {locale === 'vi'
                ? '10 Tựa Game · 14 Quốc Gia · SLA 08:30 VN'
                : '10 Mobile Games · 14 Countries · 08:30 VN SLA'}
            </span>
            <h1 className="font-display text-2xl font-bold text-[#462c17] sm:text-4xl">
              {locale === 'vi'
                ? 'Tổng thể & Kiến trúc King Studio Data Platform'
                : 'King Studio Data Platform — Overview & Architecture'}
            </h1>
            <p className="text-sm leading-relaxed text-[#595554]">
              {OVERVIEW_CONTENT.context[locale]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('dashboards')}
              className="king-btn flex items-center gap-1.5 rounded-full bg-[#ff6a00] px-4 py-2 text-xs font-extrabold text-white"
            >
              {locale === 'vi' ? 'Mở Dashboard Hub' : 'Open Dashboards'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={PORTFOLIO_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="king-btn flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#462c17]"
            >
              KING-STUDIO-PROJECT
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[#462c17]/15 pt-4">
          <span className="mr-1 text-xs font-bold text-[#462c17]">10 Games:</span>
          {KING_GAMES.map((game) => (
            <span
              key={game}
              className="rounded-full border border-[#462c17]/15 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#595554]"
            >
              {game}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <NumberedHighlightCard
          title={locale === 'vi' ? 'Mục tiêu bài toán' : 'Core Goals'}
          icon={<Target className="h-5 w-5 text-[#00b67d]" />}
          items={OVERVIEW_CONTENT.goals[locale]}
          badgeBg="bg-[#00b67d]"
          itemBg="bg-[#f7f4ef]"
        />
        <NumberedHighlightCard
          title={locale === 'vi' ? 'Khó khăn khi thực hiện' : 'Key Engineering Challenges'}
          icon={<AlertCircle className="h-5 w-5 text-[#ff6a00]" />}
          items={OVERVIEW_CONTENT.challenges[locale]}
          badgeBg="bg-[#ff6a00]"
          itemBg="bg-[#fffaeb]"
        />
      </div>

      <div className="king-card overflow-hidden p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#462c17]">
          <span>
            {locale === 'vi'
              ? 'Hình kiến trúc tổng thể Multi-Cloud'
              : 'Overall Multi-Cloud Architecture Blueprint'}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('pipeline')}
            className="text-xs font-bold text-[#ff6a00] hover:underline"
          >
            {locale === 'vi'
              ? 'Xem chi tiết hàm ETL (dag_function_lib) →'
              : 'Explore ETL Code Lib →'}
          </button>
        </div>
        <img
          src="/images/Gemini_Generated_Image_1rcsmt1rcsmt1rcs.png"
          alt="King Studio Multi-Cloud Data Platform Architecture"
          className="w-full rounded-xl border border-[#462c17]/15 object-contain"
        />
      </div>
    </div>
  );
}
