import { Redis } from "ioredis";
import type { DependencyStatus } from "@traceai/shared";
import { env } from "../config/env.js";
import { logger } from "./logger.js";

let redisClient: Redis | null = null;

export function getRedisClient(): Redis | null {
  if (!env.REDIS_URL) {
    return null;
  }

  if (!redisClient) {
    redisClient = new Redis(env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
      retryStrategy: () => null,
    });

    redisClient.on("error", (err: Error) => {
      logger.warn("Redis connection error", { error: err.message });
    });
  }

  return redisClient;
}

export async function checkRedisHealth(): Promise<DependencyStatus> {
  const client = getRedisClient();
  if (!client) {
    return {
      status: "not_configured",
      latencyMs: null,
      message: "REDIS_URL is not set",
    };
  }

  const start = performance.now();
  try {
    if (client.status === "wait" || client.status === "end") {
      await client.connect();
    }
    const pong = await client.ping();
    const latencyMs = Number((performance.now() - start).toFixed(2));
    return {
      status: pong === "PONG" ? "connected" : "disconnected",
      latencyMs,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Redis connection failed";
    return {
      status: "disconnected",
      latencyMs: null,
      message,
    };
  }
}

export async function disconnectRedis(): Promise<void> {
  if (redisClient) {
    await redisClient.quit().catch(() => {
      redisClient?.disconnect();
    });
    redisClient = null;
  }
}

