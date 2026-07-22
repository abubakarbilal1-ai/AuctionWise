import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "c:/Users/PMLS/Desktop/MERN_Stack_Auction_Platform-main/backend/config/config.env" });

const inspect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const bids = await mongoose.connection.db.collection("bids").find().toArray();
    console.log("BIDS IN DB:\n", JSON.stringify(bids, null, 2));
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

inspect();
