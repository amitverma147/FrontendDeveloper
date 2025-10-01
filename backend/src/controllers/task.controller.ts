import { Response, NextFunction } from "express";
import Task from "../models/task.model.js";
import { ValidationError, NotFoundError } from "../utils/errors.js";
import { asyncHandler } from "../middleware/errorHandler.middleware.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

const createTask = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const { title, description } = req.body;
    const userId = req.user._id;

    if (!title) {
      throw new ValidationError("Title is required");
    }

    const newTask = new Task({
      title,
      description,
      user: userId,
    });

    await newTask.save();

    res.status(201).json({
      status: "success",
      message: "Task created successfully",
      data: {
        task: {
          id: newTask._id,
          title: newTask.title,
          description: newTask.description,
          completed: newTask.completed,
          createdAt: newTask.createdAt,
          updatedAt: newTask.updatedAt,
        },
      },
    });
  }
);

const getTasks = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const userId = req.user._id;
    const { page = "1", limit = "10", search, completed } = req.query;

    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);

    const query: any = { user: userId };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (completed !== undefined) {
      query.completed = completed === "true";
    }

    const tasks = await Task.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip((pageNum - 1) * limitNum)
      .exec();

    const count = await Task.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        tasks: tasks.map((task) => ({
          id: task._id,
          title: task.title,
          description: task.description,
          completed: task.completed,
          createdAt: task.createdAt,
          updatedAt: task.updatedAt,
        })),
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: count,
          pages: Math.ceil(count / limitNum),
        },
      },
    });
  }
);

const getTask = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const userId = req.user._id;

    const task = await Task.findOne({ _id: id, user: userId });

    if (!task) {
      throw new NotFoundError("Task not found");
    }

    res.status(200).json({
      status: "success",
      data: {
        task: {
          id: task._id,
          title: task.title,
          description: task.description,
          completed: task.completed,
          createdAt: task.createdAt,
          updatedAt: task.updatedAt,
        },
      },
    });
  }
);

const updateTask = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const { title, description, completed } = req.body;
    const userId = req.user._id;

    if (!title && description === undefined && completed === undefined) {
      throw new ValidationError("At least one field is required to update");
    }

    const updateData: any = {};
    if (title) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (completed !== undefined) updateData.completed = completed;

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, user: userId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      throw new NotFoundError("Task not found");
    }

    res.status(200).json({
      status: "success",
      message: "Task updated successfully",
      data: {
        task: {
          id: updatedTask._id,
          title: updatedTask.title,
          description: updatedTask.description,
          completed: updatedTask.completed,
          updatedAt: updatedTask.updatedAt,
        },
      },
    });
  }
);

const deleteTask = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const { id } = req.params;
    const userId = req.user._id;

    const deletedTask = await Task.findOneAndDelete({ _id: id, user: userId });

    if (!deletedTask) {
      throw new NotFoundError("Task not found");
    }

    res.status(200).json({
      status: "success",
      message: "Task deleted successfully",
    });
  }
);

export default { createTask, getTasks, getTask, updateTask, deleteTask };
