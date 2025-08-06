import { TaskService } from "../services/taskService.js";
import type { Request, Response } from "express";

export class TaskControllers {
    static async createTask(req: Request, res: Response) {
        try {
            const { title, description, priority, dueDate, status } = req.body;
            console.log("Date" + dueDate);
            const service = new TaskService();
            const task = await service.create({
                title,
                description,
                priority: priority ?? "Medium",
                dueDate: new Date(dueDate),
                status: status ?? "To Do",
            });
            res.status(201).json({
                message: "Task Created",
                status: "success",
                data: task,
            });
            return;
        } catch (error) {
            console.log("Error in creating task", error);
            res.status(500).json({
                status: "error",
                message: "something weng wrong",
            });
        }
    }

    static async updateTask(req: Request, res: Response) {
        try {
            const { title, description, priority, dueDate, status } = req.body;
            const taskId = req.params.id;
            if (!taskId) {
                res.status(400).json({
                    status: "error",
                    message: "task id is not provided",
                });
                return;
            }
            const service = new TaskService();
            const task = await service.update(taskId, {
                title,
                description,
                priority,
                dueDate,
                status,
            });
            res.status(201).json({
                message: "Task updated",
                status: "success",
                data: task,
            });
            return;
        } catch (error) {
            console.log("Error in updating task", error);
            res.status(500).json({
                status: "error",
                message: "something weng wrong",
            });
        }
    }
    static async delete(req: Request, res: Response) {
        try {
            const taskId = req.params.id;
            if (!taskId) {
                res.status(400).json({
                    status: "error",
                    message: "task id is not provided",
                });
                return;
            }
            const service = new TaskService();
            const task = await service.delete(taskId);
            res.status(201).json({
                message: "Task deleted",
                status: "success",
                data: task,
            });
            return;
        } catch (error) {
            console.log("Error in deleting task", error);
            res.status(500).json({
                status: "error",
                message: "something weng wrong",
            });
        }
    }
    static async getAll(req: Request, res: Response) {
        try {
            const service = new TaskService();
            const tasks = await service.get();
            res.status(201).json({
                message: "Getting all the tasks",
                status: "success",
                data: tasks,
            });
            return;
        } catch (error) {
            console.log("Error in getting task", error);
            res.status(500).json({
                status: "error",
                message: "something weng wrong",
            });
        }
    }
}
