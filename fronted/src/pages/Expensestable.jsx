import React from 'react';

function Expensestable({ expense, handleDeleteExpense }) {
  return (
    <div className='expense-list'>

      <h2 style={{ marginBottom: "10px" }}>Transactions</h2>

      {
        expense.length === 0 ? (
          <p>No expenses yet</p>
        ) : (
          expense.map((item) => (
            <div key={item._id} className='expense-item'>

                 <div 
                className='expense-amount'
                style={{
                  color: Number(item.amount) > 0 ? "#27ae60" : "#e74c3c",
                  fontWeight: "bold"
                }}
              >
                ₹ {item.amount}
              </div>

              

              <div className='expense-description'>
                {item.text || "No Description"}
              </div>


              <button 
                className='delete-button' 
                onClick={() => handleDeleteExpense(item._id)}
              >
                ✖
              </button>

             

            </div>
          ))
        )
      }

    </div>
  );
}

export default Expensestable;