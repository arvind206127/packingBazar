import express from "express";
const router = express.Router();
import getAllCategories from "../controllers/getAllCatagories.js";

router.get("/categories", getAllCategories);

export default router;