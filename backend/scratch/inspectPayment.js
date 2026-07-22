import mongoose from "mongoose";
import { config } from "dotenv";
import { User } from "../models/userSchema.js";
import { PaymentProof } from "../models/commissionProofSchema.js";
import { Auction } from "../models/auctionSchema.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.join(__dirname, "..", "config", "config.env") });

const inspect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    console.log("\n--- USERS & UNPAID COMMISSION ---");
    const users = await User.find({}, "userName email role unpaidCommission");
    console.table(users.map(u => ({
      ID: u._id.toString(),
      Name: u.userName,
      Email: u.email,
      Role: u.role,
      UnpaidCommission: u.unpaidCommission
    })));

    console.log("\n--- SEARCHING USER BY PHONE: 03255189189 ---");
    const targetUser = await User.findOne({ phone: "03255189189" });
    if (targetUser) {
      console.log("Found User:", {
        ID: targetUser._id.toString(),
        Name: targetUser.userName,
        Email: targetUser.email,
        Phone: targetUser.phone,
        Role: targetUser.role
      });
    } else {
      console.log("No user found with phone 03255189189");
    }

    console.log("\n--- ALL AUCTIONS WITH DETAILS ---");
    const auctions = await Auction.find({});
    console.table(auctions.map(a => ({
      ID: a._id.toString(),
      Title: a.title,
      CreatedBy: a.createdBy.toString(),
      StartTime: a.startTime,
      EndTime: a.endTime,
      CurrentBid: a.currentBid,
      HighestBidder: a.highestBidder ? a.highestBidder.toString() : "None",
      CommissionCalculated: a.commissionCalculated,
      BidsCount: a.bids.length,
      IsActiveNow: new Date(a.endTime) > Date.now()
    })));

    process.exit();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

inspect();
