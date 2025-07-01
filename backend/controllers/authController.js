import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// REGISTER USER
const registerUser = async (req, res) => {
  const { fullName, email, password, profileImageUrl } = req.body;

  console.log("📝 Registration data received:", { fullName, email, profileImageUrl });

  if (!fullName || !email || !password) {
    console.log("❌ Missing fields in registration");
    return res.status(400).json({ message: "Please fill all fields" });
  }

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log("❌ User already exists:", email);
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      fullName,
      email,
      password,
      profileImageUrl,
    });

    if (user) {
      console.log("✅ Registered user:", user.email);
      console.log("✅ User profile image URL:", user.profileImageUrl);
      return res.status(201).json({
        _id: user._id,
        user,
        token: generateToken(user._id),
      });
    } else {
      console.log("❌ Failed to create user");
      return res.status(500).json({ message: "Failed to register user" });
    }
  } catch (error) {
    console.log("❌ Error in registerUser:", error.message);
    return res.status(500).json({
      message: "Error registering user",
      error: error.message,
    });
  }
};

// LOGIN USER
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    console.log("❌ Missing fields in login");
    return res.status(400).json({ message: "Please fill all fields" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      console.log("❌ User not found:", email);
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("❌ Invalid password for:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("✅ User logged in:", user.email);
    return res.status(200).json({
      _id: user._id,
      user,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.log("❌ Error logging in user:", error.message);
    return res.status(500).json({
      message: "Error logging in user",
      error: error.message,
    });
  }
};


// GET USER INFO
const getUserInfo = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      console.log("❌ User not found by ID");
      return res.status(404).json({ message: "User not found" });
    }
    console.log("✅ Fetched user info:", user.email);
    res.status(200).json(user);
  } catch (error) {
    console.log("❌ Error in getUserInfo:", error.message);
    res.status(500).json({
      message: "Error getting user info",
      error: error.message,
    });
  }
};

export { registerUser, loginUser, getUserInfo };
