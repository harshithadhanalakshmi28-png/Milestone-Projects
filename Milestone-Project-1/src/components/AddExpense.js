 
import { useEffect, useState } from "react";

function AddExpense({
  onAddTransaction,
  editingTransaction,
  onUpdateTransaction,
  onCancelEdit,
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(editingTransaction.amount);
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setError("");
    }
  }, [editingTransaction]);

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("");
    setDate("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !amount.trim() ||
      !category ||
      !date ||
      !type
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      setError("Amount must be a positive number.");
      return;
    }

    if (editingTransaction) {
      onUpdateTransaction(
        editingTransaction.id,
        title.trim(),
        amount,
        type,
        category,
        date
      );
    } else {
      onAddTransaction(
        title.trim(),
        amount,
        type,
        category,
        date
      );
    }

    resetForm();
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  return (
    <div className="add-expense">
      <h2>
        {editingTransaction
          ? "Edit Transaction"
          : "Add New Transaction"}
      </h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Description</label>
        <input
          id="title"
          type="text"
          placeholder="Enter description..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
        />

        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setError("");
          }}
        />

        <label htmlFor="category">Category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setError("");
          }}
        >
          <option value="">Select category</option>
          <option value="Food">Food</option>
          <option value="Salary">Salary</option>
          <option value="Shopping">Shopping</option>
          <option value="Transport">Transport</option>
          <option value="Education">Education</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>

        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setError("");
          }}
        />

        <label>Transaction Type</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="type"
              value="income"
              checked={type === "income"}
              onChange={(e) => {
                setType(e.target.value);
                setError("");
              }}
            />
            Income
          </label>

          <label>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={type === "expense"}
              onChange={(e) => {
                setType(e.target.value);
                setError("");
              }}
            />
            Expense
          </label>
        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <button type="submit">
          {editingTransaction
            ? "Update Transaction"
            : "Add Transaction"}
        </button>

        {editingTransaction && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default AddExpense;
