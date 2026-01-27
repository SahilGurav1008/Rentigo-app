import { pool } from "../db.js";

export const getGeofenceEvents = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.geofence_events ORDER BY created_at DESC LIMIT 200`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getGeofenceEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.geofence_events WHERE id=$1`,
      [id]
    );
    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Event not found" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getGeofenceByTrip = async (req, res) => {
  try {
    const { trip_id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.geofence_events WHERE trip_id=$1 ORDER BY created_at DESC`,
      [trip_id]
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createGeofenceEvent = async (req, res) => {
  try {
    const { trip_id, event_type, lat, lng, message } = req.body;

    const result = await pool.query(
      `INSERT INTO public.geofence_events (trip_id, event_type, lat, lng, message)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [trip_id, event_type, lat ?? null, lng ?? null, message ?? null]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteGeofenceEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM public.geofence_events WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Event not found" });

    res.json({ success: true, message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
