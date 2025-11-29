export interface Product {
  id: string | number;
  title: string;
  description: string;
  price: number;
  currency?: string;
  image: string;
  category: string; 
  tags?: string[];
  rating?: { rate: number; count: number };
  inStock?: boolean;
  createdAt?: string;
}
export interface ServicePackage {
  id: string;
  slug: string;
  title: string;
  summary: string;
  details: string;
  priceFrom?: number;
  images?: string[];
  category: string;  // CHANGE: Remove literal types
  features: string[];
  duration?: string;
  includes?: string[];
}
export interface QuoteRequest {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  serviceId?: string;
  productId?: string;
  createdAt?: string;
  status?: 'pending' | 'contacted' | 'completed';
}

export interface FilterState {
  category: string | null;
  priceRange: [number, number];
  sortBy: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'newest';
  searchQuery: string;
  inStock: boolean;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
  success: boolean;
  message?: string;
}