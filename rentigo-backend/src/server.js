import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import usersRoutes from "./routes/users.routes.js";
import vehiclesRoutes from "./routes/vehicles.routes.js";
import bookingsRoutes from "./routes/bookings.routes.js";
import tripsRoutes from "./routes/trips.routes.js";
import gpsRoutes from "./routes/gps.routes.js";
import paymentsRoutes from "./routes/payments.routes.js";
import notificationsRoutes from "./routes/notifications.routes.js";
import damageRoutes from "./routes/damage.routes.js";
import inspectionsRoutes from "./routes/inspections.routes.js";
import otpRoutes from "./routes/otp.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "✅ Rentigo API Running" }));

// ✅ All routes
app.use("/api/users", usersRoutes);
app.use("/api/vehicles", vehiclesRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/trips", tripsRoutes);
app.use("/api/gps", gpsRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/damage", damageRoutes);
app.use("/api/inspections", inspectionsRoutes);
app.use("/api/otp", otpRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
