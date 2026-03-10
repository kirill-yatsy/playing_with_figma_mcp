import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number; // 0-indexed
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPageNumbers = (): number[] => {
    const maxVisible = 5;
    let start = Math.max(0, page - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages - 1, start + maxVisible - 1);
    start = Math.max(0, end - maxVisible + 1);

    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 0}
        className="text-[#333] disabled:opacity-30 hover:text-primary transition-colors"
        aria-label="Предыдущая страница"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex gap-2">
        {getPageNumbers().map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`w-[30px] h-[30px] rounded-[4px] font-cairo text-[14px] leading-none transition-colors shadow-[0px_4px_12px_0px_rgba(0,0,0,0.08)] ${
              p === page
                ? 'bg-[#797fea] text-white'
                : 'border border-[#ececeb] text-[#b2b3b9] hover:bg-gray-50'
            }`}
          >
            {p + 1}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages - 1}
        className="text-[#333] disabled:opacity-30 hover:text-primary transition-colors"
        aria-label="Следующая страница"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
