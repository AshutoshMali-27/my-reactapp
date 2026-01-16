import axiosInstance from "../../api/axiosInstance";
import type {
  mstfinancialyear,
  mstHeadType,
  schemeName,
} from "../../shared/models";
import type { TblSchemeBudgetDummy } from "./reciptentrymodel";

export const getFinancialYear = async () => {
  try {
    const response = await axiosInstance.get<mstfinancialyear[]>(
      "/ReceiptEntryApi/GetFinancialYears",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getSchemeName = async () => {
  try {
    const response = await axiosInstance.get<schemeName[]>(
      "/ReceiptEntryApi/GetScheme",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getComponentName = async (schemeId: number) => {
  try {
    const response = await axiosInstance.get<mstHeadType[]>(
      "/ReceiptEntryApi/GetComponent",
      {
        params: { schemeId },
      },
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const GetSchemeData = async (
  schemeId: number,
  FinancialYear: string,
  ComponentId: number,
) => {
  try {
    const response = await axiosInstance.get<mstHeadType[]>(
      "/ReceiptEntryApi/GetSchemeData",
      {
        params: { schemeId, FinancialYear, ComponentId },
      },
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const reciptentryapi = async (data: TblSchemeBudgetDummy) => {
  try {
    const response = await axiosInstance.post(
      "/ReceiptEntryApi/SaveReceiptData",
      data,
      {
        headers: { "Content-Type": "application/json" },
      },
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};
const handleError = (err: any) => {
  throw new Error(err.response?.data?.message || err.message);
};
