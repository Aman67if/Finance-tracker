"use client";
import {
  useContext,
  createContext,
  useState,
  ReactNode,
  useMemo,
  useEffect,
} from "react";
import { Type } from "@/constants/Interface";
import { FinanceContextType } from "@/constants/Interface";
import { ContextProviderProps } from "@/constants/Interface";
import { Transaction } from "@/constants/Interface";
import { TransactionsData } from "@/constants/TransactionData";

const Context = createContext<FinanceContextType | undefined>(undefined);

export const ContextProvider = ({ children }: ContextProviderProps) => {
  const [role, setRole] = useState<string>("User");
  const [theme, setTheme] = useState<string>("System");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<Type | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [orderByDate, setOrderByDate] = useState<string | null>(null);
  const [transactions, setTransactions] =
    useState<Transaction[]>(TransactionsData);

  // Restore all persisted values from localStorage on mount
  useEffect(() => {
    setRole(localStorage.getItem("role") || "User");
    setTheme(localStorage.getItem("theme") || "System");

    // Restore transactions: merge saved additions on top of base data
    const saved = localStorage.getItem("transactions");
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch {
        setTransactions(TransactionsData);
      }
    }
  }, []);

  // role & theme
  useEffect(() => {
    localStorage.setItem("role", role);
    localStorage.setItem("theme", theme);
  }, [role, theme]);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Apply theme function
  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (selected: string) => {
      if (selected === "Dark") root.setAttribute("data-theme", "dark");
      else if (selected === "Light") root.setAttribute("data-theme", "light");
      else root.removeAttribute("data-theme");
    };
    applyTheme(theme);
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = () => {
      if (theme === "System") applyTheme("System");
    };
    mediaQuery.addEventListener("change", handleSystemChange);
    return () => mediaQuery.removeEventListener("change", handleSystemChange);
  }, [theme]);

  const totalSpending = transactions.reduce((total, transaction) => {
    return transaction.type === "Expense"
      ? total + Number(transaction.amount)
      : total;
  }, 0);

  const SpendingByCategory = () => {
    const categoryTotals: Record<string, number> = {};
    for (const t of transactions.filter((t) => t.type === "Expense")) {
      const amt = Number(t.amount);
      categoryTotals[t.category] = (categoryTotals[t.category] ?? 0) + amt;
    }
    return Object.entries(categoryTotals)
      .sort((a, b) => b[1] - a[1])
      .map(([category, total]) => ({ category, total }));
  };

  const topSpending = useMemo(
    () => SpendingByCategory().slice(0, 4),
    [transactions],
  );
  const allSpending = useMemo(() => SpendingByCategory(), [transactions]);

  const monthlySpents = transactions.reduce(
    (acc, transaction) => {
      const month = transaction.date.slice(0, 7);
      if (!acc[month])
        acc[month] = { monthAndYear: month, income: 0, expense: 0 };
      const amount = parseFloat(Number(transaction.amount).toFixed(2));
      if (transaction.type === "Income") acc[month].income += amount;
      else if (transaction.type === "Expense") acc[month].expense += amount;
      return acc;
    },
    {} as Record<
      string,
      { monthAndYear: string; income: number; expense: number }
    >,
  );

  const value: FinanceContextType = {
    role,
    setRole,
    sidebarOpen,
    setSidebarOpen,
    selectedType,
    setSelectedType,
    selectedMonth,
    setSelectedMonth,
    transactions,
    setTransactions,
    theme,
    setTheme,
    orderByDate,
    setOrderByDate,
    totalSpending,
    topSpending,
    allSpending,
    monthlySpents: Object.values(monthlySpents),
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useFinanceContext = (): FinanceContextType => {
  const context = useContext(Context);
  if (!context)
    throw new Error("useFinanceContext must be used within a ContextProvider");
  return context;
};
