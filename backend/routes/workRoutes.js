import express from "express";
import { dashboardData } from "../controllers/workController.js";

const router = express.Router();

router.get("/dashboard", dashboardData);

export default router;
