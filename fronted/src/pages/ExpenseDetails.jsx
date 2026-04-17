import React from 'react'

function ExpenseDetails({ income, expense, total }) {
  return (
    <div className="details">
      <div>
        <h3>Balance</h3>
        <p>₹ {total}</p>
      </div>

      <div>
        <h3>Income</h3>
        <p className="income">₹ {income}</p>
      </div>

      <div>
        <h3>Expense</h3>
        <p className="expense">₹ {expense}</p>
      </div>
    </div>
  );
}

export default ExpenseDetails
