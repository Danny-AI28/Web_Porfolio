import { useMemo, useState } from 'react';
import { AlertTriangle, Camera, Check, CheckCircle2, ImagePlus, Trash2 } from 'lucide-react';
import { EVIDENCE_SLOTS, type EvidenceStatus, type Locale } from '../data/portfolioData';
import { paginateItems } from '../domain/pagination';
import { createEvidenceStore, type EvidenceMap } from '../domain/evidenceStore';
import { toRepoEvidencePath, toStaticEvidenceUrl } from '../domain/surfaceEmbed';
import { EvidenceImage } from './EvidenceImage';
import { NumberPagination } from './NumberPagination';

interface EvidenceVaultProps {
  locale: Locale;
}

type EvidenceFilter = 'all' | EvidenceStatus;

const PAGE_SIZE = 3;

export function EvidenceVault({ locale }: EvidenceVaultProps) {
  const store = useMemo(() => createEvidenceStore(), []);
  const [evidenceMap, setEvidenceMap] = useState<EvidenceMap>(() => store.getAll());
  const [savedSlot, setSavedSlot] = useState<string | null>(null);
  const [filter, setFilter] = useState<EvidenceFilter>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const collectedCount = EVIDENCE_SLOTS.filter((s) => s.status === 'collected').length;
  const missingCount = EVIDENCE_SLOTS.filter((s) => s.status === 'missing').length;

  const filteredSlots = useMemo(
    () =>
      filter === 'all' ? EVIDENCE_SLOTS : EVIDENCE_SLOTS.filter((slot) => slot.status === filter),
    [filter],
  );

  const pagination = useMemo(
    () => paginateItems(filteredSlots, currentPage, PAGE_SIZE),
    [filteredSlots, currentPage],
  );

  const handleFilterChange = (next: EvidenceFilter) => {
    setFilter(next);
    setCurrentPage(1);
  };

  const handleFileUpload = (slotId: string, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const next = store.save(slotId, {
        dataUrl: reader.result,
        updatedAt: new Date().toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US'),
      });
      setEvidenceMap(next);
      setSavedSlot(slotId);
      setTimeout(() => setSavedSlot(null), 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleNoteChange = (slotId: string, note: string) => {
    setEvidenceMap(store.save(slotId, { note }));
  };

  const handleClearSlot = (slotId: string) => {
    setEvidenceMap(store.remove(slotId));
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <div className="king-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#462c17]/15 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#462c17]/20 bg-[#fffaeb] px-3 py-0.5 text-xs font-bold text-[#462c17]">
              <Camera className="h-3.5 w-3.5 text-[#ff6a00]" />
              {locale === 'vi'
                ? 'Kiểm kê Minh chứng theo Rubric Super Hard'
                : 'Evidence Inventory vs Super Hard Rubric'}
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#462c17]">
              {locale === 'vi'
                ? 'Minh chứng vận hành (Đã có & Còn thiếu)'
                : 'Operations Evidence Vault (Collected & Missing)'}
            </h1>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#595554]">
              {locale === 'vi'
                ? 'Tách riêng các minh chứng bạn đã chụp (Redshift, Airflow list, Actions, Grafana Node Exporter, Azure VM, Docker ps) với danh sách còn thiếu theo đề bài Super Hard để bạn bổ sung trước khi tắt VM.'
                : 'Separates collected screenshots from remaining Big Project 2 Super Hard checklist items so you can upload crisp PNGs before shutting down Azure VMs.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                filter === 'all'
                  ? 'border-[#462c17] bg-[#ff6a00] text-white'
                  : 'border-[#462c17]/20 bg-[#f7f4ef] text-[#462c17]'
              }`}
            >
              {locale === 'vi' ? `Tất cả (${EVIDENCE_SLOTS.length})` : `All (${EVIDENCE_SLOTS.length})`}
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange('collected')}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                filter === 'collected'
                  ? 'border-[#462c17] bg-[#00b67d] text-white'
                  : 'border-[#00b67d]/35 bg-[#ecfdf5] text-[#065f46]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {locale === 'vi' ? `Đã có (${collectedCount})` : `Collected (${collectedCount})`}
            </button>
            <button
              type="button"
              onClick={() => handleFilterChange('missing')}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                filter === 'missing'
                  ? 'border-[#462c17] bg-[#d97706] text-white'
                  : 'border-[#d97706]/35 bg-[#fffbeb] text-[#92400e]'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              {locale === 'vi' ? `Còn thiếu (${missingCount})` : `Missing (${missingCount})`}
            </button>
          </div>
        </div>

        {/* Pagination Toolbar inside Frame */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#462c17]/10 bg-[#f7f4ef] px-4 py-2.5">
          <NumberPagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setCurrentPage}
            ariaLabel="Evidence pagination"
          />
          <span className="font-mono text-xs font-semibold text-[#595554]">
            {locale === 'vi' ? 'Trang' : 'Page'} {pagination.currentPage} / {pagination.totalPages}
          </span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {pagination.items.map((slot) => {
            const entry = evidenceMap[slot.id];
            const previewSrc = entry?.dataUrl ?? toStaticEvidenceUrl(slot.evidenceFile);
            const repoPath = toRepoEvidencePath(slot.evidenceFile);
            const isMissing = slot.status === 'missing';

            return (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border border-[#462c17]/20 bg-[#fffcf9] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        isMissing
                          ? 'bg-[#fffbeb] text-[#b45309] border border-[#d97706]/35'
                          : 'bg-[#ecfdf5] text-[#065f46] border border-[#00b67d]/35'
                      }`}
                    >
                      {isMissing ? (
                        <AlertTriangle className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {slot.category[locale]}
                    </span>
                    {entry?.updatedAt && (
                      <span className="font-mono text-[10px] font-bold text-[#00835a]">
                        {entry.updatedAt}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-sm font-bold text-[#462c17]">
                    {slot.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-[#595554]">{slot.caption[locale]}</p>

                  {slot.missingNote && (
                    <div className="mt-2 rounded-lg border border-[#d97706]/25 bg-[#fffbeb] px-2.5 py-1.5 text-[11px] text-[#92400e]">
                      {slot.missingNote[locale]}
                    </div>
                  )}

                  <div className="mt-3 overflow-hidden rounded-xl border border-dashed border-[#462c17]/30 bg-[#f7f4ef]">
                    <EvidenceImage
                      src={previewSrc}
                      alt={slot.title[locale]}
                      className="h-40 w-full object-cover"
                      fallback={
                        <div className="flex h-40 flex-col items-center justify-center p-3 text-center text-xs text-[#595554]">
                          <ImagePlus className="mb-1.5 h-6 w-6 text-[#ff6a00]" />
                          <span className="font-bold text-[#462c17]">
                            {locale === 'vi' ? 'Chưa tải ảnh gốc' : 'Upload original PNG'}
                          </span>
                          <span className="mt-1 font-mono text-[10px]">{repoPath}</span>
                        </div>
                      }
                    />
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={entry?.note ?? ''}
                    onChange={(e) => handleNoteChange(slot.id, e.target.value)}
                    placeholder={
                      locale === 'vi'
                        ? 'Ghi chú minh chứng (VD: Đã chạy xanh 7 ngày)...'
                        : 'Evidence note (e.g. 7 scheduled green runs)...'
                    }
                    className="w-full rounded-xl border border-[#462c17]/20 bg-white px-2.5 py-1.5 text-xs text-[#462c17] outline-none"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <label className="king-btn flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ff6a00] px-3 py-1.5 text-xs font-extrabold text-white">
                      {savedSlot === slot.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          {locale === 'vi' ? 'Đã lưu!' : 'Saved!'}
                        </>
                      ) : (
                        <>
                          <ImagePlus className="h-3.5 w-3.5" />
                          {locale === 'vi' ? 'Tải ảnh minh chứng' : 'Upload Screenshot'}
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(slot.id, e.target.files?.[0])}
                      />
                    </label>

                    {(entry?.dataUrl || entry?.note) && (
                      <button
                        type="button"
                        onClick={() => handleClearSlot(slot.id)}
                        className="rounded-full border border-[#462c17]/30 bg-white p-1.5 text-[#595554] hover:bg-[#f7f4ef]"
                        title={locale === 'vi' ? 'Xóa dữ liệu tạm' : 'Clear saved slot'}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <p className="font-mono text-[10px] text-[#595554]">Static path: {repoPath}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
