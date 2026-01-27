import { pool } from "../db.js";

export const getPayments = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.payments ORDER BY created_at DESC`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.payments WHERE id=$1`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Payment not found" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getPaymentByBooking = async (req, res) => {
  try {
    const { booking_id } = req.params;
    const result = await pool.query(
      `SELECT * FROM public.payments WHERE booking_id=$1`,
      [booking_id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Payment not found for booking" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createPayment = async (req, res) => {
  try {
    const {
      booking_id,
      base_rent,
      extra_km_charge,
      fuel_charge,
      damage_charge,
      deposit_amount,
      deposit_refund,
      total_amount,
      payment_status,
      payment_method,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO public.payments
       (booking_id, base_rent, extra_km_charge, fuel_charge, damage_charge,
        deposit_amount, deposit_refund, total_amount, payment_status, payment_method)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING *`,
      [
        booking_id,
        base_rent ?? 0,
        extra_km_charge ?? 0,
        fuel_charge ?? 0,
        damage_charge ?? 0,
        deposit_amount ?? 0,
        deposit_refund ?? 0,
        total_amount ?? 0,
        payment_status ?? "PENDING",
        payment_method ?? null,
      ]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updatePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { payment_status, payment_method, total_amount } = req.body;

    const result = await pool.query(
      `UPDATE public.payments
       SET payment_status = COALESCE($1, payment_status),
           payment_method = COALESCE($2, payment_method),
           total_amount = COALESCE($3, total_amount)
       WHERE id=$4
       RETURNING *`,
      [payment_status, payment_method, total_amount, id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Payment not found" });

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deletePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `DELETE FROM public.payments WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0)
      return res.status(404).json({ success: false, message: "Payment not found" });

    res.json({ success: true, message: "Payment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
