import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Async thunk for fetching paginated entries
export const fetchEntries = createAsyncThunk(
  'entries/fetchEntries',
  async ({ page = 1, limit = 10, search = '', tag = '' }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/entries?page=${page}&limit=${limit}&search=${search}&tag=${tag}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to fetch entries');
    }
  }
);

// Async thunk for creating an entry
export const createEntry = createAsyncThunk(
  'entries/createEntry',
  async ({ title, content, tags }, { rejectWithValue }) => {
    try {
      const response = await api.post('/entries', { title, content, tags });
      return response.data.entry;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to create entry');
    }
  }
);

// Async thunk for updating an entry
export const updateEntry = createAsyncThunk(
  'entries/updateEntry',
  async ({ id, title, content, tags }, { rejectWithValue }) => {
    try {
      const response = await api.patch(`/entries/${id}`, { title, content, tags });
      return response.data.entry;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to update entry');
    }
  }
);

// Async thunk for deleting an entry
export const deleteEntry = createAsyncThunk(
  'entries/deleteEntry',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/entries/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to delete entry');
    }
  }
);

// Async thunk for summarizing entries
export const summarizeEntries = createAsyncThunk(
  'entries/summarizeEntries',
  async ({ entries, timeframe }, { rejectWithValue }) => {
    try {
      const response = await api.post('/ai/summarize', { entries, timeframe });
      return response.data.digest;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to summarize entries');
    }
  }
);

// Async thunk for getting insights
export const getInsights = createAsyncThunk(
  'entries/getInsights',
  async ({ entries }, { getState, rejectWithValue }) => {
    try {
      const { user } = getState().auth;
      const response = await api.post('/ai/insights', { user_id: user.id, entries });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || 'Failed to get insights');
    }
  }
);

const entriesSlice = createSlice({
  name: 'entries',
  initialState: {
    entries: [],
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    loading: false,
    error: null,
    summary: null,
    insights: null,
    summaryLoading: false,
    insightsLoading: false,
    summaryError: null,
    insightsError: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
    },
    clearSummary: (state) => {
      state.summary = null;
    },
    clearInsights: (state) => {
      state.insights = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEntries.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEntries.fulfilled, (state, action) => {
        state.entries = action.payload.entries;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchEntries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createEntry.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
      })
      .addCase(updateEntry.fulfilled, (state, action) => {
        const index = state.entries.findIndex((entry) => entry._id === action.payload._id);
        if (index !== -1) {
          state.entries[index] = action.payload;
        }
      })
      .addCase(deleteEntry.fulfilled, (state, action) => {
        state.entries = state.entries.filter((entry) => entry._id !== action.payload);
      })
      .addCase(summarizeEntries.pending, (state) => {
        state.summaryLoading = true;
        state.summaryError = null;
      })
      .addCase(summarizeEntries.fulfilled, (state, action) => {
        state.summaryLoading = false;
        state.summary = action.payload;
      })
      .addCase(summarizeEntries.rejected, (state, action) => {
        state.summaryLoading = false;
        state.summaryError = action.payload;
      })
      .addCase(getInsights.pending, (state) => {
        state.insightsLoading = true;
        state.insightsError = null;
      })
      .addCase(getInsights.fulfilled, (state, action) => {
        state.insightsLoading = false;
        state.insights = action.payload;
      })
      .addCase(getInsights.rejected, (state, action) => {
        state.insightsLoading = false;
        state.insightsError = action.payload;
      });
  },
});

export const { setPage, setLimit, clearSummary, clearInsights } = entriesSlice.actions;
export default entriesSlice.reducer;