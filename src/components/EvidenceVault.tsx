import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  Check,
  CheckCircle2,
  ImagePlus,
  Plus,
  Trash2,
} from 'lucide-react';
import { EVIDENCE_SLOTS, type EvidenceStatus, type Locale } from '../data/portfolioData';
import {
  createCustomEvidenceStore,
  type CustomEvidenceItem,
} from '../domain/customEvidenceStore';
import { createEvidenceStore, type EvidenceMap } from '../domain/evidenceStore';
import { paginateItems } from '../domain/pagination';
import { toRepoEvidencePath, toStaticEvidenceUrl } from '../domain/surfaceEmbed';
import { AddCustomEvidenceForm, type NewCustomEvidenceInput } from './AddCustomEvidenceForm';
import { EvidenceImage } from './EvidenceImage';
import { NumberPagination } from './NumberPagination';

interface EvidenceVaultProps {
  locale: Locale;
}

type EvidenceFilter = 'all' | EvidenceStatus;

interface UnifiedEvidenceCard {
  id: string;
  isCustom: boolean;
  status: EvidenceStatus;
  categoryLabel: string;
  titleLabel: string;
  captionLabel: string;
  missingNoteLabel?: string;
  previewSrc: string;
  note: string;
  updatedAt?: string;
  staticPathLabel: string;
}

const PAGE_SIZE = 3;

export function EvidenceVault({ locale }: EvidenceVaultProps) {
  const store = useMemo(() => createEvidenceStore(), []);
  const customStore = useMemo(() => createCustomEvidenceStore(), []);

  const [evidenceMap, setEvidenceMap] = useState<EvidenceMap>(() => store.getAll());
  const [customItems, setCustomItems] = useState<CustomEvidenceItem[]>(() => customStore.list());
  const [savedSlot, setSavedSlot] = useState<string | null>(null);
  const [filter, setFilter] = useState<EvidenceFilter>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);

  const allCards = useMemo<UnifiedEvidenceCard[]>(() => {
    const mappedCustom: UnifiedEvidenceCard[] = customItems.map((item) => ({
      id: item.id,
      isCustom: true,
      status: 'collected',
      categoryLabel: item.category,
      titleLabel: item.title,
      captionLabel: item.caption || (locale === 'vi' ? 'Minh chứng bổ sung' : 'Custom evidence'),
      previewSrc: item.dataUrl,
      note: item.note ?? '',
      updatedAt: item.updatedAt,
      staticPathLabel: 'Browser Storage (Custom)',
    }));

    const mappedBuiltIn: UnifiedEvidenceCard[] = EVIDENCE_SLOTS.map((slot) => {
      const entry = evidenceMap[slot.id];
      return {
        id: slot.id,
        isCustom: false,
        status: slot.status,
        categoryLabel: slot.category[locale],
        titleLabel: slot.title[locale],
        captionLabel: slot.caption[locale],
        missingNoteLabel: slot.missingNote?.[locale],
        previewSrc: entry?.dataUrl ?? toStaticEvidenceUrl(slot.evidenceFile),
        note: entry?.note ?? '',
        updatedAt: entry?.updatedAt,
        staticPathLabel: toRepoEvidencePath(slot.evidenceFile),
      };
    });

    return [...mappedCustom, ...mappedBuiltIn];
  }, [customItems, evidenceMap, locale]);

  const collectedCount = allCards.filter((c) => c.status === 'collected').length;
  const missingCount = allCards.filter((c) => c.status === 'missing').length;

  const filteredCards = useMemo(
    () => (filter === 'all' ? allCards : allCards.filter((c) => c.status === filter)),
    [allCards, filter],
  );

  const pagination = useMemo(
    () => paginateItems(filteredCards, currentPage, PAGE_SIZE),
    [filteredCards, currentPage],
  );

  const handleFilterChange = (next: EvidenceFilter) => {
    setFilter(next);
    setCurrentPage(1);
  };

  const handleCreateCustom = (input: NewCustomEvidenceInput) => {
    customStore.add({
      id: `custom-${Date.now()}`,
      title: input.title,
      category: input.category,
      caption: input.caption,
      dataUrl: input.dataUrl,
      updatedAt: new Date().toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US'),
    });
    setCustomItems(customStore.list());
    setShowAddForm(false);
    setFilter('all');
    setCurrentPage(1);
  };

  const handleFileUpload = (card: UnifiedEvidenceCard, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const updatedAt = new Date().toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US');
      if (card.isCustom) {
        setCustomItems(customStore.replaceImage(card.id, reader.result, updatedAt));
      } else {
        setEvidenceMap(store.save(card.id, { dataUrl: reader.result, updatedAt }));
      }
      setSavedSlot(card.id);
      setTimeout(() => setSavedSlot(null), 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleNoteChange = (card: UnifiedEvidenceCard, note: string) => {
    if (card.isCustom) {
      setCustomItems(customStore.updateNote(card.id, note));
    } else {
      setEvidenceMap(store.save(card.id, { note }));
    }
  };

  const handleClearCard = (card: UnifiedEvidenceCard) => {
    if (card.isCustom) {
      setCustomItems(customStore.remove(card.id));
    } else {
      setEvidenceMap(store.remove(card.id));
    }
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
                ? 'Tách riêng các minh chứng đã chụp với danh sách còn thiếu theo đề bài Super Hard. Bạn cũng có thể tạo thêm mục minh chứng mới để tải các hình ảnh khác lên.'
                : 'Separates collected screenshots from remaining Super Hard checklist items. You can also create new custom evidence cards to upload additional screenshots.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                filter === 'all'
                  ? 'border-[#462c17] bg-[#ff6a00] text-white'
                  : 'border-[#462c17]/20 bg-[#f7f4ef] text-[#462c17]'
              }`}
            >
              {locale === 'vi' ? `Tất cả (${allCards.length})` : `All (${allCards.length})`}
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

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="king-btn flex items-center gap-1.5 rounded-full bg-[#ff6a00] px-3.5 py-1.5 text-xs font-extrabold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              {locale === 'vi' ? 'Thêm minh chứng mới' : 'Add New Evidence'}
            </button>
          </div>
        </div>

        {showAddForm && (
          <AddCustomEvidenceForm
            locale={locale}
            onAdd={handleCreateCustom}
            onCancel={() => setShowAddForm(false)}
          />
        )}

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
          {pagination.items.map((card) => {
            const isMissing = card.status === 'missing';

            return (
              <div
                key={card.id}
                className="flex flex-col justify-between rounded-2xl border border-[#462c17]/20 bg-[#fffcf9] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                        isMissing
                          ? 'border border-[#d97706]/35 bg-[#fffbeb] text-[#b45309]'
                          : 'border border-[#00b67d]/35 bg-[#ecfdf5] text-[#065f46]'
                      }`}
                    >
                      {isMissing ? (
                        <AlertTriangle className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {card.categoryLabel}
                    </span>
                    {card.updatedAt && (
                      <span className="font-mono text-[10px] font-bold text-[#00835a]">
                        {card.updatedAt}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-sm font-bold text-[#462c17]">
                    {card.titleLabel}
                  </h3>
                  <p className="mt-1 text-xs text-[#595554]">{card.captionLabel}</p>

                  {card.missingNoteLabel && (
                    <div className="mt-2 rounded-lg border border-[#d97706]/25 bg-[#fffbeb] px-2.5 py-1.5 text-[11px] text-[#92400e]">
                      {card.missingNoteLabel}
                    </div>
                  )}

                  <div className="mt-3 overflow-hidden rounded-xl border border-dashed border-[#462c17]/30 bg-[#f7f4ef]">
                    <EvidenceImage
                      src={card.previewSrc}
                      alt={card.titleLabel}
                      className="h-40 w-full object-cover"
                      fallback={
                        <div className="flex h-40 flex-col items-center justify-center p-3 text-center text-xs text-[#595554]">
                          <ImagePlus className="mb-1.5 h-6 w-6 text-[#ff6a00]" />
                          <span className="font-bold text-[#462c17]">
                            {locale === 'vi' ? 'Chưa tải ảnh gốc' : 'Upload original PNG'}
                          </span>
                          <span className="mt-1 font-mono text-[10px]">{card.staticPathLabel}</span>
                        </div>
                      }
                    />
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={card.note}
                    onChange={(e) => handleNoteChange(card, e.target.value)}
                    placeholder={
                      locale === 'vi'
                        ? 'Ghi chú minh chứng (VD: Đã chạy xanh 7 ngày)...'
                        : 'Evidence note (e.g. 7 scheduled green runs)...'
                    }
                    className="w-full rounded-xl border border-[#462c17]/20 bg-white px-2.5 py-1.5 text-xs text-[#462c17] outline-none"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <label className="king-btn flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ff6a00] px-3 py-1.5 text-xs font-extrabold text-white">
                      {savedSlot === card.id ? (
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
                        onChange={(e) => handleFileUpload(card, e.target.files?.[0])}
                      />
                    </label>

                    {(card.isCustom || evidenceMap[card.id]?.dataUrl || evidenceMap[card.id]?.note) && (
                      <button
                        type="button"
                        onClick={() => handleClearCard(card)}
                        className="rounded-full border border-[#462c17]/30 bg-white p-1.5 text-[#595554] hover:bg-[#f7f4ef]"
                        title={
                          card.isCustom
                            ? locale === 'vi'
                              ? 'Xóa mục minh chứng này'
                              : 'Delete custom card'
                            : locale === 'vi'
                              ? 'Xóa dữ liệu tạm'
                              : 'Clear saved slot'
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <p className="font-mono text-[10px] text-[#595554]">{card.staticPathLabel}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
