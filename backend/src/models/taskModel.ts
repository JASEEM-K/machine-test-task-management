import mongoose from "mongoose";
import type { TaskDocument } from "../utils/global.types.js";

const taskSchema = new mongoose.Schema<TaskDocument>({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: false,
    },
    priority: {
        type: String,
    },
    status: {
        type: String,
    },
    dueDate: {
        type: Date,
    },
});

const TaskModel = mongoose.model<TaskDocument>("Task", taskSchema);
export default TaskModel;
