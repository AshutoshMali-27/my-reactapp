// Models
export interface CountryInfo {
  countryId: number;
  countryName: string;
}

export interface Option {
  value: number;
  label: string;
}

export interface userlevel {
  id: number;
  userLevel: string;
}

export interface department {
  id: number;
  department: string;
}

export interface paygrade {
  id: number;
  payGrade: string;
}

export interface jobtitle {
  id: number;
  jobtitle: string;
}

export interface employeestatus {
  statusId: number;
  statusName: string;
}

export interface manager {
  managerId: number;
  managerName: string;
}

export interface EmployeeFormData {
  email: string;
  empNo: string;
  firstName: string;
  lastName: string;
  userLevelId: number | null;
  countryId: number | null;
  joinDate: string | null;
  departmentId: number | null;
  jobTitleId: number | null;
  managerId: number | null;
  empStatusId: number | null;
  payGradeId: number | null;
}
