import { configureStore } from "@reduxjs/toolkit";
import profileReducer from "./src/features/profileSlice.js";
import eventReducer from "./src/features/eventSlice.js";

export const store = configureStore({
  reducer: {
    profiles: profileReducer,
    events: eventReducer,
  },
});
