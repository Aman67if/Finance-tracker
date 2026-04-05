"use client";

import { useState } from "react";
import Table from "@/components/Table";
import { useFinanceContext } from "@/context/Context";
import { Transaction } from "@/constants/Interface";

const page = () => {
  const { transactions, setTransactions, role } = useFinanceContext();

  const [formOpen, setFormOpen] = useState(false);
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"Expense" | "Income">("Expense");
  const [error, setError] = useState("");

  const openForm = () => {
    setFormOpen(true);
    setError("");
  };

  const cancelForm = () => {
    setFormOpen(false);
    setCategory("");
    setDate("");
    setAmount("");
    setType("Expense");
    setError("");
  };

  const SubmitForm = () => {
    if (!category.trim() || !date || !amount || Number(amount) <= 0) {
      setError("Please fill all the values first.");
      return;
    }

    const newTransaction: Transaction = {
      category: category.trim(),
      date,
      amount: String(Number(amount)),
      type,
    };

    const updated = [...transactions, newTransaction].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );

    setTransactions(updated);

    cancelForm();
  };

  const styles = {
    backgroundColor: "var(--bg-input)",
    borderColor: "var(--border)",
    color: "var(--text-primary)",
  };

  const columns = [
    {
      key: "category",
      header: "Category",
      render: (row: string) => row ?? "—",
    },
    {
      key: "date",
      header: "Date",
      render: (value: string) =>
        new Date(value).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
    },
    {
      key: "amount",
      header: "Amount",
      render: (row: string) => row ?? "—",
    },
    {
      key: "type",
      header: "Type of Expense",
      render: (value: string) =>
        value === "Expense" ? (
          <span className="text-white h-fit w-fit px-3 py-2 bg-red-500 rounded-md">
            {value}
          </span>
        ) : (
          <span className="text-white h-fit w-fit px-4 py-2 bg-green-500 rounded-md">
            {value}
          </span>
        ),
    },
  ];

  return (
    <div
      className="h-[calc(100vh-4rem)] w-full p-4 flex flex-col gap-4 overflow-y-auto"
      style={{
        backgroundColor: "var(--bg-page)",
        color: "var(--text-primary)",
      }}
    >
      {/* Form div */}
      <div className="w-full bg-blue-600 rounded-xl overflow-hidden shrink-0 transition-all duration-1200">
        <div className="p-4 pb-3 flex items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl text-white font-bold">
              Transactions
            </h1>
            <p className="text-sm sm:text-md text-white/80 mt-1">
              List of all transactions
            </p>
          </div>
          {role === "Admin" && (
            <button
              onClick={formOpen ? cancelForm : openForm}
              className="text-black text-sm font-medium h-fit w-fit bg-white px-3 py-2 rounded-md hover:bg-gray-100 active:bg-gray-200 transition-colors duration-150 shrink-0"
            >
              {formOpen ? "✕ Cancel" : "+ Add Transaction"}
            </button>
          )}
        </div>

        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${
            formOpen ? "max-h-100 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-5 pt-1 border-t border-white/20">
            <p className="text-white/70 text-xs mb-3 uppercase tracking-widest">
              New Transaction
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Category */}
              <div className="flex flex-col gap-1">
                <label className="text-white/80 text-xs font-medium">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rent, Food..."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-md px-3 py-2 text-sm border focus:outline-none focus:ring-2 focus:ring-white/50"
                  style={styles}
                />
              </div>

              {/* Date */}
              <div className="flex flex-col gap-1">
                <label className="text-white/80 text-xs font-medium">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-md px-3 py-2 text-sm border focus:outline-none focus:ring-2 focus:ring-white/50"
                  style={styles}
                />
              </div>

              {/* Amount */}
              <div className="flex flex-col gap-1">
                <label className="text-white/80 text-xs font-medium">
                  Amount
                </label>
                <input
                  type="number"
                  placeholder="0"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-md px-3 py-2 text-sm border focus:outline-none focus:ring-2 focus:ring-white/50"
                  style={styles}
                />
              </div>

              {/* Type */}
              <div className="flex flex-col gap-1">
                <label className="text-white/80 text-xs font-medium">
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) =>
                    setType(e.target.value as "Expense" | "Income")
                  }
                  className="w-full rounded-md px-3 py-2 text-sm border focus:outline-none focus:ring-2 focus:ring-white/50"
                  style={styles}
                >
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              {error ? (
                <p className="text-black text-md font-bold">{error}</p>
              ) : (
                <span />
              )}
              <button
                onClick={SubmitForm}
                className="w-full sm:w-auto bg-white text-blue-700 font-semibold text-sm px-6 py-2 rounded-md hover:bg-blue-50 active:bg-blue-100 transition-colors duration-150"
              >
                Add Transaction
              </button>
            </div>
          </div>
        </div>
      </div>

      <Table columns={columns} data={transactions} />
    </div>
  );
};

export default page;
