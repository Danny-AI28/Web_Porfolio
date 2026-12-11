import { useState } from 'react';
import { DashboardHub } from './components/DashboardHub';
import { EvidenceVault } from './components/EvidenceVault';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { PipelineLibrarySection } from './components/PipelineLibrarySection';
import type { Locale, PortfolioSection } from './data/portfolioData';

export function App() {
  const [locale, setLocale] = useState<Locale>('vi');
  const [activeSection, setActiveSection] = useState<PortfolioSection>('overview');

  const toggleLocale = () => setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));

  return (
    <div className="min-h-screen bg-[#f7f4ef] pb-16 text-[#595554]">
      <Navbar
        locale={locale}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onToggleLocale={toggleLocale}
      />

      <main>
        {activeSection === 'overview' && (
          <OverviewSection locale={locale} onNavigate={setActiveSection} />
        )}
        {activeSection === 'dashboards' && <DashboardHub locale={locale} />}
        {activeSection === 'pipeline' && <PipelineLibrarySection locale={locale} />}
        {activeSection === 'evidence' && <EvidenceVault locale={locale} />}
      </main>
    </div>
  );
}

export default App;
