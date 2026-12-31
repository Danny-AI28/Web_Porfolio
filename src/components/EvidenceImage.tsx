import { useEffect, useState, type ReactNode } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface EvidenceImageProps {
  src: string;
  alt: string;
  className: string;
  fallback?: ReactNode;
}

/**
 * Renders an evidence screenshot with click-to-zoom lightbox preview and swaps
 * cleanly to React fallback UI whenever the current `src` fails to load.
 */
export function EvidenceImage({ src, alt, className, fallback }: EvidenceImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomed]);

  if (failedSrc === src) {
    return (
      <>
        {fallback ?? (
          <div className="rounded-xl border border-dashed border-[#eedfd6] bg-[#fffaf5] p-6 text-center text-sm text-[#6d5068]">
            {alt}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setZoomed(true)}
        aria-label={`Zoom ${alt}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden text-left focus:outline-none"
      >
        <img
          src={src}
          alt={alt}
          onError={() => {
            setZoomed(false);
            setFailedSrc(src);
          }}
          className={`${className} transition-transform duration-200 group-hover:scale-[1.02]`}
        />
        <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-[#462c17]/80 px-2.5 py-1 text-[10px] font-bold text-white opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
          <ZoomIn className="h-3 w-3" />
          Zoom
        </span>
      </button>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] max-w-[95vw] flex-col overflow-hidden rounded-2xl border border-[#462c17]/30 bg-[#fffcf9] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#462c17]/15 bg-[#fffaeb] px-4 py-2.5">
              <p className="truncate font-display text-sm font-bold text-[#462c17]">{alt}</p>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close enlarged image"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#462c17]/25 bg-white text-[#462c17] transition hover:bg-[#ff6a00] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center overflow-auto bg-[#1e140c] p-2 sm:p-4">
              <img
                src={src}
                alt={alt}
                className="max-h-[82vh] max-w-[90vw] rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
