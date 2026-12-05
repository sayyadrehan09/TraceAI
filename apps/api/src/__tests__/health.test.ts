import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { after, describe, it } from "node:test";
import { HealthCheckResponseSchema } from "@traceai/shared";
import { createApp } from "../app.js";

async function startTestServer(app: ReturnType<typeof createApp>) {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const address = server.address() as AddressInfo;
  return {
    server,
    baseUrl: `http://127.0.0.1:${address.port}`,
  };
}

describe("TraceAI API Phase 1 endpoints", () => {
  const servers: http.Server[] = [];

  after(async () => {
    await Promise.all(
      servers.map(
        (server) =>
          new Promise<void>((resolve, reject) => {
            server.close((err) => (err ? reject(err) : resolve()));
          }),
      ),
    );
  });

  it("GET /api/health returns 200 and ok status when database is connected", async () => {
    const app = createApp({
      healthDeps: {
        checkDatabase: async () => ({ status: "connected", latencyMs: 1.5 }),
        checkRedis: async () => ({ status: "connected", latencyMs: 0.8 }),
      },
    });
    const { server, baseUrl } = await startTestServer(app);
    servers.push(server);

    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 200);
    assert.ok(response.headers.get("x-request-id"));

    const body = HealthCheckResponseSchema.parse(await response.json());
    assert.equal(body.status, "ok");
    assert.equal(body.dependencies.database.status, "connected");
    assert.equal(body.dependencies.redis.status, "connected");
  });

  it("GET /api/health returns 503 and degraded status when database is disconnected", async () => {
    const app = createApp({
      healthDeps: {
        checkDatabase: async () => ({
          status: "disconnected",
          latencyMs: null,
          message: "ECONNREFUSED",
        }),
        checkRedis: async () => ({ status: "not_configured", latencyMs: null }),
      },
    });
    const { server, baseUrl } = await startTestServer(app);
    servers.push(server);

    const response = await fetch(`${baseUrl}/api/health`);
    assert.equal(response.status, 503);

    const body = HealthCheckResponseSchema.parse(await response.json());
    assert.equal(body.status, "degraded");
    assert.equal(body.dependencies.database.status, "disconnected");
  });

  it("GET /api/v1/system/info returns system capability metadata", async () => {
    const app = createApp();
    const { server, baseUrl } = await startTestServer(app);
    servers.push(server);

    const response = await fetch(`${baseUrl}/api/v1/system/info`);
    assert.equal(response.status, 200);
    const data = (await response.json()) as { name: string; phase: number };
    assert.equal(data.name, "TraceAI");
    assert.equal(data.phase, 1);
  });

  it("unknown routes return structured 404 JSON", async () => {
    const app = createApp();
    const { server, baseUrl } = await startTestServer(app);
    servers.push(server);

    const response = await fetch(`${baseUrl}/api/nonexistent`);
    assert.equal(response.status, 404);
    const body = (await response.json()) as { error: { code: string } };
    assert.equal(body.error.code, "NOT_FOUND");
  });
});

