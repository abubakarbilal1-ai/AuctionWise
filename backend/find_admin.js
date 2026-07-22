import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/userSchema.js";

dotenv.config({ path: "c:/Users/PMLS/Desktop/MERN_Stack_Auction_Platform-main/backend/config/config.env" });

const findSuperAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const admins = await User.find({ role: "Super Admin" });
        if (admins.length > 0) {
            console.log("SUPERADMINS FOUND:");
            admins.forEach(admin => {
                console.log(`- ${admin.userName} (${admin.email})`);
            });
        } else {
            console.log("NO SUPERADMIN FOUND.");
        }
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

findSuperAdmin();
