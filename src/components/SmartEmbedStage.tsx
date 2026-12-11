import { useMemo, useState } from 'react';
import {
  Camera,
  ExternalLink,
  Eye,
  KeyRound,
  Layers,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import {
  DASHBOARD_SURFACES,
  type DashboardSurface,
  type EmbedMode,
  type Locale,
} from '../data/portfolioData';
import { createEvidenceStore } from '../domain/evidenceStore';
import { formatCopyValue, getEmbedHint, getVm2EmbedGuide } from '../domain/surfaceEmbed';
import { CopyPillButton } from './CopyPillButton';
import { EvidenceImage } from './EvidenceImage';
import { SupersetEmbeddedFrame } from './SupersetEmbeddedFrame';
import { AirflowPreview } from './previews/AirflowPreview';
import { ApiExplorerPreview } from './previews/ApiExplorerPreview';
import { BehaviorPreview } from './previews/BehaviorPreview';
import { GrafanaPreview } from './previews/GrafanaPreview';
import { MarketingPreview } from './previews/MarketingPreview';

interface SmartEmbedStageProps {
  surface: DashboardSurface;
  locale: Locale;
}

export function SmartEmbedStage({ surface, locale }: SmartEmbedStageProps) {
  const [embedMode, setEmbedMode] = useState<EmbedMode>('interactive');
  const [iframeKey, setIframeKey] = useState(0);

  const evidenceStore = useMemo(() => createEvidenceStore(), []);
  const evidenceSrc = evidenceStore.resolveSrc(surface.id, surface.defaultEvidencePath);
  const vm2Guide = getVm2EmbedGuide(surface.id, locale);
  const embedHint = getEmbedHint(surface, embedMode, locale);

  return (
    <div className="king-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#462c17]/15 bg-[#fffaeb] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-3.5 w-3.5 rounded-full border border-[#462c17]/40"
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
          <div className="flex rounded-full border border-[#462c17]/25 bg-[#f0eadf] p-0.5">
            <button
              type="button"
              onClick={() => setEmbedMode('interactive')}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                embedMode === 'interactive'
                  ? 'bg-[#ff6a00] text-white shadow-sm'
                  : 'text-[#462c17] hover:bg-white/60'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Interactive Preview
            </button>
            <button
              type="button"
              onClick={() => setEmbedMode('iframe')}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                embedMode === 'iframe'
                  ? 'bg-[#00b67d] text-white shadow-sm'
                  : 'text-[#462c17] hover:bg-white/60'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Live Iframe
            </button>
            <button
              type="button"
              onClick={() => setEmbedMode('evidence')}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                embedMode === 'evidence'
                  ? 'bg-[#462c17] text-white shadow-sm'
                  : 'text-[#462c17] hover:bg-white/60'
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              {locale === 'vi' ? 'Minh chứng' : 'Evidence Snapshot'}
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
            className="king-btn flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#462c17] hover:bg-[#fffaeb]"
          >
            <span>{locale === 'vi' ? 'Mở trực tiếp' : 'Open Direct'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="space-y-2 border-b border-[#462c17]/15 bg-[#f7f4ef] px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[#595554]">{surface.summary[locale]}</p>
          <div className="flex flex-wrap gap-1.5">
            {surface.goldTables.map((tbl) => (
              <span
                key={tbl}
                className="rounded-md border border-[#462c17]/20 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#462c17]"
              >
                {tbl}
              </span>
            ))}
          </div>
        </div>

        {surface.credentials && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#462c17]/25 bg-[#fffcf9] px-3 py-2">
            <div className="flex items-center gap-2 text-[#462c17]">
              <KeyRound className="h-4 w-4 shrink-0 text-[#ff6a00]" />
              <span className="font-semibold">{surface.credentials.note[locale]}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyPillButton
                label={formatCopyValue('username', surface.credentials.username, locale)}
                value={surface.credentials.username}
              />
              <CopyPillButton
                label={formatCopyValue('password', surface.credentials.password, locale)}
                value={surface.credentials.password}
              />
            </div>
          </div>
        )}
      </div>

      {embedMode === 'iframe' && (
        <div className="space-y-3 bg-white p-4">
          {surface.supersetEmbed ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#00b67d]/50 bg-[#ecfdf5] px-3.5 py-2 text-xs text-[#065f46]">
                <span className="font-semibold">{embedHint}</span>
                <span className="font-mono text-[11px]">
                  UUID: {surface.supersetEmbed.dashboardId}
                </span>
              </div>
              <SupersetEmbeddedFrame
                key={`${surface.id}-${iframeKey}`}
                config={surface.supersetEmbed}
                locale={locale}
              />
            </>
          ) : (
            <>
              <div className="flex items-start gap-2.5 rounded-xl border border-[#d97706]/40 bg-[#fffbeb] px-3.5 py-2.5 text-xs text-[#462c17]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#ff6a00]" />
                <div className="w-full space-y-2">
                  <p className="font-semibold">{embedHint}</p>
                  {vm2Guide && (
                    <div className="rounded-xl border border-[#462c17]/25 bg-[#2a1a0d] p-3 text-[#fffaeb]">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#ff6a00]">{vm2Guide.title}</span>
                        <CopyPillButton
                          label={locale === 'vi' ? 'Copy lệnh' : 'Copy snippet'}
                          value={vm2Guide.commands}
                          className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white hover:bg-white/25"
                        />
                      </div>
                      <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed">
                        {vm2Guide.commands}
                      </pre>
                    </div>
                  )}
                  <p className="font-mono text-[11px] text-[#595554]">URL: {surface.url}</p>
                </div>
              </div>

              <div className="h-[560px] overflow-hidden rounded-2xl border border-[#462c17]/25 bg-[#f7f4ef]">
                <iframe
                  key={`${surface.id}-${iframeKey}`}
                  src={surface.url}
                  title={surface.title[locale]}
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </>
          )}
        </div>
      )}

      {embedMode === 'evidence' && (
        <div className="space-y-3 bg-[#fffcf9] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#462c17]/20 bg-[#fffaeb] px-3.5 py-2 text-xs text-[#462c17]">
            <span>{embedHint}</span>
            <span className="font-mono font-bold text-[#462c17]">
              public{surface.defaultEvidencePath}
            </span>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#462c17]/25 bg-[#f7f4ef]">
            <EvidenceImage
              src={evidenceSrc}
              alt={`${surface.title[locale]} Evidence`}
              className="max-h-[480px] w-full object-contain"
              fallback={
                <div className="flex h-64 flex-col items-center justify-center p-6 text-center text-xs text-[#595554]">
                  <Camera className="mb-2 h-8 w-8 text-[#ff6a00]" />
                  <p className="font-bold text-[#462c17]">
                    {locale === 'vi'
                      ? `Chưa có ảnh minh chứng cho ${surface.title[locale]}`
                      : `No evidence screenshot uploaded yet for ${surface.title[locale]}`}
                  </p>
                  <p className="mt-1">
                    {locale === 'vi'
                      ? 'Chuyển sang tab "Minh chứng" trên thanh điều hướng để tải ảnh lên hoặc lưu vào '
                      : 'Switch to the "Evidence" tab in the top navigation to upload a screenshot or save to '}
                    <code className="font-mono font-bold">public{surface.defaultEvidencePath}</code>
                  </p>
                </div>
              }
            />
          </div>
        </div>
      )}

      {embedMode === 'interactive' && (
        <div className="bg-[#fffcf9] p-4 sm:p-5">
          {surface.id === 'marketing' && <MarketingPreview locale={locale} />}
          {surface.id === 'behavior' && <BehaviorPreview locale={locale} />}
          {surface.id === 'airflow' && <AirflowPreview />}
          {surface.id === 'grafana' && <GrafanaPreview locale={locale} />}
          {surface.id === 'api' && <ApiExplorerPreview locale={locale} />}
        </div>
      )}
    </div>
  );
}

export function getSurfaceById(id: DashboardSurface['id']): DashboardSurface {
  return DASHBOARD_SURFACES.find((s) => s.id === id) ?? DASHBOARD_SURFACES[0];
}
