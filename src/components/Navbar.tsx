import { BarChart3, Camera, Code2, Crown, GitBranch, Layers } from 'lucide-react';
import { PORTFOLIO_LINKS, type Locale, type PortfolioSection } from '../data/portfolioData';

interface NavbarProps {
  locale: Locale;
  activeSection: PortfolioSection;
  onSelectSection: (section: PortfolioSection) => void;
  onToggleLocale: () => void;
}

const SECTION_TABS: {
  id: PortfolioSection;
  label: Record<Locale, string>;
  icon: typeof Layers;
}[] = [
  {
    id: 'overview',
    label: { vi: 'Tổng thể & Kiến trúc', en: 'Overview & Architecture' },
    icon: Layers,
  },
  {
    id: 'dashboards',
    label: { vi: 'Dashboard + Airflow + API + Grafana', en: 'Dashboards + Airflow + API + Grafana' },
    icon: BarChart3,
  },
  {
    id: 'pipeline',
    label: { vi: 'Tâm đắc Pipeline', en: 'Pipeline Code Lib' },
    icon: Code2,
  },
  {
    id: 'evidence',
    label: { vi: 'Minh chứng', en: 'Evidence' },
    icon: Camera,
  },
];

export function Navbar({
  locale,
  activeSection,
  onSelectSection,
  onToggleLocale,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#462c17]/20 bg-[#fffcf9]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#462c17]/30 bg-[#ff6a00] text-white shadow-sm">
            <Crown className="h-4 w-4" />
          </div>
          <div>
            <span className="font-display text-base font-bold text-[#462c17]">
              King Studio Data Platform
            </span>
            <p className="text-[11px] font-medium text-[#595554]">
              Multi-Cloud Analytics & UA Pipeline
            </p>
          </div>
        </div>

        <nav
          aria-label="Primary sections"
          className="order-3 flex w-full flex-wrap gap-1.5 pt-1 lg:order-2 lg:w-auto lg:pt-0"
        >
          {SECTION_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSection(tab.id)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'border-[#462c17] bg-[#ff6a00] text-white shadow-sm'
                    : 'border-[#462c17]/20 bg-[#f7f4ef] text-[#462c17] hover:bg-[#fffaeb]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label[locale]}</span>
              </button>
            );
          })}
        </nav>

        <div className="order-2 flex items-center gap-2 lg:order-3">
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
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
