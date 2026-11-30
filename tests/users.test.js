const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

test("GET /health returns ok", async () => {
  const res = await request(app).get("/health");

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, "ok");
});

test("GET /users returns a list of users", async () => {
  const res = await request(app).get("/users");

  assert.strictEqual(res.status, 200);
  assert.ok(Array.isArray(res.body));
  assert.ok(res.body.length >= 1);
});

test("GET /users/:id returns 404 for a user that does not exist", async () => {
  const res = await request(app).get("/users/9999");

  assert.strictEqual(res.status, 404);
});

test("POST /users with no body returns 400", async () => {
  const res = await request(app).post("/users").send({});

  assert.strictEqual(res.status, 400);
});

test("DELETE /users/:id removes only that user", async () => {
  const created = await request(app)
    .post("/users")
    .send({ name: "Temp User", email: "temp@example.com" });
  const { id } = created.body;
  const before = await request(app).get("/users");

  const res = await request(app).delete(`/users/${id}`);
  assert.strictEqual(res.status, 204);

  const after = await request(app).get("/users");
  assert.deepStrictEqual(
    after.body,
    before.body.filter((user) => user.id !== id)
  );

  const missing = await request(app).get(`/users/${id}`);
  assert.strictEqual(missing.status, 404);
});

test("DELETE /users/:id returns 404 for a user that does not exist", async () => {
  const before = await request(app).get("/users");
  const res = await request(app).delete("/users/9999");

  assert.strictEqual(res.status, 404);
  assert.strictEqual(res.body.error, "User not found");

  const after = await request(app).get("/users");
  assert.deepStrictEqual(after.body, before.body);
});
