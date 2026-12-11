import { useMemo, useState } from 'react';
import { KeyRound, Play, Terminal } from 'lucide-react';
import { GOLD_ENDPOINTS, PORTFOLIO_LINKS, type Locale } from '../../data/portfolioData';
import { createGoldApiClient } from '../../domain/liveApiClient';

export function ApiExplorerPreview({ locale }: { locale: Locale }) {
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>(GOLD_ENDPOINTS[0].id);
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [gameFilter, setGameFilter] = useState<string>('');
  const [liveResponse, setLiveResponse] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');

  const goldApiClient = useMemo(
    () => createGoldApiClient((url, init) => fetch(url, init), PORTFOLIO_LINKS.apiBaseUrl),
    [],
  );

  const selectedEndpoint =
    GOLD_ENDPOINTS.find((ep) => ep.id === selectedEndpointId) ?? GOLD_ENDPOINTS[0];

  const handleTestLiveApi = async () => {
    setLiveStatus('loading');
    setLiveResponse(null);
    const result = await goldApiClient.queryEndpoint(selectedEndpoint.path, {
      apiKey: apiKeyInput,
      gameName: gameFilter,
      locale,
    });
    setLiveStatus(result.ok ? 'ok' : 'error');
    setLiveResponse(result.formattedBody);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {GOLD_ENDPOINTS.map((ep) => (
          <button
            key={ep.id}
            type="button"
            onClick={() => {
              setSelectedEndpointId(ep.id);
              setLiveResponse(null);
              setLiveStatus('idle');
            }}
            className={`rounded-full border px-3 py-1 font-mono text-xs font-bold transition ${
              selectedEndpoint.id === ep.id
                ? 'border-[#462c17] bg-[#ff6a00] text-white'
                : 'border-[#462c17]/25 bg-white text-[#462c17] hover:bg-[#fffaeb]'
            }`}
          >
            {ep.path}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-[#462c17]/20 bg-[#fffaeb] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="rounded-md bg-[#00b67d] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
              {selectedEndpoint.method}
            </span>
            <span className="ml-2 font-mono text-sm font-bold text-[#462c17]">
              {selectedEndpoint.path}
            </span>
          </div>
          <span className="font-mono text-xs font-semibold text-[#462c17]">
            {selectedEndpoint.goldTable} (sort: {selectedEndpoint.dateColumn})
          </span>
        </div>
        <p className="mt-2 text-xs text-[#595554]">{selectedEndpoint.description[locale]}</p>

        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <label className="flex items-center gap-2 rounded-xl border border-[#462c17]/25 bg-white px-3 py-1.5 text-xs">
            <KeyRound className="h-3.5 w-3.5 text-[#ff6a00]" />
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder={
                locale === 'vi'
                  ? 'X-API-Key (tùy chọn khi VM1 bật)'
                  : 'Optional X-API-Key (when VM1 online)'
              }
              className="w-full bg-transparent text-xs text-[#462c17] outline-none"
            />
          </label>
          <input
            type="text"
            value={gameFilter}
            onChange={(e) => setGameFilter(e.target.value)}
            placeholder="game_name (e.g. Candy Crush Saga)"
            className="rounded-xl border border-[#462c17]/25 bg-white px-3 py-1.5 text-xs text-[#462c17] outline-none"
          />
          <button
            type="button"
            onClick={handleTestLiveApi}
            disabled={liveStatus === 'loading'}
            className="king-btn flex items-center justify-center gap-1.5 rounded-xl bg-[#ff6a00] px-4 py-1.5 text-xs font-extrabold text-white disabled:opacity-60"
          >
            <Play className="h-3.5 w-3.5" />
            {liveStatus === 'loading' ? 'Calling...' : 'Test Live API'}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#462c17]/25 bg-[#2a1a0d] text-[#fffaeb]">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-2 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-[#ff6a00]">
            <Terminal className="h-3.5 w-3.5" />
            {liveResponse
              ? liveStatus === 'ok'
                ? 'LIVE RESPONSE (AWS Redshift via FastAPI)'
                : 'LIVE CHECK RESULT'
              : `GOLD SCHEMA SAMPLE RESPONSE (${selectedEndpoint.goldTable})`}
          </span>
          <span>{liveResponse ? 'limit=5 · live query' : 'sample payload · SSL pool'}</span>
        </div>
        <pre className="max-h-64 overflow-auto p-4 font-mono text-xs leading-relaxed">
          {liveResponse ?? JSON.stringify(selectedEndpoint.samplePayload, null, 2)}
        </pre>
      </div>
    </div>
  );
}
