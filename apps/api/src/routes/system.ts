import { Router } from "express";
import { API_VERSION, APP_NAME } from "@traceai/shared";

export function createSystemRouter(): Router {
  const router = Router();

  router.get("/info", (_req, res) => {
    res.json({
      name: APP_NAME,
      version: API_VERSION,
      phase: 1,
      capabilities: {
        auth: false,
        applications: false,
        otlpIngestion: false,
        anomalyDetection: false,
        aiInvestigation: false,
      },
      timestamp: new Date().toISOString(),
    });
  });

  return router;
}

