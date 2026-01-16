import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  getFinancialYear,
  getSchemeName,
  getComponentName,
  GetSchemeData,
  reciptentryapi,
} from "./reciptentryapi";

import { Option, type TblSchemeBudgetDummy } from "./reciptentrymodel";

interface ReceiptState {
  financialYears: Option[];
  schemes: Option[];
  components: Option[];
  schemeData: any;
  selectedYear: number | "";
  selectedScheme: number | "";
  selectedComponent: number | "";
  saveStatus: "idle" | "loading" | "succeeded" | "failed";
  saveError: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: ReceiptState = {
  financialYears: [],
  schemes: [],
  components: [],
  schemeData: null,
  selectedYear: "",
  selectedScheme: "",
  selectedComponent: "",
  saveStatus: "idle",
  saveError: null,
  loading: false,
  error: null,
};

// 🔹 Async Thunks
export const fetchFinancialYears = createAsyncThunk<Option[]>(
  "receipt/fetchFinancialYears",
  async () => {
    const data = await getFinancialYear();
    return data.map((c: any) => ({ value: c.id, label: c.fyName }));
  },
);

export const fetchSchemes = createAsyncThunk<Option[]>(
  "receipt/fetchSchemes",
  async () => {
    const data = await getSchemeName();
    return data.map((c: any) => ({
      value: c.id,
      label: c.cashBookNameEnglish,
    }));
  },
);

export const fetchComponents = createAsyncThunk<Option[], number>(
  "receipt/fetchComponents",
  async (schemeId: number) => {
    const data = await getComponentName(schemeId);
    return data.map((c: any) => ({ value: c.id, label: c.headNameEnglish }));
  },
);

export const fetchSchemeDataThunk = createAsyncThunk<
  any,
  { schemeId: number; year: string; componentId: number }
>("receipt/fetchSchemeData", async ({ schemeId, year, componentId }) => {
  return await GetSchemeData(schemeId, year, componentId);
});

export const saveReceiptData = createAsyncThunk<any, TblSchemeBudgetDummy>(
  "receipt/saveReceiptData",
  async (data, { rejectWithValue }) => {
    try {
      return await reciptentryapi(data);
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  },
);

// 🔹 Slice
const receiptSlice = createSlice({
  name: "receipt",
  initialState,
  reducers: {
    setSelectedYear: (state, action: PayloadAction<number | "">) => {
      state.selectedYear = action.payload;
    },
    setSelectedScheme: (state, action: PayloadAction<number | "">) => {
      state.selectedScheme = action.payload;
    },
    setSelectedComponent: (state, action: PayloadAction<number | "">) => {
      state.selectedComponent = action.payload;
    },
    resetSelections: (state) => {
      state.selectedYear = "";
      state.selectedScheme = "";
      state.selectedComponent = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFinancialYears.fulfilled, (state, action) => {
        state.financialYears = action.payload;
      })
      .addCase(fetchSchemes.fulfilled, (state, action) => {
        state.schemes = action.payload;
      })
      .addCase(fetchComponents.fulfilled, (state, action) => {
        state.components = action.payload;
      })
      .addCase(fetchSchemeDataThunk.fulfilled, (state, action) => {
        state.schemeData = action.payload;
      })
      .addCase(saveReceiptData.pending, (state) => {
        state.saveStatus = "loading";
        state.saveError = null;
      })
      .addCase(saveReceiptData.fulfilled, (state) => {
        state.saveStatus = "succeeded";
      })
      .addCase(saveReceiptData.rejected, (state, action) => {
        state.saveStatus = "failed";
        state.saveError = action.payload as string;
      });
  },
});

export const {
  setSelectedYear,
  setSelectedScheme,
  setSelectedComponent,
  resetSelections,
} = receiptSlice.actions;

export default receiptSlice.reducer;
