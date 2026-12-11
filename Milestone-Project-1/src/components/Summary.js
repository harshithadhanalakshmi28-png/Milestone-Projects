
function Summary({ income, expense, balance }) {
  return (
    <div className="summary-section">
      <h2>Financial Summary</h2>

      <div className="summary">
        <div className="summary-card">
          <h3>Total Income</h3>
          <p className="income">
            ${income.toFixed(2)}
          </p>
        </div>

        <div className="summary-card">
          <h3>Total Expenses</h3>
          <p className="expense">
            ${expense.toFixed(2)}
          </p>
        </div>

        <div className="summary-card">
          <h3>Balance</h3>
          <p className={balance >= 0 ? "income" : "expense"}>
            ${balance.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Summary;
