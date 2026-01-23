import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/apis";

// GET events for selected user
export const fetchEvents = createAsyncThunk(
  "events/fetchEvents",
  async (userId, { rejectWithValue }) => {
    try {
      const res = await api.get(`/events/user/${userId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// CREATE event
export const createEvent = createAsyncThunk(
  "events/createEvent",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/events", payload);
      return res.data;
    } catch (err) {
        console.log(err);
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

// UPDATE event
export const updateEvent = createAsyncThunk(
  "events/updateEvent",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/events/${id}`, data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const eventSlice = createSlice({
  name: "events",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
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
        state.list.push(action.payload);
      })

      // update
      .addCase(updateEvent.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          (e) => e._id === action.payload._id
        );
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      });
  },
});

export default eventSlice.reducer;
