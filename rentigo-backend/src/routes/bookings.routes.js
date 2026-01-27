import express from "express";
import {
  getBookings,
  getBookingById,
  getBookingsByRenter,
  getBookingsByVehicle,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../controllers/bookings.controller.js";

const router = express.Router();

router.get("/", getBookings);

// ✅ keep specific routes ABOVE "/:id"
router.get("/renter/:renter_id", getBookingsByRenter);
router.get("/vehicle/:vehicle_id", getBookingsByVehicle);

router.get("/:id", getBookingById);
router.post("/", createBooking);
router.put("/:id", updateBooking);
router.delete("/:id", deleteBooking);

export default router;
