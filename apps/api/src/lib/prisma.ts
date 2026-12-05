import { PrismaClient } from "@prisma/client";
import type { DependencyStatus } from "@traceai/shared";
import { env } from "../config/env.js";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export async function checkDatabaseHealth(): Promise<DependencyStatus> {
  const start = performance.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    const latencyMs = Number((performance.now() - start).toFixed(2));
    return {
      status: "connected",
      latencyMs,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Database connection failed";
    return {
      status: "disconnected",
      latencyMs: null,
      message,
    };
  }
}

export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
}

