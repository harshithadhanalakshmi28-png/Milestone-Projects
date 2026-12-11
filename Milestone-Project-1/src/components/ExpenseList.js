
function ExpenseList({ transactions, onDelete, onEdit, onExport }) {
  return (
    <div className="history">
      <div className="history-header">
        <h2>Transaction History</h2>

        <button
          type="button"
          className="export-btn"
          onClick={onExport}
          disabled={transactions.length === 0}
        >
          Export CSV
        </button>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-message">
          No transactions yet. Add your first transaction!
        </p>
      ) : (
        transactions.map((transaction) => (
          <div
            className={`transaction ${transaction.type}`}
            key={transaction.id}
          >
            <div className="transaction-details">
              <h3>{transaction.title}</h3>

              <p>Category: {transaction.category}</p>

              <p>Date: {transaction.date}</p>
            </div>

            <div className="transaction-actions">
              <span className={transaction.type}>
                {transaction.type === "income" ? "+" : "-"}
                ${Number(transaction.amount).toFixed(2)}
              </span>

              <div className="action-buttons">
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => onEdit(transaction)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDelete(transaction.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;
