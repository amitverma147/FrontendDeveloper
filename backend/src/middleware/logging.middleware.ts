import morgan from "morgan";
import { Request, Response } from "express";

// Morgan logging configuration
export const morganMiddleware = morgan(
  (tokens, req: Request, res: Response) => {
    return JSON.stringify({
      method: tokens.method(req, res),
      url: tokens.url(req, res),
      status: tokens.status(req, res),
      responseTime: `${tokens["response-time"](req, res)} ms`,
      contentLength: tokens.res(req, res, "content-length"),
      userAgent: tokens["user-agent"](req, res),
      ip: tokens["remote-addr"](req, res),
      timestamp: new Date().toISOString(),
      ...(process.env.NODE_ENV === "development" && {
        body: req.body
          ? JSON.stringify(req.body).substring(0, 200) + "..."
          : undefined,
        query: req.query ? JSON.stringify(req.query) : undefined,
        params: req.params ? JSON.stringify(req.params) : undefined,
      }),
    });
  },
  {
    skip: (req: Request, _res: Response) => {
      // Skip logging for health checks and static files
      return req.url === "/health" || req.url?.startsWith("/api-docs");
    },
    stream: {
      write: (message) => {
        // Parse the JSON message and log it with appropriate level
        try {
          const logData = JSON.parse(message.trim());

          if (logData.status >= 400) {
            console.error("🔴 HTTP Error:", logData);
          } else if (logData.status >= 300) {
            console.warn("🟡 HTTP Warning:", logData);
          } else {
            console.log("🟢 HTTP Request:", logData);
          }
        } catch (error) {
          // Fallback to regular logging if JSON parsing fails
          console.log(message.trim());
        }
      },
    },
  }
);

// Development format (more verbose)
export const morganDev = morgan("dev");

// Production format (concise)
export const morganProd = morgan("combined");

// Get the appropriate Morgan middleware based on environment
export const getMorganMiddleware = () => {
  return process.env.NODE_ENV === "production" ? morganProd : morganMiddleware;
};
