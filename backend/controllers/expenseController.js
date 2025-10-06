import User from "../models/User.js";
import Expense from "../models/Expense.js";
import xlsx from "xlsx";
import jwt from "jsonwebtoken";

//add Expense category
const addExpense = async (req, res) => {
  const userId = req.user.id;
  try {
    const { icon, category, amount, date } = req.body;

    if (!icon || !category || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({
      userId,
      icon,
      category,
      amount,
      date: new Date(date),
    });
    await newExpense.save();
    console.log("✅ Expense added successfully:", newExpense);
    res
      .status(201)
      .json({ message: "New Expense added successfully", Expense: newExpense });
  } catch (error) {
    console.log("❌ Error in adding Expense", error.message);
    res
      .status(500)
      .json({ message: "Error in adding Expense", error: error.message });
  }
};

//get Expense category
const getAllExpense = async (req, res) => {
  const userId = req.user.id;
  try {
    const expenses = await Expense.find({ userId }).sort({ date: -1 });
    if (expenses.length === 0) {
      return res.status(200).json({ message: "No Expense categories found", Expense: [] });
    }
    console.log("✅ Fetched all expenses:", expenses.length);
    res
      .status(200)
      .json({ message: "Expense categories retrieved successfully", Expense: expenses });
  } catch (error) {
    console.log("❌ Error in getting Expense categories", error.message);
    res
      .status(500)
      .json({ message: "Error in getting Expense categories", error: error.message });
  }
};

// deleteExpense category
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    await Expense.findByIdAndDelete(req.params.id);
    console.log("✅ Deleted expense:", req.params.id);
    res.status(200).json({ message: "Expense category deleted successfully" });
  } catch (error) {
    console.log("❌ Error in deleting Expense", error.message);
    res
      .status(500)
      .json({
        message: "Error in deleting Expense category",
        error: error.message,
      });
  }
};

//    downloadExpenseExcel
const downloadExpenseExcel = async (req, res) => {
  const userId = req.user.id;
  try {
    //excel data
    const expenses = await Expense.find({ userId }).sort({ date: -1 });
    const data = expenses.map((item) => ({
      Category: item.category,
      Amount: item.amount,
      Date: item.date.toISOString().split("T")[0], // Format date to YYYY-MM-DD
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Expense");
    xlsx.writeFile(wb, "expense_details.xlsx"); 
    res.download("expense_details.xlsx");
  } catch (error) {
    console.log("❌ Error in downloading Expense data", error.message);
    res
      .status(500)
      .json({
        message: "Error in downloading Expense data",
        error: error.message,
      });
  }
};

export { addExpense, getAllExpense, deleteExpense, downloadExpenseExcel };
