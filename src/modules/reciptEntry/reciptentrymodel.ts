export interface ReceiptEntryViewModel {
  receiptAmount: number;
  totalSpentAmount: number;
  remainingReceiptAmount: number;
}

export interface TblSchemeBudgetDummy {
  cashBookId: number;
  headCodeId: number;
  headcodeName?: string;
  schemeBudgetAmount: number;
  assigneBudgetAmount: number;
  createBy: number;
  financialYear: string;
  createDate?: string; // or Date if you want strict Date handling
  updateDate?: string;
  updatedBy?: number;
  approvalBy?: number;
  approvalDate?: string;
  approvalStatus?: number;
  mainMasterId?: number;
  remark?: string;
  details?: string;
  note?: string;
  isActive?: boolean;
  deptId?: number;
  zpid?: number;
  demandNumber?: string;
  approvalRemark?: string;
  grcopyDocName?: string;
  grcopyDocPath?: string;
  sanctionedOrderNo?: string;
  isCna?: number;
}

export interface Option {
  value: number;
  label: string;
}
