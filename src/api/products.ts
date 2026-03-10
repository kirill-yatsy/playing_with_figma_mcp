import type { ProductsResponse, SortColumn, SortDirection } from '../types';

const LIMIT = 20;
const SELECT = 'id,title,brand,sku,rating,price,category,thumbnail';

export interface FetchProductsParams {
  page: number;
  search: string;
  sortColumn: SortColumn | null;
  sortDirection: SortDirection;
}

export async function getProducts(params: FetchProductsParams): Promise<ProductsResponse> {
  const { page, search, sortColumn, sortDirection } = params;

  const urlParams = new URLSearchParams({
    limit: String(LIMIT),
    skip: String(page * LIMIT),
    select: SELECT,
  });

  if (sortColumn) {
    urlParams.set('sortBy', sortColumn);
    urlParams.set('order', sortDirection);
  }

  const trimmedSearch = search.trim();
  const baseUrl = trimmedSearch
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmedSearch)}&`
    : 'https://dummyjson.com/products?';

  const response = await fetch(baseUrl + urlParams.toString());
  if (!response.ok) throw new Error('Ошибка загрузки товаров');
  return response.json() as Promise<ProductsResponse>;
}
