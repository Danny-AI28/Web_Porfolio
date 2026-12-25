import { useState } from 'react';
import { Check, ImagePlus, X } from 'lucide-react';
import type { Locale } from '../data/portfolioData';

export interface NewCustomEvidenceInput {
  title: string;
  category: string;
  caption: string;
  dataUrl: string;
}

interface AddCustomEvidenceFormProps {
  locale: Locale;
  onAdd: (input: NewCustomEvidenceInput) => void;
  onCancel: () => void;
}

export function AddCustomEvidenceForm({
  locale,
  onAdd,
  onCancel,
}: AddCustomEvidenceFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Khác');
  const [caption, setCaption] = useState('');
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleSelectFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^.]+$/, ''));
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!dataUrl) return;
    onAdd({
      title: title.trim() || fileName || (locale === 'vi' ? 'Minh chứng mới' : 'New Evidence'),
      category: category.trim() || (locale === 'vi' ? 'Khác' : 'Custom'),
      caption: caption.trim(),
      dataUrl,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 space-y-3 rounded-2xl border border-[#ff6a00]/40 bg-[#fffaeb] p-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-bold text-[#462c17]">
          {locale === 'vi' ? 'Tạo mục minh chứng mới' : 'Create New Evidence Card'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Cancel add evidence"
          className="rounded-full p-1 text-[#595554] hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={locale === 'vi' ? 'Tiêu đề minh chứng...' : 'Evidence title...'}
          className="rounded-xl border border-[#462c17]/20 bg-white px-3 py-2 text-xs text-[#462c17] outline-none sm:col-span-2"
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder={locale === 'vi' ? 'Nhóm (VD: Grafana, Redshift)' : 'Category'}
          className="rounded-xl border border-[#462c17]/20 bg-white px-3 py-2 text-xs text-[#462c17] outline-none"
        />
      </div>

      <input
        type="text"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        placeholder={locale === 'vi' ? 'Mô tả ngắn (tùy chọn)...' : 'Short description (optional)...'}
        className="w-full rounded-xl border border-[#462c17]/20 bg-white px-3 py-2 text-xs text-[#462c17] outline-none"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="king-btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#462c17]">
          <ImagePlus className="h-4 w-4 text-[#ff6a00]" />
          <span>
            {fileName
              ? fileName
              : locale === 'vi'
                ? 'Chọn file ảnh...'
                : 'Choose image file...'}
          </span>
          <input
            type="file"
            accept="image/*"
            aria-label="Choose custom evidence image"
            className="hidden"
            onChange={(e) => handleSelectFile(e.target.files?.[0])}
          />
        </label>

        <div className="flex items-center gap-2">
          {dataUrl && (
            <img
              src={dataUrl}
              alt="Preview"
              className="h-9 w-14 rounded-lg border border-[#462c17]/25 object-cover"
            />
          )}
          <button
            type="submit"
            disabled={!dataUrl}
            className="king-btn inline-flex items-center gap-1.5 rounded-full bg-[#00b67d] px-4 py-1.5 text-xs font-extrabold text-white disabled:opacity-45"
          >
            <Check className="h-3.5 w-3.5" />
            {locale === 'vi' ? 'Lưu minh chứng' : 'Save Evidence'}
          </button>
        </div>
      </div>
    </form>
  );
}
