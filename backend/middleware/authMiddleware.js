import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    console.log("❌ No token provided");
    return res.status(401).json({ message: "Unauthorized - Token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    console.log("✅ Token verified for:", req.user.email);
    next();
  } catch (error) {
    console.log("❌ Error verifying token:", error.message);
    return res.status(401).json({ message: "Unauthorized - Invalid token", error: error.message });
  }
};

export { protect };
