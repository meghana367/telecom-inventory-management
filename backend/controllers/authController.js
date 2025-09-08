// backend/controllers/authController.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 🔑 Create default admin
export const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ username: "admin" });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await User.create({
        fullName: "Admin User",
        username: "admin",
        email: "admin@tims.com",
        phone: "9999999999",
        role: "Admin",
        password: hashedPassword, // 👈 save hashed password
      });
      console.log(
        "✅ Default admin created (username: admin, password: admin123)"
      );
    }
  } catch (err) {
    console.error("❌ Failed to create default admin:", err.message);
  }
};

// 🔑 Login
export const loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      _id: user._id,
      fullName: user.fullName,
      username: user.username,
      role: user.role,
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
