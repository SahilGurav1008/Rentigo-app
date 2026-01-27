import express from "express";
import {
  getGpsLogs,
  getGpsLogById,
  getGpsByTrip,
  createGpsLog,
  deleteGpsLog,
} from "../controllers/gps.controller.js";

const router = express.Router();

// ✅ GET all gps logs
router.get("/", getGpsLogs);

// ✅ GET gps log by id
router.get("/:id", getGpsLogById);

// ✅ GET gps logs by trip
router.get("/trip/:trip_id", getGpsByTrip);

// ✅ POST create gps log
router.post("/", createGpsLog);

// ✅ DELETE gps log
router.delete("/:id", deleteGpsLog);

export default router;
