import type { Server as HttpServer } from "node:http";
import { Server as SocketIOServer } from "socket.io";
import { env } from "../config/env.js";
import { logger } from "../lib/logger.js";

export function initSocketServer(httpServer: HttpServer): SocketIOServer {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    logger.info("WebSocket client connected", { socketId: socket.id });

    socket.emit("system:connected", {
      message: "Connected to TraceAI real-time stream",
      timestamp: new Date().toISOString(),
    });

    socket.on("disconnect", (reason) => {
      logger.info("WebSocket client disconnected", { socketId: socket.id, reason });
    });
  });

  return io;
}

