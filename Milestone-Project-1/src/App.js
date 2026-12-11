
import { useEffect, useState } from "react";
import Summary from "./components/Summary";
import ExpenseList from "./components/ExpenseList";
import AddExpense from "./components/AddExpense";
import CategorySummary from "./components/CategorySummary";
import "./App.css";

const initialTransactions = [
  {
    id: 1,
    title: "Groceries",
    amount: 50,
    type: "expense",
    category: "Food",
    date: "2026-12-01",
  },
  {
    id: 2,
    title: "Salary",
    amount: 2300,
    type: "income",
    category: "Salary",
    date: "2026-12-02",
  },
  {
    id: 3,
    title: "Phone",
    amount: 1000,
    type: "expense",
    category: "Shopping",
    date: "2026-12-03",
  },
];

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    if (savedTransactions) {
      try {
        return JSON.parse(savedTransactions);
      } catch {
        return initialTransactions;
      }
    }

    return initialTransactions;
  });

  const [editingTransaction, setEditingTransaction] = useState(null);

  // Dark mode state
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Save transactions in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Save selected theme in LocalStorage
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Add new transaction
  const addTransaction = (title, amount, type, category, date) => {
    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category,
      date,
    };

    setTransactions((prev) => [...prev, newTransaction]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  };

  // Edit transaction
  const updateTransaction = (id, title, amount, type, category, date) => {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === id
          ? {
              ...transaction,
              title,
              amount: Number(amount),
              type,
              category,
              date,
            }
          : transaction
      )
    );

    setEditingTransaction(null);
  };

  // Export transactions as CSV
  const exportToCSV = () => {
    const headers = [
      "Description",
      "Amount",
      "Type",
      "Category",
      "Date",
    ];

    const rows = transactions.map((transaction) => [
      transaction.title,
      transaction.amount,
      transaction.type,
      transaction.category,
      transaction.date,
    ]);

    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) =>
          row
            .map((value) => {
              let safeValue = String(value ?? "");

              if (/^[=+\-@]/.test(safeValue)) {
                safeValue = "'" + safeValue;
              }

              return `"${safeValue.replace(/"/g, '""')}"`;
            })
            .join(",")
        )
        .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // Calculate total income
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  // Calculate total expenses
  const expense = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  // Calculate balance
  const balance = income - expense;

  return (
  
      <div className={`app ${darkMode ? "dark-mode" : ""}`}>
  <div className="header">
    <h1>Income & Expense Tracker</h1>

    <button
      type="button"
      className="theme-toggle"
      onClick={() => setDarkMode((prev) => !prev)}
      aria-pressed={darkMode}
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  </div>

      <div className="balance">
        <h3>YOUR BALANCE</h3>
        <h2>${balance.toFixed(2)}</h2>
      </div>

      <Summary income={income} expense={expense} balance={balance} />
      <CategorySummary transactions={transactions} />

      <ExpenseList
        transactions={transactions}
        onDelete={deleteTransaction}
        onEdit={setEditingTransaction}
        onExport={exportToCSV}
      />

      <AddExpense
        onAddTransaction={addTransaction}
        editingTransaction={editingTransaction}
        onUpdateTransaction={updateTransaction}
        onCancelEdit={() => setEditingTransaction(null)}
      />
    </div>
  );
}

export default App;
