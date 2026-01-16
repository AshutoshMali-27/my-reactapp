export interface UserInfo {
  pageName: any;
  financialYear: any;
  id: number;
  userId: number;
  userName: string;
  password: string;
  approvalStatus: string;
  uTypeID: number;
  employeeID: number;
  ipAddress: string;
  computerName: string;
  description: string;
  userImage: string;
  userImagePath: string;
  logDetails: string;
  stateID: number;
  zpid: number;
  deptid: number;
  employeeName: string;
  blockID: number;
  ulbid: number;
  divID: number;
  message: string;
  iaName: string;
  designation: string;
  passChangeRemainingDay: number;
  isChargeHandOverTemporory: number;
  isChargeHandOverAccepted: number;
  privacyPolicyAccepted: number;
  financialYearPrev: string;
  financialYearNext: string;
}

export interface AuthState {
  token: string | null;
  user: UserInfo | null;
  loading: boolean;
  error: string | null;
}

export interface LoginPayload {
  UserName: string;
  PassWord: string;
}
