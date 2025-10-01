import app from "./index.js";
import { connectDB } from "./config/database.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    console.log("🚀 Starting Task Management Backend Server...");
    console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`📡 Port: ${PORT}`);

    // Connect to database
    console.log("📦 Connecting to MongoDB...");
    await connectDB();
    console.log("✅ Connected to MongoDB successfully");

    // Start the server
    const server = app.listen(PORT, () => {
      console.log("🎉 Server started successfully!");
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📖 API Documentation: http://localhost:${PORT}/api-docs`);
      console.log(`💚 Health Check: http://localhost:${PORT}/health`);
      console.log("📝 HTTP request logging is active");
    });

    // Graceful shutdown
    const gracefulShutdown = (signal: string) => {
      console.log(`\n🛑 Received ${signal}. Starting graceful shutdown...`);
      console.log("🔄 Closing HTTP server...");

      server.close((err) => {
        if (err) {
          console.error("❌ Error during server shutdown:", err);
          process.exit(1);
        }

        console.log("✅ HTTP server closed successfully");
        console.log("👋 Graceful shutdown completed");
        process.exit(0);
      });

      // Force shutdown after 10 seconds
      setTimeout(() => {
        console.error("⚠️  Forced shutdown after timeout");
        process.exit(1);
      }, 10000);
    };

    // Handle process signals
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));
    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));

    // Handle unhandled promise rejections
    process.on("unhandledRejection", (err: any) => {
      console.error("💥 Unhandled Promise Rejection:", err);
      console.error("📊 Error stack:", err?.stack);
      gracefulShutdown("unhandledRejection");
    });

    // Handle uncaught exceptions
    process.on("uncaughtException", (err: any) => {
      console.error("💥 Uncaught Exception:", err);
      console.error("📊 Error stack:", err?.stack);
      process.exit(1);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    console.error(
      "📊 Error details:",
      error instanceof Error ? error.stack : error
    );
    process.exit(1);
  }
};

// Start the server
startServer();

export default app;
