export interface Product {
  id: number;
  title: string;
  brand?: string;
  sku?: string;
  rating: number;
  price: number;
  category: string;
  thumbnail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

export type SortColumn = 'price' | 'rating';
export type SortDirection = 'asc' | 'desc';
