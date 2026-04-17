import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { handleSuccess,handleError} from '../utlis';
import { ToastContainer } from 'react-toastify';
import Expensestable from './Expensestable';
import ExpenseTrackerForm from './ExpenseTrackerForm';
import ExpenseDetails from './ExpenseDetails';

function Home() {

  const [loggedInUser,setLoggedInUser]=useState('');
  const[expense,setExpenses]=useState([])
  const[expenseamount,setexpenseamount]=useState(0)
  const[incomeAmt,setIncomeAmt]=useState(0)

  const navigate=useNavigate()

  useEffect(()=>{
  // getting local storage data

  setLoggedInUser(  localStorage.getItem("loggedInUser"))


  },[])

  

  useEffect(() => {

  const amounts = expense.map(item => Number(item.amount));

  const income = amounts
    .filter(amount => amount > 0)
    .reduce((acc, curr) => acc + curr, 0);

  const expenseAmt = amounts
    .filter(amount => amount < 0)
    .reduce((acc, curr) => acc + curr, 0);

  const total = income + expenseAmt;

  setIncomeAmt(income);
  setexpenseamount(expenseAmt);

  console.log("Income:", income);
  console.log("Expense:", expenseAmt);
  console.log("Total:", total);

}, [expense]);


  const handleLogout=(e)=>{
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("User Loggedout")
    setTimeout(() => {
      navigate("/login")
    }, 1000);


  }

  const fetchexpenses=async()=>{
    try{

      const url="http://localhost:3000/expense";

      const headers={
        "Authorization" : localStorage.getItem('token')

      }

      const response=await fetch(url,{headers})

      if(response.status===403){
        navigate("/login");
        return;
      }

      const result=await response.json();
      console.log(result.data)
      setExpenses(result.data)
    

    }catch(error){
      console.log(error)
    }
  }


  useEffect(()=>{

    fetchexpenses()

  },[])

const addexpenses = async (expenseData) => {
  try {
    const url = "http://localhost:3000/expense";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Authorization": localStorage.getItem('token'),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(expenseData)
    });

    if (response.status === 403) {
      navigate("/login");
      return;
    }

    await response.json();

   
    fetchexpenses();
    handleSuccess("Expense added successfully");

  } catch (error) {
    console.log(error);
  }
};
  

const handleDeleteExpense = async (expenseId) => {
  try {
    const url = `http://localhost:3000/expense/${expenseId}`;

    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        "Authorization": localStorage.getItem('token')
      }
    });

    const result = await response.json();
    console.log(result);

    fetchexpenses();
    handleSuccess("Expense deleted successfully");

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="app">
  
  <div className="header">
    <h1>Welcome {loggedInUser} to Our ExpenseTracker Website</h1>
    <button onClick={handleLogout}>Logout</button>
  </div>

  <ExpenseDetails 
    income={incomeAmt} 
    expense={expenseamount} 
    total={incomeAmt + expenseamount}
  />

  <div className="main">
    <ExpenseTrackerForm addexpenses={addexpenses} />
    <Expensestable 
      expense={expense} 
      handleDeleteExpense={handleDeleteExpense}
    />
  </div>

  <ToastContainer/>
</div>
  )
}

export default Home
