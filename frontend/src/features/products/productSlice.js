import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params, {rejectWithValue}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await api.get(`/products?${query}`);
      return response.data;
    } catch(err){
      return rejectWithValue(err.response.data.message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers(builder){
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Error fetching products';
      });
  }
});

export default productSlice.reducer;