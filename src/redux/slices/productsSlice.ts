import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, PaginationMeta } from '@/types';
import { techProducts } from '@/data/products';

interface ProductsState {
  items: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
  pagination: PaginationMeta;
}

const initialState: ProductsState = {
  items: [],
  currentProduct: null,
  loading: false,
  error: null,
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  },
};

export const fetchProducts = createAsyncThunk(
  'products/fetch',
  async (params: Record<string, any> = {}) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      data: techProducts,
      meta: {
        page: params.page || 1,
        limit: params.limit || 12,
        total: techProducts.length,
        pages: Math.ceil(techProducts.length / (params.limit || 12)),
      },
    };
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
    setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
      state.currentProduct = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.meta;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});

export const { setProducts, setCurrentProduct, clearError } = productsSlice.actions;
export default productsSlice.reducer;