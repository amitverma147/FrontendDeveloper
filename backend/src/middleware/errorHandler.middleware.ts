import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors.js";

interface ErrorResponse {
  status: string;
  message: string;
  stack?: string;
  errors?: any[];
}

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let error: AppError;

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    const messages = Object.values((err as any).errors).map(
      (val: any) => val.message
    );
    error = new AppError(`Invalid input data: ${messages.join(". ")}`, 400);
  }

  // Handle Mongoose duplicate field errors
  else if ((err as any).code === 11000) {
    const field = Object.keys((err as any).keyValue)[0];
    error = new AppError(
      `Duplicate field value: ${field}. Please use another value!`,
      400
    );
  }

  // Handle Mongoose cast errors
  else if (err.name === "CastError") {
    error = new AppError("Invalid data format", 400);
  }

  // Handle JWT errors
  else if (err.name === "JsonWebTokenError") {
    error = new AppError("Invalid token. Please log in again!", 401);
  } else if (err.name === "TokenExpiredError") {
    error = new AppError("Your token has expired! Please log in again.", 401);
  }

  // Handle custom AppError
  else if (err instanceof AppError) {
    error = err;
  }

  // Handle other errors
  else {
    error = new AppError("Something went wrong!", 500);
  }

  // Log error in development
  if (process.env.NODE_ENV === "development") {
    console.error("ERROR 💥:", err);
  }

  // Send error response
  const errorResponse: ErrorResponse = {
    status: error.status,
    message: error.message,
  };

  // Include stack trace in development
  if (process.env.NODE_ENV === "development") {
    errorResponse.stack = err.stack;
  }

  res.status(error.statusCode).json(errorResponse);
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
