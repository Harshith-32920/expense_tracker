import express from "express";
import {
    addIncome,
    getAllIncome,
    deleteIncome,
    downloadIncomeExcel
} from "../controllers/incomeController.js";
import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post("/add",protect,addIncome);
router.get("/get",protect,getAllIncome);
router.delete("/delete/:id",protect,deleteIncome);
router.get("/download",protect,downloadIncomeExcel);

export default router;
