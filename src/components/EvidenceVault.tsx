import { useMemo, useState } from 'react';
import { Camera, Check, ImagePlus, Trash2 } from 'lucide-react';
import { EVIDENCE_SLOTS, type Locale } from '../data/portfolioData';
import { createEvidenceStore, type EvidenceMap } from '../domain/evidenceStore';
import { toStaticEvidenceUrl } from '../domain/surfaceEmbed';

interface EvidenceVaultProps {
  locale: Locale;
}

export function EvidenceVault({ locale }: EvidenceVaultProps) {
  const store = useMemo(() => createEvidenceStore(), []);
  const [evidenceMap, setEvidenceMap] = useState<EvidenceMap>(() => store.getAll());
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [savedSlot, setSavedSlot] = useState<string | null>(null);

  const handleFileUpload = (slotId: string, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const next = store.save(slotId, {
        dataUrl: reader.result,
        note: notes[slotId] ?? evidenceMap[slotId]?.note,
        updatedAt: new Date().toLocaleDateString('vi-VN'),
      });
      setEvidenceMap(next);
      setSavedSlot(slotId);
      setTimeout(() => setSavedSlot(null), 2000);
    };
    reader.readAsDataURL(file);
  };

  const handleClearSlot = (slotId: string) => {
    setEvidenceMap(store.remove(slotId));
  };

  return (
    <section id="evidence" className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
      <div className="king-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#462c17]/15 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#462c17] bg-[#f5d346] px-3 py-0.5 text-xs font-extrabold text-[#462c17]">
              <Camera className="h-3.5 w-3.5" />
              {locale === 'vi'
                ? 'Minh chứng vận hành (Chế độ lưu trữ khi tắt VM)'
                : 'Operations Evidence Vault (Post-VM Shutdown Archive)'}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#462c17]">
              {locale === 'vi'
                ? 'Khu vực cập nhật Ảnh chụp & Minh chứng hệ thống'
                : 'System Screenshots & Evidence Archive'}
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#595554]">
              {locale === 'vi'
                ? 'Khi bạn tắt Azure VM để tiết kiệm chi phí, nhà tuyển dụng vẫn xem được ảnh chụp thật tại đây. Tải ảnh trực tiếp trên trình duyệt để xem ngay hoặc lưu file PNG vào public/evidence/ để dùng vĩnh viễn khi deploy.'
                : 'When Azure VMs are shut down to save cost, reviewers can still inspect real screenshots here. Upload images directly in the browser or place static PNG files into public/evidence/ for permanent deployment.'}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {EVIDENCE_SLOTS.map((slot) => {
            const entry = evidenceMap[slot.id];
            const previewSrc = entry?.dataUrl ?? toStaticEvidenceUrl(slot.expectedFile);

            return (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#462c17] bg-[#fffcf9] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full border border-[#462c17] px-2.5 py-0.5 text-[10px] font-extrabold text-[#462c17]"
                      style={{ backgroundColor: slot.accentColor }}
                    >
                      {slot.id.toUpperCase()}
                    </span>
                    {entry?.updatedAt && (
                      <span className="font-mono text-[10px] font-bold text-[#00835a]">
                        {entry.updatedAt}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-[#462c17]">
                    {slot.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-[#595554]">{slot.caption[locale]}</p>

                  <div className="mt-3 overflow-hidden rounded-xl border-2 border-dashed border-[#462c17]/35 bg-[#f7f4ef]">
                    <img
                      src={previewSrc}
                      alt={slot.title[locale]}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const placeholder = e.currentTarget.nextElementSibling as HTMLElement | null;
                        if (placeholder) placeholder.style.display = 'flex';
                      }}
                      className="h-40 w-full object-cover"
                    />
                    <div className="hidden h-40 flex-col items-center justify-center p-3 text-center text-xs text-[#595554]">
                      <ImagePlus className="mb-1.5 h-6 w-6 text-[#ff6a00]" />
                      <span className="font-bold text-[#462c17]">
                        {locale === 'vi' ? 'Chưa có ảnh minh chứng' : 'No screenshot uploaded yet'}
                      </span>
                      <span className="mt-1 font-mono text-[10px]">{slot.expectedFile}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    value={notes[slot.id] ?? entry?.note ?? ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNotes((prev) => ({ ...prev, [slot.id]: val }));
                      if (entry) {
                        setEvidenceMap(store.save(slot.id, { ...entry, note: val }));
                      }
                    }}
                    placeholder={
                      locale === 'vi'
                        ? 'Ghi chú minh chứng (VD: Chạy xanh lúc 07:10)...'
                        : 'Evidence note (e.g. Green run at 07:10)...'
                    }
                    className="w-full rounded-xl border border-[#462c17]/30 bg-white px-2.5 py-1.5 text-xs text-[#462c17] outline-none"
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

                    {entry && (
                      <button
                        type="button"
                        onClick={() => handleClearSlot(slot.id)}
                        className="rounded-full border-2 border-[#462c17] bg-white p-1.5 text-[#6d1233] hover:bg-[#f9e7f7]"
                        title={locale === 'vi' ? 'Xóa ảnh tạm' : 'Clear uploaded image'}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <p className="font-mono text-[10px] text-[#595554]">
                    Static path: {slot.expectedFile}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
