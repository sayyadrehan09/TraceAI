import http from "node:http";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";
import { disconnectDatabase } from "./lib/prisma.js";
import { disconnectRedis } from "./lib/redis.js";
import { initSocketServer } from "./socket/index.js";

const app = createApp();
const server = http.createServer(app);
const io = initSocketServer(server);

server.listen(env.PORT, () => {
  logger.info("TraceAI API server listening", {
    port: env.PORT,
    environment: env.NODE_ENV,
    corsOrigin: env.CORS_ORIGIN,
  });
});

async function shutdown(signal: string): Promise<void> {
  logger.info("Graceful shutdown initiated", { signal });

  io.close();
  server.close(async () => {
    await Promise.all([disconnectDatabase(), disconnectRedis()]);
    logger.info("Server and database connections closed");
    process.exit(0);
  });

  setTimeout(() => {
    logger.error("Forced shutdown after timeout");
    process.exit(1);
  }, 10_000).unref();
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

