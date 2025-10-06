import User from "../models/User.js";
import Income from "../models/Income.js";
import xlsx from "xlsx";
import jwt from "jsonwebtoken";

//add income source
const addIncome = async (req, res) => {
  const userId = req.user.id;
  try {
    const { icon, source, amount, date } = req.body;

    if (!icon || !source || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newIncome = new Income({
      userId,
      icon,
      source,
      amount,
      date: new Date(date),
    });
    await newIncome.save();
    res
      .status(201)
      .json({ message: "New Income added successfully", income: newIncome });
  } catch (error) {
    console.log("❌ Error in adding income", error.message);
    res
      .status(500)
      .json({ message: "Error in adding income", error: error.message });
  }
};

//get income source
const getAllIncome = async (req, res) => {
  const userId = req.user.id;
  try {
    const income = await Income.find({ userId }).sort({ date: -1 });
    if (income.length === 0) {
      return res.status(200).json({ message: "No income sources found", income: [] });
    }
    res
      .status(200)
      .json({ message: "Income sources retrieved successfully", income });
  } catch (error) {
    console.log("❌ Error in getting income sources", error.message);
    res
      .status(500)
      .json({ message: "Error in getting income sources", error: error.message });
  }
};

// deleteIncome source
const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);
    if (!income) {
      return res.status(404).json({ message: "Income not found" });
    }
    await Income.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Income source deleted successfully" });
  } catch (error) {
    console.log("❌ Error in deleting income source", error.message);
    res
      .status(500)
      .json({
        message: "Error in deleting income source",
        error: error.message,
      });
  }
};

//    downloadIncomeExcel
const downloadIncomeExcel = async (req, res) => {
  const userId = req.user.id;
  try {
    //excel data
    const income = await Income.find({ userId }).sort({ date: -1 });
    const data = income.map((item) => ({
      Source: item.source,
      Amount: item.amount,
      Date: item.date.toISOString().split("T")[0], // Format date to YYYY-MM-DD
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Income");
    xlsx.writeFile(wb, "income_details.xlsx"); 
    res.download("income_details.xlsx");
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Error in downloading income data",
        error: error.message,
      });
  }
};

export { addIncome, getAllIncome, deleteIncome, downloadIncomeExcel };
