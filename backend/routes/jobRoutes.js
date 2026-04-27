import express from "express";
import {
  fetchJobs,
  fetchJob,
  addJob,
  editJob,
  removeJob,
} from "../controllers/jobController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", fetchJobs);
router.get("/:id", fetchJob);
router.post("/", authMiddleware, roleMiddleware("admin"), addJob);
router.put("/:id", authMiddleware, roleMiddleware("admin"), editJob);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), removeJob);

export default router;
