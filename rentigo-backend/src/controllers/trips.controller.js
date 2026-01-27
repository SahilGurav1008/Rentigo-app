import { pool } from "../db.js";

// ✅ GET all trips
export const getTrips = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.trips ORDER BY created_at DESC`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET trip by id
export const getTripById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.trips WHERE id=$1`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Trip not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET trips by owner
export const getTripsByOwner = async (req, res) => {
  try {
    const { owner_id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.trips WHERE owner_id=$1 ORDER BY created_at DESC`,
      [owner_id]
    );

    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET trips by renter
export const getTripsByRenter = async (req, res) => {
  try {
    const { renter_id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.trips WHERE renter_id=$1 ORDER BY created_at DESC`,
      [renter_id]
    );

    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ CREATE trip
export const createTrip = async (req, res) => {
  try {
    const { booking_id, vehicle_id, renter_id, owner_id } = req.body;

    if (!booking_id || !vehicle_id || !renter_id || !owner_id) {
      return res.status(400).json({
        success: false,
        message: "booking_id, vehicle_id, renter_id, owner_id are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO public.trips (booking_id, vehicle_id, renter_id, owner_id)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [booking_id, vehicle_id, renter_id, owner_id]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ UPDATE trip status/location
export const updateTrip = async (req, res) => {
  try {
    const { id } = req.params;
    const { trip_status, total_distance_km, geo_violations_count } = req.body;

    const result = await pool.query(
      `UPDATE public.trips
       SET trip_status = COALESCE($1, trip_status),
           total_distance_km = COALESCE($2, total_distance_km),
           geo_violations_count = COALESCE($3, geo_violations_count),
           updated_at = now()
       WHERE id=$4
       RETURNING *`,
      [trip_status, total_distance_km, geo_violations_count, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Trip not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ END trip
export const endTrip = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE public.trips
       SET trip_status='ENDED', ended_at=now(), updated_at=now()
       WHERE id=$1
       RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Trip not found" });
    }

    res.json({ success: true, message: "Trip ended", data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ DELETE trip
export const deleteTrip = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM public.trips WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Trip not found" });
    }

    res.json({ success: true, message: "Trip deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
