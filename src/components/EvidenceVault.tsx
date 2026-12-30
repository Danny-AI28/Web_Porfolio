import { useMemo, useState } from 'react';
import {
  Camera,
  Check,
  CheckCircle2,
  ImagePlus,
  Plus,
  Trash2,
} from 'lucide-react';
import { EVIDENCE_SLOTS, type Locale } from '../data/portfolioData';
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

interface UnifiedEvidenceCard {
  id: string;
  isCustom: boolean;
  categoryLabel: string;
  titleLabel: string;
  captionLabel: string;
  previewSrc: string;
  note: string;
  updatedAt?: string;
  staticPathLabel: string;
}

const PAGE_SIZE = 6;

export function EvidenceVault({ locale }: EvidenceVaultProps) {
  const store = useMemo(() => createEvidenceStore(), []);
  const customStore = useMemo(() => createCustomEvidenceStore(), []);

  const [evidenceMap, setEvidenceMap] = useState<EvidenceMap>(() => store.getAll());
  const [customItems, setCustomItems] = useState<CustomEvidenceItem[]>(() => customStore.list());
  const [savedSlot, setSavedSlot] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);

  const allCards = useMemo<UnifiedEvidenceCard[]>(() => {
    const mappedCustom: UnifiedEvidenceCard[] = customItems.map((item) => ({
      id: item.id,
      isCustom: true,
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
        categoryLabel: slot.category[locale],
        titleLabel: slot.title[locale],
        captionLabel: slot.caption[locale],
        previewSrc: entry?.dataUrl ?? toStaticEvidenceUrl(slot.evidenceFile),
        note: entry?.note ?? '',
        updatedAt: entry?.updatedAt,
        staticPathLabel: toRepoEvidencePath(slot.evidenceFile),
      };
    });

    return [...mappedCustom, ...mappedBuiltIn];
  }, [customItems, evidenceMap, locale]);

  const pagination = useMemo(
    () => paginateItems(allCards, currentPage, PAGE_SIZE),
    [allCards, currentPage],
  );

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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#c2410c]">
              <Camera className="h-3.5 w-3.5 text-[#ff6a00]" />
              {locale === 'vi' ? 'Minh chứng hệ thống' : 'System Evidence'}
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#462c17]">
              {locale === 'vi'
                ? 'Minh chứng vận hành dự án'
                : 'Operations Evidence Gallery'}
            </h1>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#595554]">
              {locale === 'vi'
                ? 'Tổng hợp ảnh chụp thực tế hạ tầng, pipeline, data warehouse, BI và alerting. Nhấn vào từng ảnh để phóng to hoặc tạo thêm minh chứng mới.'
                : 'Gallery of production screenshots across infrastructure, pipelines, warehouse, BI, and alerting. Click any image to zoom or add new evidence.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ecfdf5] px-3 py-1.5 text-xs font-bold text-[#065f46]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {locale === 'vi'
                ? `${allCards.length} ảnh minh chứng`
                : `${allCards.length} screenshots`}
            </span>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="king-btn flex items-center gap-1.5 rounded-lg border-transparent bg-[#ff6a00] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#ea580c]"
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#faf8f5] px-4 py-2.5">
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

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pagination.items.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#462c17]/12 bg-white shadow-xs transition hover:border-[#462c17]/25"
            >
              <div>
                <div className="bg-[#f7f4ef]">
                  <EvidenceImage
                    src={card.previewSrc}
                    alt={card.titleLabel}
                    className="aspect-video w-full object-cover"
                    fallback={
                      <div className="flex aspect-video flex-col items-center justify-center p-3 text-center text-xs text-[#595554]">
                        <ImagePlus className="mb-1.5 h-6 w-6 text-[#ff6a00]" />
                        <span className="font-bold text-[#462c17]">
                          {locale === 'vi' ? 'Chưa tải ảnh gốc' : 'Upload original PNG'}
                        </span>
                        <span className="mt-1 font-mono text-[10px]">{card.staticPathLabel}</span>
                      </div>
                    }
                  />
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#ecfdf5] px-2 py-0.5 text-[10px] font-bold text-[#065f46]">
                      <CheckCircle2 className="h-3 w-3" />
                      {card.categoryLabel}
                    </span>
                    {card.updatedAt && (
                      <span className="font-mono text-[10px] font-semibold text-[#00835a]">
                        {card.updatedAt}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-sm font-bold leading-snug text-[#462c17]">
                    {card.titleLabel}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#595554]">{card.captionLabel}</p>

                  {card.note && (
                    <p className="mt-2 rounded-lg bg-[#fff7ed] px-2.5 py-1.5 text-[11px] font-medium text-[#9a3412]">
                      {card.note}
                    </p>
                  )}
                </div>
              </div>

              <details className="border-t border-[#462c17]/10 bg-[#faf8f5] px-4 py-2.5">
                <summary className="cursor-pointer text-[11px] font-bold text-[#595554] hover:text-[#462c17]">
                  {locale === 'vi' ? 'Ghi chú & thay ảnh' : 'Note & replace screenshot'}
                </summary>
                <div className="mt-2.5 space-y-2">
                  <input
                    type="text"
                    value={card.note}
                    onChange={(e) => handleNoteChange(card, e.target.value)}
                    placeholder={
                      locale === 'vi'
                        ? 'Ghi chú minh chứng (VD: Đã chạy xanh 7 ngày)...'
                        : 'Evidence note (e.g. 7 scheduled green runs)...'
                    }
                    className="w-full rounded-lg border border-[#462c17]/20 bg-white px-2.5 py-1.5 text-xs text-[#462c17] outline-none"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <label className="king-btn flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#462c17] hover:bg-[#fffaeb]">
                      {savedSlot === card.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00b67d]" />
                          {locale === 'vi' ? 'Đã lưu!' : 'Saved!'}
                        </>
                      ) : (
                        <>
                          <ImagePlus className="h-3.5 w-3.5 text-[#ff6a00]" />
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
                        className="cursor-pointer rounded-lg border border-[#462c17]/20 bg-white p-1.5 text-[#595554] hover:bg-[#f7f4ef]"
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

                  <p className="truncate font-mono text-[10px] text-[#595554]">
                    {card.staticPathLabel}
                  </p>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
