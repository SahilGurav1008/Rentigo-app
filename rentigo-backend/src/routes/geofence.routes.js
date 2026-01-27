import express from "express";
import {
  getGeofenceEvents,
  getGeofenceEventById,
  getGeofenceByTrip,
  createGeofenceEvent,
  deleteGeofenceEvent,
} from "../controllers/geofence.controller.js";

const router = express.Router();

router.get("/", getGeofenceEvents);
router.get("/trip/:trip_id", getGeofenceByTrip);
router.get("/:id", getGeofenceEventById);

router.post("/", createGeofenceEvent);
router.delete("/:id", deleteGeofenceEvent);

export default router;
