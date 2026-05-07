import authRepo from "../authRepository/auth.Repository.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

const ACCESS_EXPIRES = "15m";
const REFRESH_EXPIRES = "7d";

const COOKIE_SECURE =
  (process.env.COOKIE_SECURE || "false").toLowerCase() === "true";

const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS || "10", 10);

/* ================= TOKEN HELPERS ================= */

const generateAccessToken = (id) =>
  jwt.sign({ id }, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRES });

const generateRefreshToken = (id) =>
  jwt.sign({ id }, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRES });

const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: COOKIE_SECURE,
    sameSite: "Lax",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: COOKIE_SECURE,
    sameSite: "Lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

/* ================= CONTROLLER ================= */

const authController = {
  async login(req, res, next) {
    try {
      const { identifier, password } = req.body;

      const isEmail = identifier.includes("@");

      const userRow = isEmail
        ? await authRepo.findByEmail(identifier)
        : await authRepo.findByUsername(identifier);

      if (!userRow)
        return res.status(401).json({ message: "Invalid credentials" });

      const matched = await bcrypt.compare(password, userRow.password);
      if (!matched)
        return res.status(401).json({ message: "Invalid credentials" });

      const accessToken = generateAccessToken(userRow.id);
      const refreshToken = generateRefreshToken(userRow.id);

      setAuthCookies(res, accessToken, refreshToken);

      return res.json({
        message: "Login successful",
        user: {
          id: userRow.id,
          name: userRow.name,
          email: userRow.email,
          username: userRow.username,
        },
      });
    } catch (err) {
      next(err);
    }
  },

  /* ================= REFRESH ================= */
  async refresh(req, res, next) {
    try {
      const token = req.cookies?.refreshToken;

      if (!token)
        return res.status(401).json({ message: "Missing refresh token" });

      const decoded = jwt.verify(token, REFRESH_SECRET);

      const newAccessToken = generateAccessToken(decoded.id);

      res.cookie("accessToken", newAccessToken, {
        httpOnly: true,
        secure: COOKIE_SECURE,
        sameSite: "Lax",
        maxAge: 15 * 60 * 1000,
      });

      return res.json({ message: "Access token refreshed" });
    } catch (err) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }
  },

  /* ================= ME ================= */
  async me(req, res, next) {
    try {
      if (!req.userId)
        return res.status(401).json({ message: "Not authenticated" });

      const user = await authRepo.findById(req.userId);
      if (!user)
        return res.status(404).json({ message: "User not found" });

      return res.json({ user });
    } catch (err) {
      next(err);
    }
  },

  /* ================= LOGOUT ================= */
  async logout(req, res, next) {
    try {
      res.clearCookie("accessToken", {
        httpOnly: true,
        secure: COOKIE_SECURE,
        sameSite: "Lax",
      });

      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: COOKIE_SECURE,
        sameSite: "Lax",
      });

      res.json({ message: "Logged out successfully" });
    } catch (err) {
      next(err);
    }
  },

  /* ================= GET ALL USERS ================= */
  async getAllUsers(req, res, next) {
    try {
      const users = await authRepo.getAllUsers();
      return res.status(200).json({ data: users });
    } catch (err) {
      next(err);
    }
  },


  /* ================= CREATE ADMIN ================= */
  async createAdmin(req, res, next) {
    try {
      const { name, email, username, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          message: "Email and password are required",
        });
      }

      // 🔐 hash password
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

      // ✅ Efficient check
      const userExists = await authRepo.isAnyUserExists();

      if (userExists) {
        return res.status(403).json({
          message: "Admin already exists",
        });
      }

      // 🧠 create user
      const newUser = await authRepo.createUser({
        name,
        email,
        username,
        passwordHash,
      });

      return res.status(201).json({
        message: "Admin created successfully",
        user: newUser,
      });
    } catch (err) {
      next(err);
    }
  }
};

export default authController;