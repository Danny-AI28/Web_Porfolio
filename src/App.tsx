import { useState } from 'react';
import { AuthorProfileSection } from './components/AuthorProfileSection';
import { DashboardHub } from './components/DashboardHub';
import { EvidenceVault } from './components/EvidenceVault';
import { HeroSection } from './components/HeroSection';
import { MedallionSection } from './components/MedallionSection';
import { Navbar } from './components/Navbar';
import type { Locale } from './data/portfolioData';

export function App() {
  const [locale, setLocale] = useState<Locale>('vi');

  const toggleLocale = () => setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));

  return (
    <div className="min-h-screen bg-[#f7f4ef] pb-20 text-[#595554]">
      <Navbar locale={locale} onToggleLocale={toggleLocale} />
      <HeroSection locale={locale} />
      <MedallionSection locale={locale} />
      <DashboardHub locale={locale} />
      <EvidenceVault locale={locale} />
      <AuthorProfileSection locale={locale} />
    </div>
  );
}

export default App;
