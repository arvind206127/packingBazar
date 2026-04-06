import express from "express";
const router = express.Router();

import ragistrationController from "../controllers/ragistrationController.js";

router.post("/register", ragistrationController);

export default router;