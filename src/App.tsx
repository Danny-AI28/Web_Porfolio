import { useState } from 'react';
import { DashboardHub } from './components/DashboardHub';
import { EvidenceImage } from './components/EvidenceImage';
import { EvidenceVault } from './components/EvidenceVault';
import { Navbar } from './components/Navbar';
import { OperationsProofBand } from './components/OperationsProofBand';
import { OverviewSection } from './components/OverviewSection';
import { PipelineFlowBand } from './components/PipelineFlowBand';
import {
  DASHBOARD_FLAGSHIPS,
  PLATFORM_DIRECT_LINKS,
  type DashboardSurface,
  type Locale,
} from './data/portfolioData';

export function App() {
  const [locale, setLocale] = useState<Locale>('vi');
  const [selectedSurfaceId, setSelectedSurfaceId] = useState<DashboardSurface['id']>('marketing');

  const toggleLocale = () => setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));

  const handleOpenSurface = (surfaceId: DashboardSurface['id']) => {
    setSelectedSurfaceId(surfaceId);
    document.getElementById('workbench')?.scrollIntoView?.({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#231f20]">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />

      <main>
        <OverviewSection locale={locale} />

        <PipelineFlowBand locale={locale} />

        {/* Band 3: Flagship Dashboard Answers + Interactive 5-Surface Workbench */}
        <section
          id="dashboard"
          className="bg-white px-[max(5vw,16px)] py-[clamp(40px,5vw,72px)] text-[#231f20]"
        >
          <div className="mx-auto max-w-[1240px]">
            <h2 className="text-[clamp(26px,2.7vw,36px)] font-extrabold leading-[1.2] tracking-[-0.015em]">
              {locale === 'vi'
                ? 'Hai dashboard trả lời hai câu hỏi lớn'
                : 'Two dashboards answering two core questions'}
            </h2>

            <div className="mt-10 space-y-14">
              {DASHBOARD_FLAGSHIPS.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[clamp(24px,4vw,56px)]"
                >
                  <div>
                    <h3 className="text-xl font-extrabold leading-snug text-[#231f20]">
                      {item.question[locale]}
                    </h3>
                    <div className="mt-4 text-[40px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#c2410c] sm:text-[44px]">
                      {item.metric[locale]}
                    </div>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#5e5863]">
                      {item.description[locale]}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenSurface(item.id)}
                      className="mt-3.5 inline-block cursor-pointer py-2 text-[15px] font-semibold text-[#231f20] underline decoration-[#c2410c] decoration-2 underline-offset-4 hover:text-[#c2410c]"
                    >
                      {item.cta[locale]}
                    </button>
                  </div>

                  <figure className="m-0">
                    <EvidenceImage
                      src={item.imageSrc}
                      alt={item.imageAlt[locale]}
                      className="w-full rounded-xl border border-[#e7e1da] object-cover"
                    />
                  </figure>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 5-Surface Workbench (Superset, Airflow, Grafana, FastAPI Explorer + Save Snapshot) */}
          <div id="workbench" className="mx-auto mt-14 max-w-[1240px] border-t border-[#e7e1da] pt-10">
            <DashboardHub
              locale={locale}
              activeSurfaceId={selectedSurfaceId}
              onSelectSurface={setSelectedSurfaceId}
            />
          </div>
        </section>

        <OperationsProofBand locale={locale} />

        {/* Band 6: Preserved Evidence Vault */}
        <section id="minh-chung" className="border-t border-[#e7e1da] bg-[#faf8f5]">
          <EvidenceVault locale={locale} />
        </section>
      </main>

      {/* Band 7: Direct Platform Links Footer */}
      <footer
        id="lien-ket"
        className="bg-[#231f20] px-[max(5vw,16px)] py-[clamp(40px,5vw,72px)] text-white"
      >
        <div className="mx-auto max-w-[1240px]">
          <h2 className="text-[clamp(26px,2.7vw,36px)] font-extrabold leading-[1.2] tracking-[-0.015em]">
            {locale === 'vi' ? 'Trải nghiệm trực tiếp hệ thống' : 'Live platform links'}
          </h2>
          <ul className="m-0 mt-5 grid list-none p-0">
            {PLATFORM_DIRECT_LINKS.map((link) => (
              <li
                key={link.label}
                className="grid grid-cols-1 gap-1 border-b border-[#3a343b] py-3.5 last:border-b-0 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,3fr)] md:gap-4"
              >
                <b className="font-extrabold">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    {link.label}
                  </a>
                </b>
                <span className="text-[#d6d0d8]">{link.desc[locale]}</span>
                <span className="text-[#d6d0d8] md:text-right">{link.hours[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
