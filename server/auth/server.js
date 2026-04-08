// server/auth/server.js
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import { connectSQL } from "./config/sql.config.js";
import authRouter from "./authRoute/auth.Router.js";
import { errorHandler } from "../common/customError.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.AUTH_PORT || 3001; // <--- unique port per service

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Health
app.get("/", (req, res) => res.json({ service: "auth-service", ok: true }));

// Auth routing
app.use("/auth", authRouter);

// Middleware must be last
app.use(errorHandler);

// Start service
(async () => {
  try {
    await connectSQL();
    app.listen(PORT, () => {
      console.log(`🚀 Auth service running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Auth service failed to start:", err.message);
  }
})();
