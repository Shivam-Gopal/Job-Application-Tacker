import express from "express";
import {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  addTask,
  toggleTask,
  addNote
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createApplication)
  .get(protect, getApplications);

router.route("/:id")
  .get(protect, getApplicationById)
  .put(protect, updateApplication)
  .delete(protect, deleteApplication);

router.post("/:id/tasks", protect, addTask);
router.patch("/:id/tasks/:taskId/toggle", protect, toggleTask);
router.post("/:id/notes", protect, addNote);

export default router;
