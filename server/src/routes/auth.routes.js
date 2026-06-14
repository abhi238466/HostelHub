import express from "express";
import { 
  login, 
  resetPassword, 
  registerAdmin,
  sendOtp,       // 🔥 NEW
  verifyOtp      // 🔥 NEW
} from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/reset-password", resetPassword);
router.post("/register-admin", registerAdmin);

// 🔥 NEW ROUTES (OTP)
router.post("/send-otp", sendOtp);
router.post("/verify-otp", verifyOtp);

export default router;