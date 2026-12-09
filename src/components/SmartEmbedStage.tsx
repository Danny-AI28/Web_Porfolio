import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ExternalLink,
  Eye,
  KeyRound,
  Layers,
  Play,
  RefreshCw,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import {
  BEHAVIOR_PREVIEW_METRICS,
  DASHBOARD_SURFACES,
  GOLD_ENDPOINTS,
  GRAFANA_PREVIEW_METRICS,
  MARKETING_PREVIEW_METRICS,
  PORTFOLIO_LINKS,
  type DashboardSurface,
  type EmbedMode,
  type Locale,
} from '../data/portfolioData';

interface SmartEmbedStageProps {
  surface: DashboardSurface;
  locale: Locale;
  compact?: boolean;
}

export function SmartEmbedStage({ surface, locale, compact = false }: SmartEmbedStageProps) {
  const [embedMode, setEmbedMode] = useState<EmbedMode>('interactive');
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>(GOLD_ENDPOINTS[0].id);
  const [apiKeyInput, setApiKeyInput] = useState<string>('');
  const [gameFilter, setGameFilter] = useState<string>('');
  const [liveResponse, setLiveResponse] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle');
  const [iframeKey, setIframeKey] = useState(0);

  const selectedEndpoint =
    GOLD_ENDPOINTS.find((ep) => ep.id === selectedEndpointId) ?? GOLD_ENDPOINTS[0];

  const handleTestLiveApi = async () => {
    setLiveStatus('loading');
    setLiveResponse(null);
    const params = new URLSearchParams({ limit: '5', offset: '0' });
    if (gameFilter.trim()) {
      params.set('game_name', gameFilter.trim());
    }
    const targetUrl = `${PORTFOLIO_LINKS.apiBaseUrl}${selectedEndpoint.path}?${params.toString()}`;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(targetUrl, {
        headers: apiKeyInput ? { 'x-api-key': apiKeyInput } : {},
        signal: controller.signal,
      });
      clearTimeout(timer);
      const text = await res.text();
      if (!res.ok) {
        setLiveStatus('error');
        setLiveResponse(`HTTP ${res.status}: ${text}`);
        return;
      }
      setLiveStatus('ok');
      setLiveResponse(JSON.stringify(JSON.parse(text), null, 2));
    } catch (err) {
      setLiveStatus('error');
      const msg = err instanceof Error ? err.message : 'Request failed';
      setLiveResponse(
        locale === 'vi'
          ? `Không thể kết nối tới ${targetUrl} (${msg}). Lưu ý: VM1 chỉ bật theo lịch FinOps 05:30–11:00 VN hoặc có thể bị chặn CORS/Mixed Content từ HTTPS.`
          : `Could not reach ${targetUrl} (${msg}). Note: VM1 runs on FinOps schedule 05:30–11:00 VN or browser may block HTTP mixed content.`,
      );
    }
  };

  return (
    <div className="king-card overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#462c17] bg-[#fffaeb] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-3.5 w-3.5 rounded-full border-2 border-[#462c17]"
            style={{ backgroundColor: surface.accentColor }}
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-base font-bold text-[#462c17]">
                {surface.title[locale]}
              </h3>
              <span className="rounded-full border border-[#462c17] bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#462c17]">
                {surface.badge}
              </span>
            </div>
            <p className="font-mono text-[11px] text-[#595554]">
              {surface.vmName} · FinOps: {surface.finopsWindow}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Embed Mode Toggle */}
          <div className="flex rounded-full border-2 border-[#462c17] bg-[#f0eadf] p-0.5">
            <button
              type="button"
              onClick={() => setEmbedMode('interactive')}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                embedMode === 'interactive'
                  ? 'bg-[#ff6a00] text-white shadow-sm'
                  : 'text-[#462c17] hover:bg-white/60'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              {locale === 'vi' ? 'Interactive Preview' : 'Interactive Preview'}
            </button>
            <button
              type="button"
              onClick={() => setEmbedMode('iframe')}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                embedMode === 'iframe'
                  ? 'bg-[#00b67d] text-white shadow-sm'
                  : 'text-[#462c17] hover:bg-white/60'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {locale === 'vi' ? 'Live Iframe' : 'Live Iframe'}
            </button>
          </div>

          {embedMode === 'iframe' && (
            <button
              type="button"
              onClick={() => setIframeKey((k) => k + 1)}
              className="king-btn flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#462c17]"
              title="Reload iframe"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          )}

          <a
            href={surface.url}
            target="_blank"
            rel="noopener noreferrer"
            className="king-btn flex items-center gap-1.5 rounded-full bg-[#f5d346] px-3.5 py-1 text-xs font-extrabold text-[#462c17]"
          >
            <span>{locale === 'vi' ? 'Mở trực tiếp' : 'Open Direct'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Info Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#462c17]/15 bg-[#f7f4ef] px-4 py-2 text-xs">
        <p className="text-[#595554]">{surface.summary[locale]}</p>
        <div className="flex flex-wrap gap-1.5">
          {surface.goldTables.map((tbl) => (
            <span
              key={tbl}
              className="rounded-md border border-[#462c17]/30 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#6d1233]"
            >
              {tbl}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      {embedMode === 'iframe' ? (
        <div className="space-y-3 bg-white p-4">
          <div className="flex items-start gap-2.5 rounded-xl border border-[#edb23f] bg-[#fffaeb] px-3.5 py-2.5 text-xs text-[#462c17]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6a00]" />
            <div>
              <p className="font-semibold">{surface.framePolicyNote[locale]}</p>
              <p className="mt-1 font-mono text-[11px] text-[#595554]">URL: {surface.url}</p>
            </div>
          </div>
          <div
            className={`overflow-hidden rounded-2xl border-2 border-[#462c17] bg-[#f7f4ef] ${
              compact ? 'h-[430px]' : 'h-[560px]'
            }`}
          >
            <iframe
              key={`${surface.id}-${iframeKey}`}
              src={surface.url}
              title={surface.title[locale]}
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-5 bg-[#fffcf9] p-4 sm:p-5">
          {surface.id === 'marketing' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {MARKETING_PREVIEW_METRICS.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border-2 border-[#462c17] bg-[#fffaeb] p-3"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#595554]">
                      {kpi.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#462c17]">
                      {kpi.value}
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-[#00b67d]/15 px-2 py-0.5 text-[11px] font-bold text-[#00835a]">
                      {kpi.delta}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
                  <h4 className="font-display text-sm font-bold text-[#462c17]">
                    {locale === 'vi'
                      ? 'Hiệu suất theo Kênh Ads (gold.ua_roas_daily)'
                      : 'Channel Performance (gold.ua_roas_daily)'}
                  </h4>
                  <div className="mt-3 space-y-3">
                    {MARKETING_PREVIEW_METRICS.byChannel.map((ch) => (
                      <div key={ch.channel} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-[#462c17]">
                          <span>{ch.channel}</span>
                          <span>
                            ${ch.spend.toLocaleString()} · CPI ${ch.cpi.toFixed(2)} · ROAS {ch.roas}x
                          </span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full border border-[#462c17] bg-[#f0eadf]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.round((ch.spend / 75000) * 100)}%`,
                              backgroundColor: ch.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
                  <h4 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#462c17]">
                    <AlertTriangle className="h-4 w-4 text-[#ff6a00]" />
                    {locale === 'vi'
                      ? 'Giám sát biến động chi phí (gold.cost_monitoring)'
                      : 'Spend Anomaly Monitor (gold.cost_monitoring)'}
                  </h4>
                  <div className="mt-3 space-y-2">
                    {MARKETING_PREVIEW_METRICS.costAlerts.map((item) => (
                      <div
                        key={item.game}
                        className="flex items-center justify-between rounded-xl border border-[#462c17]/20 bg-[#f7f4ef] px-3 py-2 text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#462c17]">{item.game}</p>
                          <p className="text-[11px] text-[#595554]">
                            {item.platform} · 7d Avg: {item.avg7d}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono font-bold text-[#462c17]">{item.spend}</p>
                          <span
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                              item.status.startsWith('SPIKE')
                                ? 'bg-[#fa4092]/20 text-[#6d1233]'
                                : item.status.startsWith('DROP')
                                  ? 'bg-[#edb23f]/25 text-[#683105]'
                                  : 'bg-[#00b67d]/20 text-[#00835a]'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {surface.id === 'behavior' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {BEHAVIOR_PREVIEW_METRICS.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border-2 border-[#462c17] bg-[#f9e7f7] p-3"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#6d1233]">
                      {kpi.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#462c17]">
                      {kpi.value}
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#00835a]">
                      {kpi.delta}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
                  <h4 className="font-display text-sm font-bold text-[#462c17]">
                    {locale === 'vi'
                      ? 'Phễu hành trình người chơi (4-Step Funnel)'
                      : 'Player Journey Funnel (4 Steps)'}
                  </h4>
                  <div className="mt-3 space-y-2.5">
                    {BEHAVIOR_PREVIEW_METRICS.funnel.map((step) => (
                      <div key={step.step} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-[#462c17]">
                          <span>{step.step}</span>
                          <span>
                            {step.count.toLocaleString()} ({step.pct}%)
                          </span>
                        </div>
                        <div className="h-3.5 overflow-hidden rounded-full border border-[#462c17] bg-[#f0eadf]">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${step.pct}%`, backgroundColor: step.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
                  <h4 className="font-display text-sm font-bold text-[#462c17]">
                    {locale === 'vi'
                      ? 'Doanh thu IAP & Ads theo Quốc gia (gold.user_daily)'
                      : 'IAP & Ad Monetization by Country (gold.user_daily)'}
                  </h4>
                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b-2 border-[#462c17]/20 text-[#595554]">
                          <th className="py-1.5">Country</th>
                          <th className="py-1.5">DAU</th>
                          <th className="py-1.5">IAP</th>
                          <th className="py-1.5">Ads</th>
                          <th className="py-1.5">ARPDAU</th>
                        </tr>
                      </thead>
                      <tbody>
                        {BEHAVIOR_PREVIEW_METRICS.monetization.map((row) => (
                          <tr key={row.country} className="border-b border-[#462c17]/10 font-medium">
                            <td className="py-2 font-bold text-[#462c17]">{row.country}</td>
                            <td className="py-2 font-mono">{row.dau}</td>
                            <td className="py-2 font-mono text-[#00835a]">{row.iapUsd}</td>
                            <td className="py-2 font-mono text-[#ff6a00]">{row.adUsd}</td>
                            <td className="py-2 font-mono font-bold text-[#6d1233]">{row.arpdau}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {surface.id === 'grafana' && (
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-3 rounded-2xl border-2 border-[#462c17] bg-white p-4">
                <h4 className="flex items-center gap-2 font-display text-sm font-bold text-[#462c17]">
                  <Activity className="h-4 w-4 text-[#00b67d]" />
                  {locale === 'vi'
                    ? 'Azure VM FinOps Nodes'
                    : 'Azure VM FinOps Nodes'}
                </h4>
                {GRAFANA_PREVIEW_METRICS.nodes.map((node) => (
                  <div
                    key={node.name}
                    className="rounded-xl border border-[#462c17]/25 bg-[#f7f4ef] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#462c17]">{node.name}</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          node.status === 'ONLINE'
                            ? 'bg-[#00b67d] text-white'
                            : 'bg-[#edb23f] text-[#462c17]'
                        }`}
                      >
                        {node.status}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-[#595554]">
                      Schedule: {node.schedule} · CPU: {node.cpu} · RAM: {node.ram}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border-2 border-[#462c17] bg-white p-4">
                <h4 className="font-display text-sm font-bold text-[#462c17]">
                  {locale === 'vi'
                    ? 'Trạng thái Docker Services & SLA'
                    : 'Docker Services & SLA Status'}
                </h4>
                <div className="mt-3 space-y-2">
                  {GRAFANA_PREVIEW_METRICS.containers.map((c) => (
                    <div
                      key={c.name}
                      className="flex items-center justify-between rounded-xl border border-[#462c17]/15 bg-[#fffaeb] px-3 py-2 text-xs"
                    >
                      <span className="font-mono font-semibold text-[#462c17]">{c.name}</span>
                      <span className="font-bold text-[#00835a]">
                        {c.state} · {c.uptime}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {surface.id === 'api' && (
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
                    className={`rounded-full border-2 border-[#462c17] px-3 py-1 font-mono text-xs font-bold transition ${
                      selectedEndpoint.id === ep.id
                        ? 'bg-[#6d1233] text-white'
                        : 'bg-white text-[#462c17] hover:bg-[#fffaeb]'
                    }`}
                  >
                    {ep.path}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border-2 border-[#462c17] bg-[#fffaeb] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="rounded-md bg-[#00b67d] px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                      {selectedEndpoint.method}
                    </span>
                    <span className="ml-2 font-mono text-sm font-bold text-[#462c17]">
                      {selectedEndpoint.path}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#6d1233]">
                    {selectedEndpoint.goldTable} (sort: {selectedEndpoint.dateColumn})
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#595554]">
                  {selectedEndpoint.description[locale]}
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                  <label className="flex items-center gap-2 rounded-xl border-2 border-[#462c17] bg-white px-3 py-1.5 text-xs">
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
                    className="rounded-xl border-2 border-[#462c17] bg-white px-3 py-1.5 text-xs text-[#462c17] outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleTestLiveApi}
                    disabled={liveStatus === 'loading'}
                    className="king-btn flex items-center justify-center gap-1.5 rounded-xl bg-[#ff6a00] px-4 py-1.5 text-xs font-extrabold text-white disabled:opacity-60"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {liveStatus === 'loading'
                      ? 'Calling...'
                      : locale === 'vi'
                        ? 'Test Live API'
                        : 'Test Live API'}
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border-2 border-[#462c17] bg-[#2a1a0d] text-[#fffaeb]">
                <div className="flex items-center justify-between border-b border-white/15 px-4 py-2 text-[11px] font-mono">
                  <span className="flex items-center gap-1.5 text-[#f5d346]">
                    <Terminal className="h-3.5 w-3.5" />
                    {liveResponse
                      ? liveStatus === 'ok'
                        ? 'LIVE RESPONSE (AWS Redshift via FastAPI)'
                        : 'LIVE CHECK RESULT'
                      : `GOLD SCHEMA SAMPLE RESPONSE (${selectedEndpoint.goldTable})`}
                  </span>
                  <span>limit=100 · SSL pool</span>
                </div>
                <pre className="max-h-64 overflow-auto p-4 font-mono text-xs leading-relaxed">
                  {liveResponse ?? JSON.stringify(selectedEndpoint.samplePayload, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function getSurfaceById(id: DashboardSurface['id']): DashboardSurface {
  return DASHBOARD_SURFACES.find((s) => s.id === id) ?? DASHBOARD_SURFACES[0];
}
