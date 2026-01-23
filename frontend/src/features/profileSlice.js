import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../utils/apis";

// GET all profiles
export const fetchProfiles = createAsyncThunk(
  "profiles/fetchProfiles",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/profiles");
      return res.data.userProfiles;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

// CREATE profile (optional for MVP UI)
export const createProfile = createAsyncThunk(
  "profiles/createProfile",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/profiles", payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

const profileSlice = createSlice({
  name: "profiles",
  initialState: {
    list: [],
    selectedProfile: null,
    selectedTimezone: "Asia/Calcutta",
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedProfile(state, action) {
      state.selectedProfile = action.payload;
    },

    setSelectedTimezone(state, action) {
      state.selectedTimezone = action.payload;
    },

    clearSelectedProfile(state) {
      state.selectedProfile = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // fetch profiles
      .addCase(fetchProfiles.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProfiles.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;

        // auto-select first profile
        if (!state.selectedProfile && action.payload.length > 0) {
          state.selectedProfile = action.payload[0];
        }
      })
      .addCase(fetchProfiles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // create profile
      .addCase(createProfile.fulfilled, (state, action) => {
        state.list.push(action.payload);
      });
  },
});

export const { setSelectedProfile, setSelectedTimezone } = profileSlice.actions;
export default profileSlice.reducer;
