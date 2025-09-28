import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:3000/students";

export interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
}

interface StudentState {
  status: "idle" | "pending" | "fulfilled" | "rejected";
  students: Student[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: any;
}

const initialState: StudentState = {
  status: "idle",
  students: [],
  error: null,
};

export const fetchData = createAsyncThunk("student/fetchData", async () => {
  const res = await axios.get(API);
  return res.data;
});

export const addStudent = createAsyncThunk(
  "student/addStudent",
  async (newData: Student) => {
    const res = await axios.post(API, newData);
    return res.data;
  }
);

export const deleteStudent = createAsyncThunk(
  "student/deleteStudent",
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API}/${id}`);
      return id;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.message || "Xóa thất bại");
    }
  }
);

// cập nhật student
export const updateStudent = createAsyncThunk(
  "student/updateStudent",
  async (data: Student, { rejectWithValue }) => {
    try {
      const res = await axios.put(`${API}/${data.id}`, data);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.message || "Cập nhật thất bại");
    }
  }
);

export const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchData.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.students = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;
      })
      // add
      .addCase(addStudent.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })
      // delete
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.students = state.students.filter((s) => s.id !== action.payload);
      })
      // update
      .addCase(updateStudent.fulfilled, (state, action) => {
        state.students = state.students.map((s) =>
          s.id === action.payload.id ? action.payload : s
        );
      });
  },
});

export default studentSlice.reducer;
