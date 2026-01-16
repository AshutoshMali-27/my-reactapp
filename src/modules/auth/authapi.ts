import axiosInstance from "../../api/axiosInstance";
import type { UserInfo } from "./models";

export const login = async (credential: {
  UserName: string;
  PassWord: string;
}) => {
  const response = await axiosInstance.get<{
    token: string;
    userDetails: UserInfo;
  }>("/LoginApi/GetUserDetails", {
    params: credential,
  });
  return response.data;
};

export const getToken = () => localStorage.getItem("token");
