import { ExternalLink, Layers3 } from 'lucide-react';
import { PORTFOLIO_LINKS, type Locale } from '../data/portfolioData';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
}

const NAV_ITEMS: { href: string; label: Record<Locale, string> }[] = [
  { href: '#luong', label: { vi: 'Luồng dữ liệu', en: 'Data Flow' } },
  { href: '#dashboard', label: { vi: 'Dashboard', en: 'Dashboards' } },
  { href: '#van-hanh', label: { vi: 'Vận hành', en: 'Operations' } },
  { href: '#kho-khan', label: { vi: 'Khó khăn', en: 'Challenges' } },
  { href: '#minh-chung', label: { vi: 'Minh chứng', en: 'Evidence' } },
  { href: '#lien-ket', label: { vi: 'Liên kết', en: 'Links' } },
];

export function Navbar({ locale, onToggleLocale }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#eedfd6] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 max-w-[1240px] items-center justify-between gap-4 px-[max(5vw,16px)]">
        <a
          href="#tong-the"
          className="inline-flex items-center gap-2.5 font-extrabold text-[#35122f] no-underline"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff7a1a] text-white">
            <Layers3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-sm sm:text-base tracking-tight">King Studio Data Platform</span>
        </a>

        <nav
          aria-label={locale === 'vi' ? 'Các phần nội dung' : 'Page sections'}
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-3 text-[15px] font-semibold text-[#35122f] transition-colors hover:text-[#d9156f]"
            >
              {item.label[locale]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLocale}
            className="king-btn inline-flex min-h-10 items-center rounded-xl bg-[#fff1e4] px-3 text-xs font-extrabold tracking-wide text-[#35122f]"
            aria-label={locale === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
          >
            VI / EN
          </button>

          <a
            href={PORTFOLIO_LINKS.githubRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#35122f] px-3.5 text-xs font-bold text-white transition-opacity hover:opacity-90"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mobile anchor bar so all sections remain one tap away on small screens */}
      <nav
        aria-label={locale === 'vi' ? 'Điều hướng nhanh trên di động' : 'Mobile quick navigation'}
        className="flex gap-4 overflow-x-auto border-t border-[#eedfd6]/70 px-[max(5vw,16px)] py-2 lg:hidden"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs font-semibold text-[#35122f] hover:text-[#d9156f]"
          >
            {item.label[locale]}
          </a>
        ))}
      </nav>
    </header>
  );
}
