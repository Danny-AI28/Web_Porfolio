import { useMemo, useState } from 'react';
import { Check, Download, KeyRound, Play, Save, Terminal, Trash2 } from 'lucide-react';
import { GOLD_ENDPOINTS, PORTFOLIO_LINKS, type Locale } from '../../data/portfolioData';
import { createApiSnapshotStore, type ApiResponseSnapshot } from '../../domain/apiSnapshotStore';
import { createGoldApiClient } from '../../domain/liveApiClient';
import { CopyPillButton } from '../CopyPillButton';

export function ApiExplorerPreview({ locale }: { locale: Locale }) {
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>(GOLD_ENDPOINTS[0].id);
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [gameFilter, setGameFilter] = useState<string>('');
  const [liveResponse, setLiveResponse] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [savedNotice, setSavedNotice] = useState(false);

  const snapshotStore = useMemo(() => createApiSnapshotStore(), []);
  const [savedSnapshot, setSavedSnapshot] = useState<ApiResponseSnapshot | undefined>(() =>
    snapshotStore.get(GOLD_ENDPOINTS[0].id),
  );

  const goldApiClient = useMemo(
    () => createGoldApiClient((url, init) => fetch(url, init), PORTFOLIO_LINKS.apiBaseUrl),
    [],
  );

  const selectedEndpoint =
    GOLD_ENDPOINTS.find((ep) => ep.id === selectedEndpointId) ?? GOLD_ENDPOINTS[0];

  const displayedJson =
    liveResponse ??
    savedSnapshot?.body ??
    JSON.stringify(selectedEndpoint.samplePayload, null, 2);

  const canSaveCurrent = liveResponse !== null && liveStatus === 'ok';

  const handleSelectEndpoint = (endpointId: string) => {
    setSelectedEndpointId(endpointId);
    setLiveResponse(null);
    setLiveStatus('idle');
    setSavedNotice(false);
    setSavedSnapshot(snapshotStore.get(endpointId));
  };

  const handleTestLiveApi = async () => {
    setLiveStatus('loading');
    setLiveResponse(null);
    setSavedNotice(false);
    const result = await goldApiClient.queryEndpoint(selectedEndpoint.path, {
      apiKey: apiKeyInput,
      gameName: gameFilter,
      locale,
    });
    setLiveStatus(result.ok ? 'ok' : 'error');
    setLiveResponse(result.formattedBody);
  };

  const handleSaveSnapshot = () => {
    const saved = snapshotStore.save(selectedEndpoint.id, {
      body: displayedJson,
      savedAt: new Date().toLocaleString(locale === 'vi' ? 'vi-VN' : 'en-US'),
      gameFilter: gameFilter.trim() || undefined,
    });
    setSavedSnapshot(saved);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleClearSaved = () => {
    snapshotStore.remove(selectedEndpoint.id);
    setSavedSnapshot(undefined);
    setLiveResponse(null);
    setLiveStatus('idle');
  };

  const handleDownloadJson = () => {
    const blob = new Blob([displayedJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedEndpoint.id}-response.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const sourceLabel = liveResponse
    ? liveStatus === 'ok'
      ? 'LIVE RESPONSE (AWS Redshift via FastAPI)'
      : 'LIVE CHECK RESULT'
    : savedSnapshot
      ? `SAVED SNAPSHOT · ${savedSnapshot.savedAt}`
      : `GOLD SCHEMA SAMPLE RESPONSE (${selectedEndpoint.goldTable})`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {GOLD_ENDPOINTS.map((ep) => (
          <button
            key={ep.id}
            type="button"
            onClick={() => handleSelectEndpoint(ep.id)}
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
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-4 py-2 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-[#ff6a00]">
            <Terminal className="h-3.5 w-3.5" />
            {sourceLabel}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {(canSaveCurrent || (!liveResponse && !savedSnapshot)) && (
              <button
                type="button"
                onClick={handleSaveSnapshot}
                className="flex items-center gap-1 rounded-full bg-[#00b67d] px-2.5 py-0.5 text-[10px] font-bold text-white hover:opacity-90"
              >
                {savedNotice ? <Check className="h-3 w-3" /> : <Save className="h-3 w-3" />}
                {savedNotice
                  ? locale === 'vi'
                    ? 'Đã lưu!'
                    : 'Saved!'
                  : locale === 'vi'
                    ? 'Lưu kết quả'
                    : 'Save Snapshot'}
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadJson}
              className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-white/25"
            >
              <Download className="h-3 w-3" />
              {locale === 'vi' ? 'Tải .json' : 'Download .json'}
            </button>

            <CopyPillButton
              label="Copy JSON"
              value={displayedJson}
              className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-white/25"
            />

            {savedSnapshot && (
              <button
                type="button"
                onClick={handleClearSaved}
                className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-white/25"
                title={locale === 'vi' ? 'Xóa bản lưu' : 'Clear saved snapshot'}
              >
                <Trash2 className="h-3 w-3" />
                {locale === 'vi' ? 'Xóa bản lưu' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        <pre className="max-h-64 overflow-auto p-4 font-mono text-xs leading-relaxed">
          {displayedJson}
        </pre>
      </div>
    </div>
  );
}
