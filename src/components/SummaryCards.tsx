import React from "react";
import { useTransaction } from "../context/TransactionContext";

const SummaryCards: React.FC = () => {
  const { balance, income, expense } = useTransaction();

    return(
         <section className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
      <div className="rounded-xl bg-white p-6 shadow-lg">
        <h3 className="text-sm font-medium text-gray-500">
          Total Balance
        </h3>
        <p className="mt-2 text-3xl font-bold text-blue-600">
            
          ₹{balance}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-lg">
        <h3 className="text-sm font-medium text-gray-500">
          Total Income
        </h3>
        <p className="mt-2 text-3xl font-bold text-green-600">
          ₹{income}
        </p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-lg">
        <h3 className="text-sm font-medium text-gray-500">
          Total Expense
        </h3>
        <p className="mt-2 text-3xl font-bold text-red-600">
          ₹{expense}
        </p>
      </div>
    </section>
    )
}
export default SummaryCards