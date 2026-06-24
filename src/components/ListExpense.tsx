import React from "react";
import { useTransaction } from "../context/TransactionContext";

const ListExpense: React.FC = () => {
  const { transactions, deleteTransaction } = useTransaction();

  if (!transactions.length) {
    return (
      <div className="mt-6 p-4 bg-white rounded-xl shadow">
        <p className="text-center text-sm text-gray-500">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-3">
      {transactions
        .slice()
        .reverse()
        .map((t) => (
          <div key={t.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow">
            <div>
              <div className="text-sm font-medium">{t.title}</div>
              <div className="text-xs text-gray-500">{t.catagory} • {new Date(t.date).toLocaleDateString()}</div>
            </div>
            <div className="flex items-center gap-4">
              <div className={"font-bold " + (t.type === "income" ? "text-green-600" : "text-red-600")}>
                {t.type === "income" ? "+" : "-"}₹{t.amount}
              </div>
              <button
                onClick={() => deleteTransaction(t.id)}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
    </div>
  );
};

export default ListExpense;
