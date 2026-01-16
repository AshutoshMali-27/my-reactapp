export interface mstfinancialyear {
  id: number;
  fyName: string;
}

export interface schemeName {
  id: number;
  cashBookNameEnglish: string;
}

export interface mstHeadType {
  remainingReceiptAmount: number;
  totalSpentAmount: number;
  receiptAmount: number;
  id: number;
  headNameEnglish: string;
}

export interface Option {
  value: number;
  label: string;
}
