import { Router } from "express";
import { API_VERSION, type DependencyStatus, type HealthCheckResponse } from "@traceai/shared";
import { env } from "../config/env.js";
import { checkDatabaseHealth } from "../lib/prisma.js";
import { checkRedisHealth } from "../lib/redis.js";

export interface HealthDependencies {
  checkDatabase: () => Promise<DependencyStatus>;
  checkRedis: () => Promise<DependencyStatus>;
}

const defaultDeps: HealthDependencies = {
  checkDatabase: checkDatabaseHealth,
  checkRedis: checkRedisHealth,
};

export function createHealthRouter(deps: HealthDependencies = defaultDeps): Router {
  const router = Router();

  router.get("/", async (_req, res, next) => {
    try {
      const [database, redis] = await Promise.all([
        deps.checkDatabase(),
        deps.checkRedis(),
      ]);

      const isHealthy = database.status === "connected";
      const payload: HealthCheckResponse = {
        status: isHealthy ? "ok" : "degraded",
        service: "traceai-api",
        version: API_VERSION,
        environment: env.NODE_ENV,
        uptimeSeconds: Number(process.uptime().toFixed(2)),
        timestamp: new Date().toISOString(),
        dependencies: {
          database,
          redis,
        },
      };

      res.status(isHealthy ? 200 : 503).json(payload);
    } catch (error) {
      next(error);
    }
  });

  return router;
}

