import { pool } from "../db.js";

// ✅ GET all users
export const getUsers = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.users ORDER BY created_at DESC`
    );

    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET user by id
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.users WHERE id=$1`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ CREATE user
export const createUser = async (req, res) => {
  try {
    const { full_name, mobile, email, role } = req.body;

    if (!full_name || !mobile || !role) {
      return res.status(400).json({
        success: false,
        message: "full_name, mobile, role are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO public.users (full_name, mobile, email, role)
       VALUES ($1,$2,$3,$4)
       RETURNING *`,
      [full_name, mobile, email ?? null, role]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ UPDATE user
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      full_name,
      mobile,
      email,
      dl_number,
      dl_image_url,
      dl_verified,
      profile_photo_url,
      is_active,
      role,
    } = req.body;

    const result = await pool.query(
      `UPDATE public.users
       SET full_name = COALESCE($1, full_name),
           mobile = COALESCE($2, mobile),
           email = COALESCE($3, email),
           dl_number = COALESCE($4, dl_number),
           dl_image_url = COALESCE($5, dl_image_url),
           dl_verified = COALESCE($6, dl_verified),
           profile_photo_url = COALESCE($7, profile_photo_url),
           is_active = COALESCE($8, is_active),
           role = COALESCE($9, role),
           updated_at = now()
       WHERE id=$10
       RETURNING *`,
      [
        full_name,
        mobile,
        email,
        dl_number,
        dl_image_url,
        dl_verified,
        profile_photo_url,
        is_active,
        role,
        id,
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ DELETE user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM public.users WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
