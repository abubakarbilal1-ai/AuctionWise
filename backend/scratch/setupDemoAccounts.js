import mongoose from "mongoose";
import { config } from "dotenv";
import { User } from "../models/userSchema.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.join(__dirname, "..", "config", "config.env") });

const setupDemoAccounts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // 1. Super Admin
    let admin = await User.findOne({ role: "Super Admin" });
    if (!admin) {
      admin = new User({
        userName: "Super Admin",
        email: "admin@gmail.com",
        password: "admin1234",
        phone: "03001234567",
        address: "Admin HQ",
        role: "Super Admin",
        profileImage: {
          public_id: "admin_placeholder",
          url: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg"
        }
      });
      await admin.save();
      console.log("Created Super Admin: admin@gmail.com / admin1234");
    } else {
      admin.password = "admin1234";
      await admin.save();
      console.log("Updated Super Admin password: admin@gmail.com / admin1234");
    }

    // 2. Auctioneer
    let auctioneer = await User.findOne({ email: "bilalabubakar784@gmail.com" });
    if (auctioneer) {
      auctioneer.password = "auctioneer1234";
      await auctioneer.save();
      console.log("Updated Auctioneer password: bilalabubakar784@gmail.com / auctioneer1234");
    } else {
      auctioneer = new User({
        userName: "bilal",
        email: "bilalabubakar784@gmail.com",
        password: "auctioneer1234",
        phone: "03009876543",
        address: "Auctioneer Street",
        role: "Auctioneer",
        profileImage: {
          public_id: "auctioneer_placeholder",
          url: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg"
        }
      });
      await auctioneer.save();
      console.log("Created Auctioneer: bilalabubakar784@gmail.com / auctioneer1234");
    }

    // 3. Bidder
    let bidder = await User.findOne({ email: "formywork293@gmail.com" });
    if (bidder) {
      bidder.password = "bidder1234";
      await bidder.save();
      console.log("Updated Bidder password: formywork293@gmail.com / bidder1234");
    } else {
      bidder = new User({
        userName: "rizwan",
        email: "formywork293@gmail.com",
        password: "bidder1234",
        phone: "03001112233",
        address: "Bidder Street",
        role: "Bidder",
        profileImage: {
          public_id: "bidder_placeholder",
          url: "https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg"
        }
      });
      await bidder.save();
      console.log("Created Bidder: formywork293@gmail.com / bidder1234");
    }

    process.exit(0);
  } catch (error) {
    console.error("Error setting up demo accounts:", error);
    process.exit(1);
  }
};

setupDemoAccounts();
