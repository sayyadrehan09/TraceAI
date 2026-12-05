import cors from "cors";
import express, { type Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { createHealthRouter, type HealthDependencies } from "./routes/health.js";
import { createSystemRouter } from "./routes/system.js";

export interface AppOptions {
  healthDeps?: HealthDependencies;
}

export function createApp(options: AppOptions = {}): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "2mb" }));
  app.use(requestLogger);

  const apiLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use("/api", apiLimiter);

  app.get("/", (_req, res) => {
    res.json({
      service: "traceai-api",
      docs: "/api/health",
    });
  });

  app.use("/api/health", createHealthRouter(options.healthDeps));
  app.use("/api/v1/system", createSystemRouter());

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

