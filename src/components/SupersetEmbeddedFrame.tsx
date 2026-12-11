import { useEffect, useRef, useState } from 'react';
import { embedDashboard } from '@superset-ui/embedded-sdk';
import { AlertTriangle, Loader2 } from 'lucide-react';
import type { Locale, SupersetEmbedConfig } from '../data/portfolioData';

interface SupersetEmbeddedFrameProps {
  config: SupersetEmbedConfig;
  locale: Locale;
}

export function SupersetEmbeddedFrame({ config, locale }: SupersetEmbeddedFrameProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let cancelled = false;
    container.replaceChildren();
    setStatus('loading');
    setErrorMsg(null);

    embedDashboard({
      id: config.dashboardId,
      supersetDomain: config.domain,
      mountPoint: container,
      fetchGuestToken: async () => {
        const res = await fetch(config.guestTokenUrl);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        const data = (await res.json()) as { token?: string };
        if (!data.token) {
          throw new Error('Guest token missing in API response.');
        }
        return data.token;
      },
      dashboardUiConfig: {
        hideTitle: false,
        filters: { expanded: false },
      },
    })
      .then(() => {
        if (!cancelled) {
          setStatus('ready');
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setStatus('error');
          setErrorMsg(err instanceof Error ? err.message : 'Failed to embed dashboard');
        }
      });

    return () => {
      cancelled = true;
      container.replaceChildren();
    };
  }, [config.dashboardId, config.domain, config.guestTokenUrl]);

  return (
    <div className="relative h-[640px] w-full overflow-hidden rounded-2xl border border-[#462c17]/25 bg-[#f7f4ef]">
      <div
        ref={mountRef}
        className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0"
      />

      {status === 'loading' && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#fffcf9]/90 text-xs font-semibold text-[#462c17]">
          <Loader2 className="h-6 w-6 animate-spin text-[#ff6a00]" />
          <span>
            {locale === 'vi'
              ? 'Đang lấy Guest Token và tải Superset Embedded Dashboard...'
              : 'Fetching Guest Token and loading Superset Embedded Dashboard...'}
          </span>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#fffcf9] p-6 text-center text-xs text-[#462c17]">
          <AlertTriangle className="h-7 w-7 text-[#ff6a00]" />
          <p className="font-bold">
            {locale === 'vi'
              ? 'Không thể tải Superset Embedded Dashboard'
              : 'Unable to load Superset Embedded Dashboard'}
          </p>
          <p className="max-w-lg font-mono text-[11px] text-[#92400e]">{errorMsg}</p>
          <p className="max-w-lg text-[#595554]">
            {locale === 'vi'
              ? 'Kiểm tra VM1 (FastAPI :8000) và VM2 (Superset :8088) đang bật, hoặc chuyển sang tab Minh chứng / Interactive Preview.'
              : 'Ensure VM1 (FastAPI :8000) and VM2 (Superset :8088) are running, or switch to Evidence Snapshot / Interactive Preview.'}
          </p>
        </div>
      )}
    </div>
  );
}
