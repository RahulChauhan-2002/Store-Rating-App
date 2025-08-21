import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { storeService } from '../../services/storeService';

// Async thunks
export const fetchStores = createAsyncThunk(
  'stores/fetchStores',
  async (filters, { rejectWithValue }) => {
    try {
      const response = await storeService.getAllStores(filters);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createStore = createAsyncThunk(
  'stores/createStore',
  async (storeData, { rejectWithValue }) => {
    try {
      const response = await storeService.createStore(storeData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const submitRating = createAsyncThunk(
  'stores/submitRating',
  async ({ storeId, rating }, { rejectWithValue, dispatch }) => {
    try {
      const response = await storeService.submitRating(storeId, rating);
      // Refresh stores after rating submission
      dispatch(fetchStores());
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchUserRatings = createAsyncThunk(
  'stores/fetchUserRatings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await storeService.getUserRatings();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  stores: [],
  userRatings: {},
  loading: false,
  error: null,
  filters: {
    name: '',
    address: '',
    sortBy: 'name',
    sortOrder: 'asc',
  },
};

const storeSlice = createSlice({
  name: 'stores',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch stores
      .addCase(fetchStores.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStores.fulfilled, (state, action) => {
        state.loading = false;
        state.stores = action.payload;
      })
      .addCase(fetchStores.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create store
      .addCase(createStore.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStore.fulfilled, (state, action) => {
        state.loading = false;
        state.stores.push(action.payload.store);
      })
      .addCase(createStore.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Submit rating
      .addCase(submitRating.fulfilled, (state, action) => {
        // Update user ratings
        const { store_id, rating } = action.payload.rating;
        state.userRatings[store_id] = rating;
      })
      .addCase(submitRating.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Fetch user ratings
      .addCase(fetchUserRatings.fulfilled, (state, action) => {
        const ratingsMap = {};
        action.payload.forEach(rating => {
          ratingsMap[rating.store_id] = rating.rating;
        });
        state.userRatings = ratingsMap;
      });
  },
});

export const { setFilters, clearError } = storeSlice.actions;
export default storeSlice.reducer;
