import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger.js";

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const requestId =
    (typeof req.headers["x-request-id"] === "string" && req.headers["x-request-id"]) ||
    crypto.randomUUID();

  res.setHeader("x-request-id", requestId);
  res.locals.requestId = requestId;

  const start = performance.now();
  res.on("finish", () => {
    const durationMs = Number((performance.now() - start).toFixed(2));
    logger.info("HTTP request completed", {
      requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs,
    });
  });

  next();
}

