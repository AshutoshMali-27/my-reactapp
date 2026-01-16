import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { EmployeeFormData } from "../employee/employeemodel";
import { createEmployeeApi } from "../employee/employeeapi";

interface EmployeeState {
  loading: boolean;
  error: string | null;
  success: boolean;
}

const initialState: EmployeeState = {
  loading: false,
  error: null,
  success: false,
};

export const createEmployee = createAsyncThunk(
  "employee/create",
  async (formData: EmployeeFormData, { rejectWithValue, getState }) => {
    try {
      debugger;
      const state: any = getState();
      let userData = state.auth.user;
      if (!userData) {
        userData = localStorage.getItem("user")
          ? JSON.parse(localStorage.getItem("user")!)
          : null;
      }
      if (!userData) throw new Error("User info missing");
      const payload = {
        ...formData,
        createdBy: userData[0].id,
      };
      console.log("Form Data in Thunk:", payload);
      return await createEmployeeApi(payload);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);

const employeeSlice = createSlice({
  name: "employee",
  initialState,
  reducers: {
    resetEmployeeState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createEmployee.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetEmployeeState } = employeeSlice.actions;
export default employeeSlice.reducer;
