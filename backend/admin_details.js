import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/userSchema.js";

dotenv.config({ path: "c:/Users/PMLS/Desktop/MERN_Stack_Auction_Platform-main/backend/config/config.env" });

const getAdminDetails = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const admin = await User.findOne({ role: "Super Admin" });
        if (admin) {
            console.log(JSON.stringify(admin, null, 2));
        } else {
            console.log("NO SUPERADMIN FOUND.");
        }
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

getAdminDetails();
