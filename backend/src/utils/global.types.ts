import type mongoose from "mongoose";

export interface TaskDocument extends mongoose.Document {
    _id: mongoose.Types.ObjectId;
    title: string;
    description: string;
    status: string;
    priority: string;
    dueDate: Date;
}

export interface ICreateTask {
    title: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate: Date;
}

export interface IUpdateTask {
    title?: string;
    description?: string;
    status?: string;
    priority?: string;
    dueDate?: Date;
}
