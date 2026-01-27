import { pool } from "../db.js";

// ✅ GET all vehicles
export const getVehicles = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM public.vehicles ORDER BY created_at DESC`
    );
    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET vehicle by id
export const getVehicleById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.vehicles WHERE id=$1`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET vehicles by owner
export const getVehiclesByOwner = async (req, res) => {
  try {
    const { owner_id } = req.params;

    const result = await pool.query(
      `SELECT * FROM public.vehicles WHERE owner_id=$1 ORDER BY created_at DESC`,
      [owner_id]
    );

    res.json({ success: true, count: result.rowCount, data: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ CREATE vehicle
export const createVehicle = async (req, res) => {
  try {
    const {
      owner_id,
      vehicle_number,
      vehicle_name,
      vehicle_type,
      fuel_type,
      mileage_kmpl,
      efficiency_kmperkwh,
      base_rent_amount,
      base_distance_km,
      extra_rate_per_km,
      deposit_required_after_km,
      deposit_amount,
      geo_radius_km,
      geo_center_lat,
      geo_center_lng,
      status,
    } = req.body;

    if (!owner_id || !vehicle_number || !vehicle_name || !vehicle_type || !fuel_type) {
      return res.status(400).json({
        success: false,
        message: "owner_id, vehicle_number, vehicle_name, vehicle_type, fuel_type required",
      });
    }

    const result = await pool.query(
      `INSERT INTO public.vehicles
       (owner_id, vehicle_number, vehicle_name, vehicle_type, fuel_type,
        mileage_kmpl, efficiency_kmperkwh, base_rent_amount, base_distance_km,
        extra_rate_per_km, deposit_required_after_km, deposit_amount,
        geo_radius_km, geo_center_lat, geo_center_lng, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
       RETURNING *`,
      [
        owner_id,
        vehicle_number,
        vehicle_name,
        vehicle_type,
        fuel_type,
        mileage_kmpl ?? null,
        efficiency_kmperkwh ?? null,
        base_rent_amount ?? 500,
        base_distance_km ?? 10,
        extra_rate_per_km ?? 15,
        deposit_required_after_km ?? 15,
        deposit_amount ?? 0,
        geo_radius_km ?? 5,
        geo_center_lat ?? null,
        geo_center_lng ?? null,
        status ?? "AVAILABLE",
      ]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ UPDATE vehicle
export const updateVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const allowed = [
      "vehicle_number",
      "vehicle_name",
      "vehicle_type",
      "fuel_type",
      "mileage_kmpl",
      "efficiency_kmperkwh",
      "base_rent_amount",
      "base_distance_km",
      "extra_rate_per_km",
      "deposit_required_after_km",
      "deposit_amount",
      "geo_radius_km",
      "geo_center_lat",
      "geo_center_lng",
      "status",
      "is_verified",
    ];

    const fields = [];
    const values = [];

    allowed.forEach((key) => {
      if (req.body[key] !== undefined) {
        values.push(req.body[key]);
        fields.push(`${key}=$${values.length}`);
      }
    });

    if (fields.length === 0) {
      return res.status(400).json({ success: false, message: "No fields to update" });
    }

    values.push(id);
    const query = `
      UPDATE public.vehicles
      SET ${fields.join(", ")}, updated_at=now()
      WHERE id=$${values.length}
      RETURNING *
    `;

    const result = await pool.query(query, values);

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ DELETE vehicle
export const deleteVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM public.vehicles WHERE id=$1 RETURNING *`,
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: "Vehicle not found" });
    }

    res.json({ success: true, message: "Vehicle deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
