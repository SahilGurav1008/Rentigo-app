import express from "express";
import {
  getNotifications,
  getNotificationById,
  getNotificationsByUser,
  createNotification,
  markNotificationRead,
  deleteNotification,
} from "../controllers/notifications.controller.js";

const router = express.Router();

router.get("/", getNotifications);
router.get("/user/:user_id", getNotificationsByUser);
router.get("/:id", getNotificationById);

router.post("/", createNotification);
router.put("/:id/read", markNotificationRead);
router.delete("/:id", deleteNotification);

export default router;
