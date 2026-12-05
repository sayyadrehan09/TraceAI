import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import type { ApiError } from "@traceai/shared";
import { env } from "../config/env.js";
import { logger } from "../lib/logger.js";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export function notFoundHandler(req: Request, res: Response): void {
  const payload: ApiError = {
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
    requestId: typeof res.locals.requestId === "string" ? res.locals.requestId : undefined,
  };
  res.status(404).json(payload);
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const requestId = typeof res.locals.requestId === "string" ? res.locals.requestId : undefined;

  if (err instanceof ZodError) {
    const payload: ApiError = {
      error: {
        code: "VALIDATION_ERROR",
        message: "Request validation failed",
        details: err.flatten(),
      },
      requestId,
    };
    res.status(400).json(payload);
    return;
  }

  if (err instanceof AppError) {
    const payload: ApiError = {
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
      requestId,
    };
    res.status(err.statusCode).json(payload);
    return;
  }

  const message = err instanceof Error ? err.message : "Internal server error";
  logger.error("Unhandled request error", {
    requestId,
    error: message,
    stack: env.NODE_ENV === "development" && err instanceof Error ? err.stack : undefined,
  });

  const payload: ApiError = {
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: env.NODE_ENV === "production" ? "An unexpected error occurred" : message,
    },
    requestId,
  };
  res.status(500).json(payload);
}

