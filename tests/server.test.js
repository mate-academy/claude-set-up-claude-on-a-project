const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const express = require("express");

const app = require("../server");

test("server.js exports an Express app", () => {
  assert.strictEqual(typeof app, "function");
  assert.strictEqual(typeof app.use, "function");
  assert.strictEqual(typeof app.listen, "function");
});

test("requiring server.js does not call listen()", () => {
  const serverPath = require.resolve("../server");
  const originalListen = express.application.listen;
  let listenCalls = 0;
  express.application.listen = function () {
    listenCalls += 1;
  };

  delete require.cache[serverPath];
  try {
    require("../server");
  } finally {
    express.application.listen = originalListen;
  }

  assert.strictEqual(listenCalls, 0);
});

test("GET an unknown path returns 404", async () => {
  const res = await request(app).get("/nope");

  assert.strictEqual(res.status, 404);
});

test("users router is mounted at /users", async () => {
  const res = await request(app).get("/users");

  assert.strictEqual(res.status, 200);
});

test("health router is mounted at /health", async () => {
  const res = await request(app).get("/health");

  assert.strictEqual(res.status, 200);
});

test("express.json() parses a valid JSON body", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "Json Parser", email: `json-${Date.now()}@example.com` });

  assert.strictEqual(res.status, 201);
});

test("malformed JSON body is rejected with 400", async () => {
  const res = await request(app)
    .post("/users")
    .set("Content-Type", "application/json")
    .send('{"name":');

  assert.strictEqual(res.status, 400);
});
