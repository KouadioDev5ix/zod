import type { iStudent } from "@/interfaces/student.types";
import { createSlice } from "@reduxjs/toolkit";

type students = {
  liste: iStudent[];
};

const initialState: students = {
  liste: [],
};

const studendSlices = createSlice({
  name: "student",
  initialState,
  reducers: {},
});
