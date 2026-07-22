import mongoose from "mongoose";
import { config } from "dotenv";
import { User } from "./models/userSchema.js";
import { Auction } from "./models/auctionSchema.js";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.join(__dirname, "config", "config.env") });

const show = async () => {
  try {
    console.log("Connecting to database at:", process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log("\n--- USERS IN DATABASE ---");
    const users = await User.find({}, "userName email role");
    if (users.length === 0) {
      console.log("No users found.");
    } else {
      console.table(users.map(u => ({ Name: u.userName, Email: u.email, Role: u.role })));
    }

    console.log("\n--- AUCTIONS IN DATABASE ---");
    const auctions = await Auction.find({}, "title startingBid currentBid");
    if (auctions.length === 0) {
      console.log("No auctions found.");
    } else {
      console.table(auctions.map(a => ({ Title: a.title, Start: a.startingBid, Current: a.currentBid })));
    }

    process.exit();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

show();
