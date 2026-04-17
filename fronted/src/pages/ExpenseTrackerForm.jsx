import React, { useState } from 'react'
import { handleError } from '../utlis';

function ExpenseTrackerForm({addexpenses}) {

    const[expenseInfo,setexpenseinfo]=useState({text:"",amount:""})


    const handleChange = (e) => {
  const { name, value } = e.target;

  setexpenseinfo((prev) => ({
    ...prev,
    [name]: value
  }));
};


const handleExpense=(e)=>{
    e.preventDefault()
    console.log("expsne submit")
    
const{text,amount}=expenseInfo;
if(!text || !amount){
    handleError("All fields are required")
    return;
}

setTimeout(() => {
  
    setexpenseinfo({text:"",amount:""})
    
}, 1000);

    addexpenses(expenseInfo)
}


  return (
     <>
      <div className="container">
        <h1>Expense Tracker</h1>
        <form onSubmit={handleExpense}>
          

          <div>
            <label htmlFor="Email">Expense Description</label>
            <input
              type="text"
              name="text"
              id=""
              onChange={handleChange}
              autoFocus
              placeholder="Enter your Expense Description..."
              value={expenseInfo.text}
            />
          </div>

          <div>
            <label htmlFor="password">Amount</label>
            <input
              type=""
              name="amount"
              id=""
              onChange={handleChange}
              autoFocus
              placeholder="Enter your Amount, Expense(-ve) Income (+ve) "
              value={expenseInfo.amount}
            />
          </div>

        

        

          <button type="submit">Add Expense</button>
         
        </form>
      </div>
    </>
  )
}

export default ExpenseTrackerForm
