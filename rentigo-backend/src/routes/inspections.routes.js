import express from "express";
import {
  getInspections,
  getInspectionById,
  createInspection,
  deleteInspection,
  getInspectionImages,
  addInspectionImage,
  deleteInspectionImage,
} from "../controllers/inspections.controller.js";

const router = express.Router();

router.get("/", getInspections);
router.get("/:id", getInspectionById);
router.post("/", createInspection);
router.delete("/:id", deleteInspection);

// Images
router.get("/:id/images", getInspectionImages);
router.post("/:id/images", addInspectionImage);
router.delete("/image/:image_id", deleteInspectionImage);

export default router;
