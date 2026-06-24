import {
  createContext,
  useContext,
  useState,
} from "react";
import type { ReactNode } from "react";

import type { Transaction } from "../types/transection";

type TransactionContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  balance: number;
  income: number;
  expense: number;
  monthlyIncome: number;
  setMonthlyIncome: (n: number) => void;
};

const TransactionContext = createContext<
  TransactionContextType | undefined
>(undefined);

type TransactionProviderProps = {
  children: ReactNode;
};

export const TransactionProvider = ({
  children,
}: TransactionProviderProps) => {
  const [transactions, setTransactions] = useState<
    Transaction[]
  >([]);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(0);

  const addTransaction = (transaction: Transaction) => {
    setTransactions((prev) => [...prev, transaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  // Calculate totals
  const incomeFromTransactions = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const income = monthlyIncome + incomeFromTransactions;

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        balance,
        income,
        expense,
        monthlyIncome,
        setMonthlyIncome,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransaction = () => {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      "useTransaction must be used within TransactionProvider"
    );
  }

  return context;
};
