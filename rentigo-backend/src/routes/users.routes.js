import express from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/users.controller.js";

const router = express.Router();

// ✅ GET all users
router.get("/", getUsers);

// ✅ GET user by id
router.get("/:id", getUserById);

// ✅ CREATE user
router.post("/", createUser);

// ✅ UPDATE user
router.put("/:id", updateUser);

// ✅ DELETE user
router.delete("/:id", deleteUser);

export default router;
