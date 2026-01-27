import express from "express";
import {
  getDamageReports,
  getDamageReportById,
  getDamageByBooking,
  createDamageReport,
  updateDamageReport,
  deleteDamageReport,
} from "../controllers/damage.controller.js";

const router = express.Router();

router.get("/", getDamageReports);
router.get("/booking/:booking_id", getDamageByBooking);
router.get("/:id", getDamageReportById);

router.post("/", createDamageReport);
router.put("/:id", updateDamageReport);
router.delete("/:id", deleteDamageReport);

export default router;
