const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

test("GET /users/:id/card returns the card data for a user", async () => {
  const res = await request(app).get("/users/1/card");

  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, {
    id: 1,
    name: "Ada Lovelace",
    email: "ada@example.com",
    initials: "AL",
  });
});

test("GET /users/:id/card returns 404 for a user that does not exist", async () => {
  const res = await request(app).get("/users/9999/card");

  assert.strictEqual(res.status, 404);
  assert.strictEqual(res.body.error, "User not found");
});

test("GET /users/:id/card uses a single initial for a one-word name", async () => {
  const created = await request(app)
    .post("/users")
    .send({ name: "cher", email: "cher@example.com" });

  const res = await request(app).get(`/users/${created.body.id}/card`);

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.initials, "C");
});
