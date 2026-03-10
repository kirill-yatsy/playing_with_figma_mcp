import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Search,
  RefreshCw,
  Plus,
  LogOut,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  MoreHorizontal,
} from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { useProductsStore } from '../stores/productsStore';
import { getProducts } from '../api/products';
import { AddProductModal } from '../components/AddProductModal';
import { Pagination } from '../components/Pagination';
import { Checkbox } from '../components/Checkbox';
import type { Product, SortColumn, SortDirection } from '../types';

const LIMIT = 20;

function formatPrice(price: number): { integer: string; decimal: string } {
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
  const parts = formatted.split(',');
  return { integer: parts[0] ?? formatted, decimal: parts[1] ?? '00' };
}

interface SortIconProps {
  column: SortColumn;
  sortColumn: SortColumn | null;
  sortDirection: SortDirection;
}

function SortIcon({ column, sortColumn, sortDirection }: SortIconProps) {
  if (sortColumn !== column)
    return <ChevronsUpDown size={14} className="ml-1 opacity-40 shrink-0" />;
  return sortDirection === 'asc' ? (
    <ChevronUp size={14} className="ml-1 shrink-0" />
  ) : (
    <ChevronDown size={14} className="ml-1 shrink-0" />
  );
}

interface ProductRowProps {
  product: Product;
  selected: boolean;
  onToggle: (id: number) => void;
}

function ProductRow({ product, selected, onToggle }: ProductRowProps) {
  const isLowRating = product.rating < 3;
  const { integer, decimal } = formatPrice(product.price);

  return (
    <div
      className={`relative flex items-center px-[18px] h-[71px] border-b border-[#e2e2e2] transition-colors ${
        selected ? 'bg-[#f0f2ff]' : 'hover:bg-[#fafafa]'
      }`}
    >
      {/* Left selection stripe */}
      {selected && (
        <div className="absolute left-0 top-px bottom-px w-[3px] bg-[#3c538e] rounded-r-sm" />
      )}
      {/* Name */}
      <div className="flex gap-[18px] items-center flex-[2] min-w-0">
        <Checkbox checked={selected} onChange={() => onToggle(product.id)} />
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-[48px] h-[48px] rounded-[8px] border border-[#ececeb] object-cover shrink-0 bg-[#c4c4c4]"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect width='48' height='48' fill='%23c4c4c4'/%3E%3C/svg%3E";
          }}
        />
        <div className="flex flex-col gap-[4px] min-w-0">
          <p className="font-cairo font-bold text-[15px] text-[#161919] leading-tight truncate" title={product.title}>
            {product.title}
          </p>
          <p className="font-cairo text-[13px] text-[#b2b3b9] leading-tight truncate capitalize">
            {product.category}
          </p>
        </div>
      </div>

      {/* Vendor */}
      <p className="font-['Open_Sans'] font-bold text-[15px] text-black text-center flex-1 min-w-0 truncate px-2" title={product.brand}>
        {product.brand ?? '—'}
      </p>

      {/* SKU */}
      <p className="font-['Open_Sans'] text-[15px] text-black text-center flex-1 min-w-0 truncate px-2" title={product.sku}>
        {product.sku ?? '—'}
      </p>

      {/* Rating */}
      <p className={`font-['Open_Sans'] text-[15px] text-center flex-1 min-w-0 font-medium ${isLowRating ? 'text-[#f11010]' : 'text-black'}`}>
        {product.rating.toFixed(1)}/5
      </p>

      {/* Price */}
      <p className="font-['Roboto_Mono'] text-[15px] text-center flex-1 min-w-0">
        <span className="text-[#222]">{integer}</span>
        <span className="text-[#999]">,{decimal}</span>
      </p>

      {/* Actions */}
      <div className="flex gap-[32px] items-center justify-end flex-1">
        <button
          className="bg-[#242edb] w-[52px] h-[27px] rounded-full flex items-center justify-center text-white hover:bg-[#1e27c0] transition-colors"
          title="Добавить"
        >
          <Plus size={15} />
        </button>
        <button
          className="w-[32px] h-[32px] flex items-center justify-center rounded-full border border-[#c8c9ce] text-[#6b6c72] hover:border-[#999] hover:text-[#333] transition-colors shrink-0"
          title="Действия"
        >
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const { sortColumn, sortDirection, setSorting, page, setPage } = useProductsStore();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['products', page, sortColumn, sortDirection, search],
    queryFn: () => getProducts({ page, search, sortColumn, sortDirection }),
  });

  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0;

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      setSearch(value);
      setPage(0);
    }, 400);
  };

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      setSorting(column, sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSorting(column, 'asc');
    }
    setPage(0);
  };

  const toggleItem = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const currentIds = data?.products.map((p) => p.id) ?? [];
  const allSelected = currentIds.length > 0 && currentIds.every((id) => selectedIds.has(id));
  const someSelected = currentIds.some((id) => selectedIds.has(id));

  const toggleAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        currentIds.forEach((id) => next.delete(id));
      } else {
        currentIds.forEach((id) => next.add(id));
      }
      return next;
    });
  };

  const handleLogout = () => {
    logout();
    void navigate('/login');
  };

  const startItem = data ? page * LIMIT + 1 : 0;
  const endItem = data ? Math.min((page + 1) * LIMIT, data.total) : 0;

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      {/* Navigation Bar */}
      <div className="px-5 pt-5">
        <div className="bg-white rounded-[10px] h-[105px] flex items-center gap-4 px-[30px]">
          <h1 className="font-cairo font-bold text-[24px] text-[#202020] whitespace-nowrap shrink-0">
            Товары
          </h1>

          <div className="flex-1 flex justify-center">
            <div className="bg-[#f3f3f3] flex gap-2 items-center px-5 py-3 rounded-[8px] w-full max-w-[1023px]">
              <Search size={24} className="text-[#999] shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Найти"
                className="flex-1 bg-transparent font-inter text-[14px] text-[#333] outline-none placeholder:text-[#999] leading-6"
              />
              <button
                onClick={() => {
                  setSearchInput('');
                  setSearch('');
                  setPage(0);
                }}
                className={`text-[#999] hover:text-[#555] transition-colors shrink-0 ${searchInput ? 'visible' : 'invisible'}`}
              >
                ✕
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-[#b2b3b9] hover:text-[#333] transition-colors text-sm font-inter shrink-0"
          >
            <LogOut size={18} />
            Выйти
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-5 py-[30px]">
        <div className="bg-white rounded-[12px] p-[30px]">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-cairo font-bold text-[20px] text-[#333]">Все позиции</h2>
            <div className="flex gap-2 items-center">
              <button
                onClick={() => void refetch()}
                className="bg-white border border-[#ececeb] rounded-[8px] p-[10px] hover:bg-gray-50 transition-colors"
                title="Обновить"
              >
                <RefreshCw size={22} className="text-[#555]" />
              </button>
              <button
                onClick={() => setAddModalOpen(true)}
                className="bg-[#242edb] text-[#ebf3ea] font-cairo font-semibold text-[14px] flex items-center gap-2 px-5 py-[10px] rounded-[6px] hover:bg-[#1e27c0] transition-colors min-h-[42px]"
              >
                <Plus size={22} />
                Добавить
              </button>
            </div>
          </div>

          {/* Loading progress bar */}
          {isLoading && (
            <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden mb-4">
              <div className="h-full w-2/5 bg-[#242edb] rounded-full animate-indeterminate" />
            </div>
          )}

          {/* Error state */}
          {isError && (
            <div className="text-center py-12 text-red-500 font-inter">
              Ошибка загрузки данных. Попробуйте обновить.
            </div>
          )}

          {/* Table */}
          {!isError && (
            <>
              {/* Table Header */}
              <div className="flex items-center px-[18px] h-[73px] border-b border-[#e2e2e2]">
                <div className="flex gap-5 items-center flex-[2] min-w-0">
                  <Checkbox
                    checked={allSelected}
                    indeterminate={someSelected && !allSelected}
                    onChange={toggleAll}
                  />
                  <span className="font-cairo font-bold text-[16px] text-[#b2b3b9]">
                    Наименование
                  </span>
                </div>
                <span className="font-cairo font-bold text-[16px] text-[#b2b3b9] text-center flex-1">
                  Вендор
                </span>
                <span className="font-cairo font-bold text-[16px] text-[#b2b3b9] text-center flex-1">
                  Артикул
                </span>
                <button
                  onClick={() => handleSort('rating')}
                  className="font-cairo font-bold text-[16px] text-[#b2b3b9] text-center flex-1 flex items-center justify-center hover:text-[#555] transition-colors"
                >
                  Оценка
                  <SortIcon column="rating" sortColumn={sortColumn} sortDirection={sortDirection} />
                </button>
                <button
                  onClick={() => handleSort('price')}
                  className="font-cairo font-bold text-[16px] text-[#b2b3b9] text-center flex-1 flex items-center justify-center hover:text-[#555] transition-colors"
                >
                  Цена, ₽
                  <SortIcon column="price" sortColumn={sortColumn} sortDirection={sortDirection} />
                </button>
                <div className="flex-1" />
              </div>

              {/* Rows */}
              {!isLoading &&
                data?.products.map((product: Product) => (
                  <ProductRow
                    key={product.id}
                    product={product}
                    selected={selectedIds.has(product.id)}
                    onToggle={toggleItem}
                  />
                ))}

              {/* Empty state */}
              {!isLoading && data?.products.length === 0 && (
                <div className="text-center py-12 text-[#999] font-inter">
                  Товары не найдены
                </div>
              )}

              {/* Footer */}
              {data && data.total > 0 && (
                <div className="flex items-center justify-between pt-4 mt-2">
                  <p className="font-inter text-[14px] text-[#969b9f]">
                    Показано{' '}
                    <span className="text-[#333] font-medium">
                      {startItem}–{endItem}
                    </span>{' '}
                    из <span className="text-[#333] font-medium">{data.total}</span>
                  </p>
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {addModalOpen && <AddProductModal onClose={() => setAddModalOpen(false)} />}
    </div>
  );
}
