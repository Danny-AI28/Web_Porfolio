import { useState } from 'react';
import { DashboardHub } from './components/DashboardHub';
import { EvidenceVault } from './components/EvidenceVault';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import type { DashboardSurface, Locale, PortfolioSection } from './data/portfolioData';

export function App() {
  const [locale, setLocale] = useState<Locale>('vi');
  const [activeSection, setActiveSection] = useState<PortfolioSection>('overview');
  const [selectedSurfaceId, setSelectedSurfaceId] = useState<DashboardSurface['id']>('marketing');

  const toggleLocale = () => setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));

  const handleOpenSurface = (surfaceId: DashboardSurface['id']) => {
    setSelectedSurfaceId(surfaceId);
    setActiveSection('dashboards');
  };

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
          <OverviewSection
            locale={locale}
            onNavigate={setActiveSection}
            onOpenSurface={handleOpenSurface}
          />
        )}
        {activeSection === 'dashboards' && (
          <DashboardHub
            locale={locale}
            activeSurfaceId={selectedSurfaceId}
            onSelectSurface={setSelectedSurfaceId}
          />
        )}
        {activeSection === 'evidence' && <EvidenceVault locale={locale} />}
      </main>
    </div>
  );
}

export default App;
