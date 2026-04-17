const userModel = require("../models/user.models");

const addExpenses = async (req, res) => {
  const body = req.body;
  const { _id } = req.user;

  try {
    const userData = await userModel.findByIdAndUpdate(
      _id,
      {
        $push: { expenses: body },
      },
      {
        new: true,
      }, //for returning the updated body
    );

    return res.status(200).json({
      message: "Expense added successfully",
      success: true,
      data: userData?.expenses,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong",
      error: err,
      success: false,
    });
  }
};

const fetchExpenses = async (req, res) => {


  const { _id } = req.user;

  try {
    const userData = await userModel.findById(_id).select('expenses');

    return res.status(200).json({
      message: "Expense fetch successfully",
      success: true,
      data: userData?.expenses,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong",
      error: err,
      success: false,
    });
  }

};


const deleteExpenses = async (req, res) => {
  const { _id } = req.user;
  const { expenseId } = req.params;

  try {
    const userData = await userModel.findByIdAndUpdate(
      _id,
      {
        $pull: { expenses: { _id: expenseId } },
      },
      {
        new: true,
      }
    );

    return res.status(200).json({
      message: "Expense deleted successfully",
      success: true,
      data: userData.expenses,
    });

  } catch (err) {
    console.log(err); 

    return res.status(500).json({
      message: "Something went wrong",
      error: err.message,
      success: false,
    });
  }
};

module.exports = { addExpenses, fetchExpenses, deleteExpenses };
