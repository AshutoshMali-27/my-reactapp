import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../modules/auth/authslice";
import employeeReducer from "../modules/employee/emplopyeeSlice";
import receiptReducer from "../modules/reciptEntry/ReciptSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employee: employeeReducer,
    receipt: receiptReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
