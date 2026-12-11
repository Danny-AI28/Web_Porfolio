import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NumberPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
}

export function NumberPagination({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = 'Pagination',
}: NumberPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav aria-label={ariaLabel} className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage <= 1}
        aria-label="Previous page"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#462c17]/25 bg-white text-[#462c17] transition hover:bg-[#fffaeb] disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((page) => {
        const active = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={active ? 'page' : undefined}
            className={`flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 font-mono text-xs font-bold transition ${
              active
                ? 'border-[#462c17] bg-[#ff6a00] text-white shadow-sm'
                : 'border-[#462c17]/20 bg-white text-[#462c17] hover:bg-[#fffaeb]'
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage >= totalPages}
        aria-label="Next page"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#462c17]/25 bg-white text-[#462c17] transition hover:bg-[#fffaeb] disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
