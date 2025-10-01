import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import authRouter from "./routes/Auth.route.js";
import taskRouter from "./routes/task.route.js";
import { errorHandler } from "./middleware/errorHandler.middleware.js";
import { swaggerSpec, swaggerUiOptions } from "./services/swagger.service.js";
import { getMorganMiddleware } from "./middleware/logging.middleware.js";

dotenv.config();

const app = express();

// HTTP Request Logging Middleware
app.use(getMorganMiddleware());

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Documentation
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, swaggerUiOptions)
);

// Health check endpoint
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Task Management Backend API is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development",
  });
});

// API routes will be added here when routes are created
app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);
// app.use('/api/users', userRoutes);
// app.use('/api/colleges', collegeRoutes);
// app.use('/api/events', eventRoutes);
// app.use('/api/requests', requestRoutes);
// app.use('/api/feedback', feedbackRoutes);

// Global error handling middleware (must be last)
app.use(errorHandler);

export default app;
