import type { Locale } from '../data/portfolioData';

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export interface GoldQueryOptions {
  apiKey: string;
  gameName: string;
  locale: Locale;
}

export interface GoldQueryResult {
  ok: boolean;
  formattedBody: string;
}

/**
 * Deep module wrapping FastAPI Gold Mart endpoint invocation, query-string assembly,
 * optional x-api-key auth, timeout control, and localized FinOps error reporting.
 */
export function createGoldApiClient(fetcher: FetchLike, baseUrl: string) {
  return {
    async queryEndpoint(endpointPath: string, options: GoldQueryOptions): Promise<GoldQueryResult> {
      const params = new URLSearchParams({ limit: '5', offset: '0' });
      if (options.gameName.trim()) {
        params.set('game_name', options.gameName.trim());
      }
      const targetUrl = `${baseUrl}${endpointPath}?${params.toString()}`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);

      try {
        const res = await fetcher(targetUrl, {
          headers: options.apiKey ? { 'x-api-key': options.apiKey } : {},
          signal: controller.signal,
        });
        const text = await res.text();
        if (!res.ok) {
          return { ok: false, formattedBody: `HTTP ${res.status}: ${text}` };
        }
        return {
          ok: true,
          formattedBody: JSON.stringify(JSON.parse(text), null, 2),
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Request failed';
        return {
          ok: false,
          formattedBody:
            options.locale === 'vi'
              ? `Không thể kết nối tới ${targetUrl} (${msg}). Lưu ý: VM1 chỉ bật theo lịch FinOps 05:30–11:00 VN hoặc trình duyệt có thể chặn Mixed Content.`
              : `Could not reach ${targetUrl} (${msg}). Note: VM1 runs on FinOps schedule 05:30–11:00 VN or browser may block mixed content.`,
        };
      } finally {
        clearTimeout(timer);
      }
    },
  };
}
