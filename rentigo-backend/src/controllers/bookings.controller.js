import { pool } from "../db.js";

export const getBookings = async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM public.bookings ORDER BY created_at DESC`);
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`SELECT * FROM public.bookings WHERE id=$1`, [id]);
    if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Booking not found" });
    res.json({ success: true, data: result.rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const getBookingsByRenter = async (req, res) => {
  try {
    const { renter_id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.bookings WHERE renter_id=$1 ORDER BY created_at DESC`,
      [renter_id]
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const getBookingsByVehicle = async (req, res) => {
  try {
    const { vehicle_id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.bookings WHERE vehicle_id=$1 ORDER BY created_at DESC`,
      [vehicle_id]
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const createBooking = async (req, res) => {
  try {
    const {
      vehicle_id,
      renter_id,
      start_time,
      end_time,
      estimated_distance_km,
    } = req.body;

    if (!vehicle_id || !renter_id || !start_time || !end_time) {
      return res.status(400).json({ success: false, message: "vehicle_id, renter_id, start_time, end_time required" });
    }

    const result = await pool.query(
      `INSERT INTO public.bookings
       (vehicle_id, renter_id, start_time, end_time, estimated_distance_km)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [vehicle_id, renter_id, start_time, end_time, estimated_distance_km ?? null]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, approved_by_owner, owner_notes } = req.body;

    const result = await pool.query(
      `UPDATE public.bookings
       SET status = COALESCE($1, status),
           approved_by_owner = COALESCE($2, approved_by_owner),
           owner_notes = COALESCE($3, owner_notes),
           updated_at = now()
       WHERE id=$4
       RETURNING *`,
      [status, approved_by_owner, owner_notes, id]
    );

    if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Booking not found" });
    res.json({ success: true, data: result.rows[0] });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`DELETE FROM public.bookings WHERE id=$1 RETURNING *`, [id]);
    if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Booking not found" });
    res.json({ success: true, message: "Booking deleted" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};
