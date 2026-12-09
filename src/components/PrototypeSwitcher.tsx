import { useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PrototypeVariantOption {
  key: string;
  label: string;
}

interface PrototypeSwitcherProps {
  variants: PrototypeVariantOption[];
  current: string;
  onSelect: (variantKey: string) => void;
}

export function PrototypeSwitcher({ variants, current, onSelect }: PrototypeSwitcherProps) {
  if (!import.meta.env.DEV) {
    return null;
  }

  const currentIndex = Math.max(
    0,
    variants.findIndex((v) => v.key === current),
  );
  const active = variants[currentIndex] ?? variants[0];

  const cycle = (delta: number) => {
    const nextIndex = (currentIndex + delta + variants.length) % variants.length;
    onSelect(variants[nextIndex].key);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        cycle(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        cycle(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full border-2 border-white/20 bg-[#1e140c]/95 px-3 py-1.5 text-white shadow-2xl backdrop-blur">
        <button
          type="button"
          onClick={() => cycle(-1)}
          aria-label="Previous prototype variant"
          className="rounded-full p-1.5 transition hover:bg-white/15"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 px-2 text-xs font-bold tracking-wide">
          <span className="rounded-full bg-[#ff6a00] px-2 py-0.5 font-mono text-[10px] uppercase">
            Prototype
          </span>
          <span>
            {active.key} ({active.label})
          </span>
          <span className="text-[10px] font-normal text-white/60">← / →</span>
        </div>

        <button
          type="button"
          onClick={() => cycle(1)}
          aria-label="Next prototype variant"
          className="rounded-full p-1.5 transition hover:bg-white/15"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
