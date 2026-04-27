import express from "express";
import {
  applyToJob,
  myApplications,
  allApplications,
  changeApplicationStatus,
} from "../controllers/applicationController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/apply/:jobId", authMiddleware, applyToJob);
router.get("/my", authMiddleware, myApplications);
router.get("/", authMiddleware, roleMiddleware("admin"), allApplications);
router.patch("/:id/status", authMiddleware, roleMiddleware("admin"), changeApplicationStatus);

export default router;
