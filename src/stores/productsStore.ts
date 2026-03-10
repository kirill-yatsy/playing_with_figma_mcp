import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SortColumn, SortDirection } from '../types';

interface ProductsState {
  sortColumn: SortColumn | null;
  sortDirection: SortDirection;
  setSorting: (column: SortColumn | null, direction: SortDirection) => void;
  page: number;
  setPage: (page: number) => void;
}

export const useProductsStore = create<ProductsState>()(
  persist(
    (set) => ({
      sortColumn: null,
      sortDirection: 'asc',
      setSorting: (column, direction) => set({ sortColumn: column, sortDirection: direction }),
      page: 0,
      setPage: (page) => set({ page }),
    }),
    {
      name: 'products-store',
      // Only persist sort state, not page number
      partialize: (state) => ({
        sortColumn: state.sortColumn,
        sortDirection: state.sortDirection,
      }),
    }
  )
);
