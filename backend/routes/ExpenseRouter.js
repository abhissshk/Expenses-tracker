const express=require("express")
const { fetchExpenses, addExpenses, deleteExpenses } = require("../controller/exprense.controller")
const Expenserouter=express.Router()


// fetch all expense of user
Expenserouter.get("/",fetchExpenses)

// add expenses
Expenserouter.post("/",addExpenses)

// delete expenses
Expenserouter.delete("/:expenseId",deleteExpenses)


module.exports=Expenserouter