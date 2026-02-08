import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    student: studentReducer,
  },
});
