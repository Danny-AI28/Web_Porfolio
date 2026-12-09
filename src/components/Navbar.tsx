import { Crown, GitBranch } from 'lucide-react';
import { AUTHOR_PROFILE, PORTFOLIO_LINKS, type Locale } from '../data/portfolioData';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export function Navbar({ locale, onToggleLocale }: NavbarProps) {
  return (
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
          <a href="#evidence" className="hover:text-[#ff6a00]">
            {locale === 'vi' ? 'Minh chứng' : 'Evidence'}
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
  );
}
