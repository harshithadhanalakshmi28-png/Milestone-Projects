
function CategorySummary({ transactions }) {
  const categoryTotals = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((totals, transaction) => {
      const category = transaction.category;

      totals[category] =
        (totals[category] || 0) + Number(transaction.amount);

      return totals;
    }, {});

  const categories = Object.entries(categoryTotals);

  return (
    <div className="category-summary">
      <h2>Expense Breakdown by Category</h2>

      {categories.length === 0 ? (
        <p className="empty-message">
          No expense data available yet.
        </p>
      ) : (
        categories.map(([category, total]) => {
          const totalExpenses = categories.reduce(
            (sum, item) => sum + item[1],
            0
          );

          const percentage =
            totalExpenses > 0 ? (total / totalExpenses) * 100 : 0;

          return (
            <div className="category-item" key={category}>
              <div className="category-info">
                <span>{category}</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <div className="category-bar">
                <div
                  className="category-progress"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>

              <small>{percentage.toFixed(1)}%</small>
            </div>
          );
        })
      )}
    </div>
  );
}

export default CategorySummary;
