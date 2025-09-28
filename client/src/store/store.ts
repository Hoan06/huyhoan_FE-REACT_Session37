import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "../features/studentSlice";

export const store = configureStore({
  reducer: {
    student: studentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispath = typeof store.dispatch;
