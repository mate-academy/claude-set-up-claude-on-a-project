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

test("POST /users with valid input returns 201 with trimmed name and lowercased email", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "  Grace Hopper  ", email: "  GRACE@Example.com " });

  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.name, "Grace Hopper");
  assert.strictEqual(res.body.email, "grace@example.com");
  assert.ok(res.body.id);
});

test("POST /users rejects a missing or non-string name with 400", async () => {
  const missing = await request(app)
    .post("/users")
    .send({ email: "noname@example.com" });
  assert.strictEqual(missing.status, 400);
  assert.strictEqual(missing.body.error, "name is required");

  const numeric = await request(app)
    .post("/users")
    .send({ name: 123, email: "numeric@example.com" });
  assert.strictEqual(numeric.status, 400);
  assert.strictEqual(numeric.body.error, "name must be a string");
});

test("POST /users rejects a whitespace-only name with 400", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "   ", email: "blank@example.com" });

  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.body.error, "name is required");
});

test("POST /users rejects a name over 100 characters with 400", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "x".repeat(101), email: "long@example.com" });

  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.body.error, "name must be 100 characters or fewer");
});

test("POST /users rejects a missing or non-string email with 400", async () => {
  const missing = await request(app)
    .post("/users")
    .send({ name: "No Email" });
  assert.strictEqual(missing.status, 400);
  assert.strictEqual(missing.body.error, "email is required");

  const numeric = await request(app)
    .post("/users")
    .send({ name: "Numeric Email", email: 42 });
  assert.strictEqual(numeric.status, 400);
  assert.strictEqual(numeric.body.error, "email must be a string");
});

test("POST /users rejects malformed emails with 400", async () => {
  for (const email of ["foo", "a@b", "a b@c.com"]) {
    const res = await request(app)
      .post("/users")
      .send({ name: "Bad Email", email });

    assert.strictEqual(res.status, 400, `expected 400 for ${email}`);
    assert.strictEqual(res.body.error, "email must be a valid email address");
  }
});

test("POST /users rejects a duplicate email in a different case with 409", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "Ada Again", email: "ADA@example.com" });

  assert.strictEqual(res.status, 409);
  assert.strictEqual(res.body.error, "email is already registered");
});

test("GET /users/1 returns the seeded user", async () => {
  const res = await request(app).get("/users/1");

  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, {
    id: 1,
    name: "Ada Lovelace",
    email: "ada@example.com",
  });
});

test("GET /users/:id returns 404 for a non-numeric id", async () => {
  const res = await request(app).get("/users/abc");

  assert.strictEqual(res.status, 404);
  assert.deepStrictEqual(res.body, { error: "User not found" });
});

test("POST /users creates a user that appears in GET /users and GET /users/:id", async () => {
  const email = `roundtrip-${Date.now()}@example.com`;
  const created = await request(app)
    .post("/users")
    .send({ name: "Round Trip", email });

  assert.strictEqual(created.status, 201);
  const { id } = created.body;
  assert.ok(id);

  const list = await request(app).get("/users");
  assert.strictEqual(list.status, 200);
  assert.ok(
    list.body.some((user) => user.id === id && user.email === email),
    "created user should appear in GET /users",
  );

  const single = await request(app).get(`/users/${id}`);
  assert.strictEqual(single.status, 200);
  assert.deepStrictEqual(single.body, { id, name: "Round Trip", email });
});
