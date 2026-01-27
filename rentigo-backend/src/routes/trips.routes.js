import express from "express";
import {
  getTrips,
  getTripById,
  getTripsByOwner,
  getTripsByRenter,
  createTrip,
  updateTrip,
  endTrip,
  deleteTrip,
} from "../controllers/trips.controller.js";

const router = express.Router();

// ✅ GET all trips
router.get("/", getTrips);

// ✅ GET trip by id
router.get("/:id", getTripById);

// ✅ GET trips by owner / renter
router.get("/owner/:owner_id", getTripsByOwner);
router.get("/renter/:renter_id", getTripsByRenter);

// ✅ CREATE trip
router.post("/", createTrip);

// ✅ UPDATE trip
router.put("/:id", updateTrip);

// ✅ END trip
router.put("/:id/end", endTrip);

// ✅ DELETE trip
router.delete("/:id", deleteTrip);

export default router;
