import { useEffect, useState } from 'react';
import { PrototypeSwitcher } from './components/PrototypeSwitcher';
import type { Locale } from './data/portfolioData';
import { VariantA } from './variants/VariantA';
import { VariantB } from './variants/VariantB';
import { VariantC } from './variants/VariantC';

// Three structurally distinct UI variants switchable via ?variant=A|B|C on /
const VARIANT_OPTIONS = [
  { key: 'A', label: 'Arcade Portal' },
  { key: 'B', label: 'Studio Console' },
  { key: 'C', label: 'Split Stage' },
];

function readVariantFromUrl(): string {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('variant') ?? 'A').toUpperCase();
  return VARIANT_OPTIONS.some((v) => v.key === raw) ? raw : 'A';
}

export function App() {
  const [variant, setVariant] = useState<string>(readVariantFromUrl);
  const [locale, setLocale] = useState<Locale>('vi');

  useEffect(() => {
    const onPopState = () => setVariant(readVariantFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectVariant = (nextKey: string) => {
    setVariant(nextKey);
    const url = new URL(window.location.href);
    url.searchParams.set('variant', nextKey);
    window.history.replaceState({}, '', url.toString());
  };

  const toggleLocale = () => setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));

  return (
    <>
      {variant === 'A' && <VariantA locale={locale} onToggleLocale={toggleLocale} />}
      {variant === 'B' && <VariantB locale={locale} onToggleLocale={toggleLocale} />}
      {variant === 'C' && <VariantC locale={locale} onToggleLocale={toggleLocale} />}

      <PrototypeSwitcher
        variants={VARIANT_OPTIONS}
        current={variant}
        onSelect={handleSelectVariant}
      />
    </>
  );
}

export default App;
