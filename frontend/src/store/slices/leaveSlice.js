import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

export const applyLeave = createAsyncThunk(
  'leaves/apply',
  async (leaveData, { rejectWithValue }) => {
    try {
      const response = await api.post('/leaves', leaveData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to apply leave');
    }
  }
);

export const getMyRequests = createAsyncThunk(
  'leaves/getMyRequests',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/leaves/my-requests');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch requests');
    }
  }
);

export const getLeaveBalance = createAsyncThunk(
  'leaves/getBalance',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/leaves/balance');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch balance');
    }
  }
);

export const cancelLeave = createAsyncThunk(
  'leaves/cancel',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/leaves/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to cancel leave');
    }
  }
);

export const getAllRequests = createAsyncThunk(
  'leaves/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/leaves/all');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch requests');
    }
  }
);

export const getPendingRequests = createAsyncThunk(
  'leaves/getPending',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/leaves/pending');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch pending requests');
    }
  }
);

export const approveLeave = createAsyncThunk(
  'leaves/approve',
  async ({ id, managerComment }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/leaves/${id}/approve`, { managerComment });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to approve leave');
    }
  }
);

export const rejectLeave = createAsyncThunk(
  'leaves/reject',
  async ({ id, managerComment }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/leaves/${id}/reject`, { managerComment });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to reject leave');
    }
  }
);

const leaveSlice = createSlice({
  name: 'leaves',
  initialState: {
    requests: [],
    balance: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(applyLeave.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyLeave.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(applyLeave.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getMyRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
      })
      .addCase(getLeaveBalance.fulfilled, (state, action) => {
        state.balance = action.payload;
      })
      .addCase(cancelLeave.fulfilled, (state, action) => {
        state.requests = state.requests.filter(req => req._id !== action.payload);
      })
      .addCase(getAllRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
      })
      .addCase(getPendingRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
      })
      .addCase(approveLeave.fulfilled, (state, action) => {
        const index = state.requests.findIndex(req => req._id === action.payload._id);
        if (index !== -1) {
          state.requests[index] = action.payload;
        }
      })
      .addCase(rejectLeave.fulfilled, (state, action) => {
        const index = state.requests.findIndex(req => req._id === action.payload._id);
        if (index !== -1) {
          state.requests[index] = action.payload;
        }
      });
  },
});

export const { clearError } = leaveSlice.actions;
export default leaveSlice.reducer;

