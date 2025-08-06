import "dotenv/config";
import express, { urlencoded } from "express";
import { FRONTEND_URL, PORT } from "./utils/env.js";
import { connectDB } from "./config/connectDb.js";
import taskRoute from "./routes/taskRoute.js";
import cors from "cors";

const app = express();

app.use(urlencoded({ extended: true }));
app.use(express.json());
app.use(
    cors({
        origin: FRONTEND_URL,
        credentials: true,
    })
);

app.use("/", (req, res, next) => {
    console.log(req.url, req.body);
    next();
});

app.use("/tasks", taskRoute);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});
