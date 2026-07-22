import mongoose from "mongoose";
import { config } from "dotenv";
import { User } from "../models/userSchema.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.join(__dirname, "..", "config", "config.env") });

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const adminExists = await User.findOne({ email: "admin@gmail.com" });
    if (adminExists) {
      console.log("Admin already exists!");
      process.exit();
    }

    const admin = await User.create({
      userName: "Super Admin",
      email: "admin@gmail.com",
      password: "admin1234",
      phone: "03001234567",
      address: "Admin Office",
      role: "Super Admin",
      profileImage: {
        public_id: "admin_placeholder",
        url: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg"
      }
    });

    console.log("Super Admin created successfully!");
    console.log("Email: admin@gmail.com");
    console.log("Password: admin1234");
    
    process.exit();
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();
