import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

const jwtAuth = (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token)
      return res.status(401).json({ message: "Missing token" });

    const decoded = jwt.verify(token, ACCESS_SECRET);

    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default jwtAuth;