import { pool } from "../db.js";

export const getInspections = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.inspections ORDER BY created_at DESC`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getInspectionById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.inspections WHERE id=$1`,
      [id]
    );
    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Inspection not found" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createInspection = async (req, res) => {
  try {
    const { booking_id, trip_id, inspection_type, fuel_level, odometer_km, notes, created_by } = req.body;

    const result = await pool.query(
      `INSERT INTO public.inspections
       (booking_id, trip_id, inspection_type, fuel_level, odometer_km, notes, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [booking_id, trip_id ?? null, inspection_type, fuel_level ?? null, odometer_km ?? null, notes ?? null, created_by]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteInspection = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM public.inspections WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Inspection not found" });

    res.json({ success: true, message: "Inspection deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ images
export const getInspectionImages = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.inspection_images WHERE inspection_id=$1 ORDER BY position ASC`,
      [id]
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const addInspectionImage = async (req, res) => {
  try {
    const { id } = req.params; // inspection_id
    const { image_url, position } = req.body;

    const result = await pool.query(
      `INSERT INTO public.inspection_images (inspection_id, image_url, position)
       VALUES ($1,$2,$3) RETURNING *`,
      [id, image_url, position ?? 1]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteInspectionImage = async (req, res) => {
  try {
    const { image_id } = req.params;
    const result = await pool.query(
      `DELETE FROM public.inspection_images WHERE id=$1 RETURNING *`,
      [image_id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Inspection image not found" });

    res.json({ success: true, message: "Inspection image deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
