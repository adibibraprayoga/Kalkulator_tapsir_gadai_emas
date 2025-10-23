
export interface CalculationInput {
  weight: number;
  karat: number;
}

export interface CalculationResult {
  estimatedValue: number;
  maxLoan: number;
  ujrahPerPeriod: number;
  totalUjrah: number;
  adminFee: number;
  netProceeds: number;
  loanDuration: number;
  totalRepayment: number;
}
