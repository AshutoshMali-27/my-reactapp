import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { AuthState, LoginPayload, UserInfo } from "./models";
import * as api from "./authapi";

export const loginThunk = createAsyncThunk(
  "loginApi/GetUserDetails",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      debugger;
      const data = await api.login(payload);
      return data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  },
);

const initialState: AuthState = {
  token: null,
  user: null,
  loading: false,
  error: null,
};
function calculateFinancialYears() {
  const now = new Date();
  const currentMonth = now.getMonth() + 1; // JS months are 0-based
  const currentYear = now.getFullYear();

  let FinYear = "";
  let FinYearPrev = "";
  let FinYearNext = "";

  if (currentMonth <= 3) {
    FinYear = `${currentYear - 1}-${String(currentYear).slice(2)}`;
    FinYearPrev = `${currentYear - 2}-${String(currentYear - 1).slice(2)}`;
    FinYearNext = `${currentYear}-${String(currentYear + 1).slice(2)}`;
  } else {
    FinYear = `${currentYear}-${String(currentYear + 1).slice(2)}`;
    FinYearPrev = `${currentYear - 1}-${String(currentYear).slice(2)}`;
    FinYearNext = `${currentYear}-${String(currentYear + 1).slice(2)}`;
  }

  return { FinYear, FinYearPrev, FinYearNext };
}
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.UserInfo;
    },
    logout(state) {
      state.token = null;
      state.user = null;
    },
    restoreSession(state) {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");
      if (token && user) {
        state.token = token;
        state.user = JSON.parse(user);
      }
    },
  },
  extraReducers: (builder) => {
    builder
    .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginThunk.fulfilled,
        (
          state,
          action: PayloadAction<{ token: string; userDetails: UserInfo }>,
        ) => {
          debugger;
          state.loading = false;
          state.token = action.payload.token;
          const session = action.payload.userDetails;
          state.user = { ...action.payload.userDetails, userId: session[0].id };
          const { FinYear, FinYearPrev, FinYearNext } =
            calculateFinancialYears();
          state.user = {
            ...state.user,
            financialYear: FinYear,
            financialYearPrev: FinYearPrev,
            financialYearNext: FinYearNext,
          };        
          localStorage.setItem("token", action.payload.token);
          localStorage.setItem("user", JSON.stringify(state.user));

          console.log("User:", state.user);
          console.log("Token:", state.token);
        },
      )
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        console.error("Login Failed:", action.payload);
      });
  },
});

export const { loginSuccess, logout, restoreSession } = authSlice.actions;
export default authSlice.reducer;
