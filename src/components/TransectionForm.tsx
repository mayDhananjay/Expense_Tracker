import React from "react";
import { useState } from "react";
import { useTransaction } from "../context/TransactionContext";

const TransectionForm: React.FC = () => {
  const { addTransaction, monthlyIncome, setMonthlyIncome } = useTransaction();

  const [title, setTitle] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [type, setType] = useState<"income" | "expense">("income");
  const [catagory, setCatagory] = useState<string>("Food");
  const [date, setDate] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now().toString(),
      title,
      amount: Number(amount) || 0,
      type,
      catagory,
      date: new Date(date),
    };

    addTransaction(newTransaction);

    setTitle("");
    setAmount("");
    setType("income");
    setCatagory("Food");
    setDate("");
  };

  return (
    <div>
         <form onSubmit={handleSubmit} className="space-y-4 p-4">
        <div className="w-full max-w-3xl mx-auto flex  gap-2 ">
            <div>
             <label className="mb-1 block text-xs font-medium text-slate-600">Monthly Income</label>
            <input
              type="number"
              placeholder="Monthly income"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            </div>
            <div>
                <button
              type="submit"
              className="w-25 h-11 my-4 rounded-md bg-gradient-to-r from-indigo-600 to-blue-600 py-1 text-sm font-semibold text-white shadow transition-transform duration-200 hover:-translate-y-0.5"
            >
              Add Income
            </button>

            </div>
            
        </div>
        </form>
    <div className="w-full mt-4">
      <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow">

        <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-4">
          <h2 className="text-2xl font-semibold text-white">Add Transaction</h2>
          <p className="mt-1 text-xs text-blue-100">Track income & expenses</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-4">
          {/* <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Monthly Income</label>
            <input
              type="number"
              placeholder="Monthly income"
              value={monthlyIncome}
              onChange={(e) => setMonthlyIncome(Number(e.target.value))}
              className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div> */}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600">Title</label>
              <input
                type="text"
                placeholder="e.g. Grocery Shopping"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Amount</label>
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Category</label>
              <select
                value={catagory}
                onChange={(e) => setCatagory(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Bills</option>
                <option>Entertainment</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as  "expense" | "income")}
                className="w-full rounded-md border border-slate-300 px-3 py-2 transition-all duration-150 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
             
              </select>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full rounded-md bg-gradient-to-r from-indigo-600 to-blue-600 py-2 text-sm font-semibold text-white shadow transition-transform duration-200 hover:-translate-y-0.5"
            >
              Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
};

export default TransectionForm;