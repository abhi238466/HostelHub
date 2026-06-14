import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import Admin from "../models/Admin.js";
import Student from "../models/Student.js";
import Warden from "../models/Warden.js";

import Otp from "../models/Otp.js";
import { sendOTP } from "../utils/sendEmail.js";

const generateToken = (user, role) => {
  return jwt.sign(
    {
      id: user._id,
      role: role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// ================= SEND OTP =================
export const sendOtp = async (req, res) => {
  try {
    let { email, role } = req.body;
    email = email.toLowerCase().trim();

    // 🔥 ADMIN के लिए DB check नहीं करेंगे
    if (role === "admin") {
  const allowedEmails = process.env.ADMIN_EMAILS
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (!allowedEmails.includes(email)) {
    return res.status(400).json({
      message: "Email not allowed for admin",
    });
  }

  
} 
else {
  let user;

  if (role === "student") {
    user = await Student.findOne({ email });
  } 
  else if (role === "warden") {
    user = await Warden.findOne({ email });
  }

  if (!user) {
    return res.status(400).json({
      message: `${role} account not found`,
    });
  }
}

    // 🔥 OTP logic
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await Otp.deleteMany({ email });

    await Otp.create({
      email,
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    await sendOTP(email, otp);

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= VERIFY OTP =================
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({ email, otp });

    if (!record) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (record.expiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    res.json({ message: "OTP verified" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    let { email, password, role } = req.body;

    email = email.toLowerCase().trim();

    let user = null;

    if (role === "admin") {
      user = await Admin.findOne({ email });
    } 
    else if (role === "student") {
      user = await Student.findOne({ email });
    } 
    else if (role === "warden") {
      user = await Warden.findOne({ email });
    }

    if (!user) {
      return res.status(400).json({
        message: `This email is not registered as ${role}`,
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password",
      });
    }

    const token = generateToken(user, role);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        email: user.email,
        role: role,
      },
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= RESET PASSWORD (OTP CHECK ADD) =================
export const resetPassword = async (req, res) => {
  try {
    let { email, newPassword, otp, role } = req.body;
    email = email.toLowerCase().trim();

    // 🔥 OTP VERIFY
    const record = await Otp.findOne({ email, otp });

    if (!record) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    if (record.expiresAt < Date.now()) {
      return res.status(400).json({
        message: "OTP expired",
      });
    }

    // 🔥 ROLE BASED USER FIND
    let user;

    if (role === "admin") {
      user = await Admin.findOne({ email });
    } 
    else if (role === "student") {
      user = await Student.findOne({ email });
    } 
    else if (role === "warden") {
      user = await Warden.findOne({ email });
    }

    if (!user) {
      return res.status(400).json({
        message: `${role} account not found`,
      });
    }

    // 🔐 PASSWORD HASH
    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();

    // 🧹 OTP delete after use
    await Otp.deleteMany({ email });

    res.json({
      message: "Password updated successfully",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= REGISTER ADMIN =================
export const registerAdmin = async (req, res) => {
  try {
    let { first_name, last_name, email, password } = req.body;

email = email.toLowerCase().trim();

const allowedEmails = process.env.ADMIN_EMAILS
  .split(",")
  .map((e) => e.trim().toLowerCase());

    if (!allowedEmails.includes(email)) {
      return res.status(403).json({
        message: "You are not allowed to create admin account",
      });
    }

    const existing = await Admin.findOne({ email });

    if (existing) {
      return res.status(400).json({
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Admin.create({
      admin_id: "A" + Date.now(),
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    res.status(201).json({
      message: "Admin created successfully",
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};