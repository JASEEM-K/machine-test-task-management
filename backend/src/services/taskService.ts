import TaskModel from "../models/taskModel.js";
import type { ICreateTask, IUpdateTask } from "../utils/global.types.js";

export class TaskService {
    async create({
        status = "To Do",
        priority = "normal",
        ...params
    }: ICreateTask) {
        const task = await TaskModel.create({ status, priority, ...params });
        return task;
    }
    async update(id: string, params: IUpdateTask) {
        const task = await TaskModel.findByIdAndUpdate(id, params, {
            new: true,
        });
        if (!task) {
            throw new Error("Task not found");
        }
        return task;
    }
    async delete(id: string) {
        const task = await TaskModel.findByIdAndDelete(id);
        if (!task) {
            throw new Error("Task not found");
        }
        return task;
    }
    async get() {
        const tasks = await TaskModel.find();
        return tasks;
    }
}
