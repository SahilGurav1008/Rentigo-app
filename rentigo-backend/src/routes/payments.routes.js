import express from "express";
import {
  getPayments,
  getPaymentById,
  getPaymentByBooking,
  createPayment,
  updatePayment,
  deletePayment,
} from "../controllers/payments.controller.js";

const router = express.Router();

router.get("/", getPayments);
router.get("/booking/:booking_id", getPaymentByBooking);
router.get("/:id", getPaymentById);

router.post("/", createPayment);
router.put("/:id", updatePayment);
router.delete("/:id", deletePayment);

export default router;
