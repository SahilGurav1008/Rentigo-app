import { pool } from "../db.js";

// ✅ GET all damage reports
export const getDamageReports = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.damage_reports ORDER BY created_at DESC`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET damage report by ID
export const getDamageReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.damage_reports WHERE id=$1`,
      [id]
    );

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Damage report not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET damage reports by booking id
export const getDamageByBooking = async (req, res) => {
  try {
    const { booking_id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.damage_reports WHERE booking_id=$1 ORDER BY created_at DESC`,
      [booking_id]
    );

    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ CREATE damage report
export const createDamageReport = async (req, res) => {
  try {
    const {
      booking_id,
      trip_id,
      reported_by,
      description,
      estimated_cost,
      final_cost,
      status,
    } = req.body;

    if (!booking_id || !reported_by || !description) {
      return res.status(400).json({
        success: false,
        message: "booking_id, reported_by, description are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO public.damage_reports
       (booking_id, trip_id, reported_by, description, estimated_cost, final_cost, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
      [
        booking_id,
        trip_id ?? null,
        reported_by,
        description,
        estimated_cost ?? 0,
        final_cost ?? 0,
        status ?? "REPORTED",
      ]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ UPDATE damage report
export const updateDamageReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { description, estimated_cost, final_cost, status } = req.body;

    const result = await pool.query(
      `UPDATE public.damage_reports
       SET description = COALESCE($1, description),
           estimated_cost = COALESCE($2, estimated_cost),
           final_cost = COALESCE($3, final_cost),
           status = COALESCE($4, status)
       WHERE id=$5
       RETURNING *`,
      [description, estimated_cost, final_cost, status, id]
    );

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Damage report not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ DELETE damage report
export const deleteDamageReport = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM public.damage_reports WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Damage report not found" });
    }

    res.json({ success: true, message: "Damage report deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
