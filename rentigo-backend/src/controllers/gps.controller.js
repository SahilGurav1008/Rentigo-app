import { pool } from "../db.js";

// ✅ GET all gps logs
export const getGpsLogs = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.gps_logs ORDER BY recorded_at DESC LIMIT 500`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET by id
export const getGpsLogById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.gps_logs WHERE id=$1`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "GPS log not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET gps logs by trip
export const getGpsByTrip = async (req, res) => {
  try {
    const { trip_id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.gps_logs WHERE trip_id=$1 ORDER BY recorded_at DESC`,
      [trip_id]
    );

    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ CREATE gps log
export const createGpsLog = async (req, res) => {
  try {
    const { trip_id, lat, lng, inside_geofence } = req.body;

    if (!trip_id || lat == null || lng == null) {
      return res.status(400).json({
        success: false,
        message: "trip_id, lat, lng are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO public.gps_logs (trip_id, lat, lng, inside_geofence)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [trip_id, lat, lng, inside_geofence ?? true]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ DELETE gps log
export const deleteGpsLog = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM public.gps_logs WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "GPS log not found" });
    }

    res.json({ success: true, message: "GPS log deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
