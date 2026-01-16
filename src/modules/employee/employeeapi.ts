import axiosInstance from "../../api/axiosInstance";
import type {
  CountryInfo,
  department,
  EmployeeFormData,
  employeestatus,
  jobtitle,
  manager,
  paygrade,
  userlevel,
} from "./employeemodel";

export const getCountries = async () => {
  try {
    const response = await axiosInstance.get<CountryInfo[]>(
      "/Employee/CountryList",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getUserLevel = async () => {
  try {
    const response = await axiosInstance.get<userlevel[]>(
      "/Employee/getuserlevel",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getDepartment = async () => {
  try {
    const response = await axiosInstance.get<department[]>(
      "/Employee/getAlldemartment",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getPaygrade = async () => {
  try {
    const response = await axiosInstance.get<paygrade[]>(
      "/Employee/getallPaygrade",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getjobtitle = async () => {
  try {
    const response = await axiosInstance.get<jobtitle[]>(
      "/Employee/getjobtitle",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getallmanager = async () => {
  try {
    const response = await axiosInstance.get<manager[]>(
      "/Employee/getallmanagers",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getemployeestatus = async () => {
  try {
    const response = await axiosInstance.get<employeestatus[]>(
      "/Employee/getemployeestatus",
    );
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const createEmployeeApi = async (data: EmployeeFormData) => {
  debugger;
  const response = await fetch("/Employee/getemployeestatus", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed to save employee: ${response.statusText}`);
  }

  return response.json();
};

const handleError = (err: any) => {
  throw new Error(err.response?.data?.message || err.message);
};
