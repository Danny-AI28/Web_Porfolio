import { useState, type ReactNode } from 'react';

interface EvidenceImageProps {
  src: string;
  alt: string;
  className: string;
  fallback: ReactNode;
}

/**
 * Renders an evidence screenshot and swaps cleanly to React fallback UI
 * whenever the current `src` fails to load, recovering automatically when `src` changes.
 */
export function EvidenceImage({ src, alt, className, fallback }: EvidenceImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
