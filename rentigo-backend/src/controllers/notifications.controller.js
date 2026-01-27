import { pool } from "../db.js";

export const getNotifications = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.notifications ORDER BY created_at DESC LIMIT 200`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getNotificationsByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.notifications WHERE user_id=$1 ORDER BY created_at DESC`,
      [user_id]
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getNotificationById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.notifications WHERE id=$1`,
      [id]
    );
    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Notification not found" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createNotification = async (req, res) => {
  try {
    const { user_id, type, title, message } = req.body;

    const result = await pool.query(
      `INSERT INTO public.notifications (user_id, type, title, message)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [user_id, type, title, message]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const markNotificationRead = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE public.notifications SET is_read=true WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Notification not found" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM public.notifications WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Notification not found" });

    res.json({ success: true, message: "Notification deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
