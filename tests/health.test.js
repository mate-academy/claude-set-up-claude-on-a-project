const test = require("node:test");
const assert = require("node:assert");
const express = require("express");
const request = require("supertest");

const healthRouter = require("../routes/health");

// Mount only the health router so these tests don't depend on server.js.
function buildApp() {
  const app = express();
  app.use("/health", healthRouter);
  return app;
}

test("GET /health returns 200 with a JSON body of exactly { status: 'ok' }", async () => {
  const res = await request(buildApp()).get("/health");

  assert.strictEqual(res.status, 200);
  assert.match(res.headers["content-type"], /^application\/json/);
  assert.deepStrictEqual(res.body, { status: "ok" });
});

test("GET /health/ with a trailing slash also returns { status: 'ok' }", async () => {
  const res = await request(buildApp()).get("/health/");

  assert.strictEqual(res.status, 200);
  assert.match(res.headers["content-type"], /^application\/json/);
  assert.deepStrictEqual(res.body, { status: "ok" });
});

test("POST /health is not handled by the router and returns 404", async () => {
  const res = await request(buildApp()).post("/health");

  assert.strictEqual(res.status, 404);
});
