import { ReactNode } from "react";

// Define Context Type
export interface FinanceContextType {
  role: string;
  setRole: (role: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  selectedType: Type | null;
  setSelectedType: (type: Type | null) => void;
  selectedMonth: string | null;
  setSelectedMonth: (month: string | null) => void;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  theme: string;
  setTheme: (theme: string) => void;
  orderByDate: string | null;
  setOrderByDate: (order: string | null) => void;
  totalSpending: number;
  topSpending: { category: string; total: number }[];
  allSpending: { category: string; total: number }[];
  monthlySpents: { monthAndYear: string; income: number; expense: number }[];
}

// Props type for provider
export interface ContextProviderProps {
  children: ReactNode;
}

export interface Type {
  name: string;
  code: string;
}

export interface Transaction {
  category: string;
  date: string;
  amount: string;
  type: string;
}