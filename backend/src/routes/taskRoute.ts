import { Router } from "express";
import { TaskControllers } from "../controllers/taskController.js";

const taskRoute = Router();

taskRoute.post("/", TaskControllers.createTask);
taskRoute.get("/", TaskControllers.getAll);
taskRoute.put("/:id", TaskControllers.updateTask);
taskRoute.delete("/:id", TaskControllers.delete);

export default taskRoute;
