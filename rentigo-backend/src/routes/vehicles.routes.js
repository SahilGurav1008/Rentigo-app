import express from "express";
import {
  getVehicles,
  getVehicleById,
  getVehiclesByOwner,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from "../controllers/vehicles.controller.js";

const router = express.Router();

// ✅ GET all vehicles
router.get("/", getVehicles);

// ✅ GET vehicle by id
router.get("/:id", getVehicleById);

// ✅ GET vehicles by owner
router.get("/owner/:owner_id", getVehiclesByOwner);

// ✅ CREATE vehicle
router.post("/", createVehicle);

// ✅ UPDATE vehicle
router.put("/:id", updateVehicle);

// ✅ DELETE vehicle
router.delete("/:id", deleteVehicle);

export default router;
