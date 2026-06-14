import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";
import Admin from "./models/Admin.js";

// fix path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.argv[2];
    const password = process.argv[3];

    if (!email || !password) {
      console.log("❌ Use: node src/createAdmin.js email password");
      process.exit();
    }

    // check existing
    const existing = await Admin.findOne({ email });

    if (existing) {
      console.log("❌ Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      admin_id: "A" + Date.now(),
      first_name: "Admin",
      last_name: "User",
      email,
      password: hashedPassword,
      role: "admin",
    });

    console.log("✅ Admin Created:", admin.email);
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();