import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";

const OTP_EXPIRY_MIN = 5;
const MAX_ATTEMPTS = 5;

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

/* ================= SEND OTP ================= */
export const sendOtp = async (req, res) => {
  try {
    const { mobile } = req.body;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ message: "Invalid mobile number" });
    }

    const otp = generateOTP();
    const otpHash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MIN * 60 * 1000);

    // invalidate previous OTPs
    await pool.query(
      `UPDATE otp_sessions
       SET is_used = true
       WHERE mobile = $1`,
      [mobile]
    );

    await pool.query(
      `INSERT INTO otp_sessions (mobile, otp_hash, expires_at)
       VALUES ($1, $2, $3)`,
      [mobile, otpHash, expiresAt]
    );

    // 🔴 TEMP: replace with SMS gateway
    console.log("OTP for testing:", otp);

    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* ================= VERIFY OTP ================= */
export const verifyOtp = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const result = await pool.query(
      `SELECT *
       FROM otp_sessions
       WHERE mobile = $1 AND is_used = false
       ORDER BY created_at DESC
       LIMIT 1`,
      [mobile]
    );

    if (result.rowCount === 0) {
      return res.status(400).json({ message: "OTP not found" });
    }

    const session = result.rows[0];

    if (new Date() > session.expires_at) {
      return res.status(400).json({ message: "OTP expired" });
    }

    if (session.attempts >= MAX_ATTEMPTS) {
      return res.status(400).json({ message: "Too many attempts" });
    }

    const isValid = await bcrypt.compare(otp, session.otp_hash);

    if (!isValid) {
      await pool.query(
        `UPDATE otp_sessions
         SET attempts = attempts + 1
         WHERE id = $1`,
        [session.id]
      );

      return res.status(400).json({ message: "Invalid OTP" });
    }

    await pool.query(
      `UPDATE otp_sessions
       SET is_used = true
       WHERE id = $1`,
      [session.id]
    );

    const token = jwt.sign(
      { mobile },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
