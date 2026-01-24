import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/apis";

// fetch events for selected user
export const fetchEvents = createAsyncThunk(
  "events/fetchEvents",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/events/user/${userId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

// create event
export const createEvent = createAsyncThunk(
  "events/createEvent",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/events", payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

// update event
export const updateEvent = createAsyncThunk(
  "events/updateEvent",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/events/${id}`, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
//fetch event logs
export const fetchEventLogs = createAsyncThunk(
  "events/fetchEventLogs",
  async (eventId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/events/logs/${eventId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

const eventSlice = createSlice({
  name: "events",
  initialState: {
    list: [],
    logs: [],
    loading: false,
    logsLoading: false,
    error: null,
  },
  reducers: {
    clearEvents(state) {
      state.list = [];
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // create
      .addCase(createEvent.fulfilled, (state, action) => {
        state.loading = false;
      })

      // update
      .addCase(updateEvent.fulfilled, (state, action) => {
        const index = state.list.findIndex((e) => e._id === action.payload._id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })

      // fetch event logs
      .addCase(fetchEventLogs.pending, (state) => {
        state.logsLoading = true;
      })
      .addCase(fetchEventLogs.fulfilled, (state, action) => {
        state.logsLoading = false;
        state.logs = action.payload;
      })
      .addCase(fetchEventLogs.rejected, (state, action) => {
        state.logsLoading = false;
        state.error = action.payload;
      });
  },
});
export const { clearEvents } = eventSlice.actions;
export default eventSlice.reducer;
