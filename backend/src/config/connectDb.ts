import mongoose from "mongoose";
import { MONGO_URI } from "../utils/env.js";

export const connectDB = async () => {
    try {
        const res = await mongoose.connect(MONGO_URI);
        console.log(`DB is connected to ${res.connection.host}`);
    } catch (error) {
        console.log("Error Connecting DB >> ", error);
    }
};
