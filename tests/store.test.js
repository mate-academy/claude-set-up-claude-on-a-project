const test = require("node:test");
const assert = require("node:assert");

const {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
} = require("../db/store");

// The store is module-level mutable state shared by every test in this file,
// so tests assert on the seeded users or on users they create themselves,
// never on the total count or on ids picked by an earlier test.

test("getAllUsers includes the seeded users", () => {
  const users = getAllUsers();

  assert.ok(Array.isArray(users));
  assert.deepStrictEqual(
    users.find((u) => u.id === 1),
    { id: 1, name: "Ada Lovelace", email: "ada@example.com" }
  );
  assert.deepStrictEqual(
    users.find((u) => u.id === 2),
    { id: 2, name: "Alan Turing", email: "alan@example.com" }
  );
});

test("getUserById returns the matching user", () => {
  assert.deepStrictEqual(getUserById(1), {
    id: 1,
    name: "Ada Lovelace",
    email: "ada@example.com",
  });
  assert.strictEqual(getUserById(2).name, "Alan Turing");
});

test("getUserById returns undefined for an id that does not exist", () => {
  assert.strictEqual(getUserById(9999), undefined);
});

test("getUserById uses strict equality, so a string id does not match", () => {
  assert.strictEqual(getUserById("1"), undefined);
});

test("getUserByEmail matches case-insensitively", () => {
  assert.strictEqual(getUserByEmail("ada@example.com").id, 1);
  assert.strictEqual(getUserByEmail("ADA@Example.COM").id, 1);
  assert.strictEqual(getUserByEmail("Alan@EXAMPLE.com").id, 2);
});

test("getUserByEmail returns undefined for an unknown email", () => {
  assert.strictEqual(getUserByEmail("nobody@example.com"), undefined);
});

test("createUser returns the new user with an id, name and email", () => {
  const user = createUser({ name: "Grace Hopper", email: "grace@example.com" });

  assert.strictEqual(typeof user.id, "number");
  assert.strictEqual(user.name, "Grace Hopper");
  assert.strictEqual(user.email, "grace@example.com");
});

test("createUser assigns ids that increase by one and never reuse seeded ids", () => {
  const first = createUser({ name: "Katherine Johnson", email: "kj@example.com" });
  const second = createUser({ name: "Margaret Hamilton", email: "mh@example.com" });

  assert.ok(first.id >= 3, "new ids start after the seeded users");
  assert.strictEqual(second.id, first.id + 1);
});

test("a created user can be found through every read function", () => {
  const user = createUser({ name: "Barbara Liskov", email: "Barbara@Example.com" });

  assert.ok(getAllUsers().includes(user));
  assert.strictEqual(getUserById(user.id), user);
  assert.strictEqual(getUserByEmail("barbara@example.com"), user);
});

// The store should not be changeable through the values it returns. These
// tests currently fail because getAllUsers() and getUserById() hand out the
// store's internal array and objects, so they are marked todo. Each one undoes
// its own change in a finally block so the bug cannot leak into other tests.

test(
  "pushing onto the array from getAllUsers does not add a user to the store",
  { todo: "store returns internal references; fix in db/store.js" },
  () => {
    const fakeId = 999999;
    const fake = { id: fakeId, name: "Fake User", email: "fake@example.com" };

    try {
      getAllUsers().push(fake);

      assert.ok(
        !getAllUsers().some((u) => u.id === fakeId),
        "a fresh getAllUsers() call should not contain the pushed user"
      );
      assert.strictEqual(getUserById(fakeId), undefined);
    } finally {
      const internal = getAllUsers();
      for (let i = internal.length - 1; i >= 0; i -= 1) {
        if (internal[i] === fake) {
          internal.splice(i, 1);
        }
      }
    }
  }
);

test(
  "changing a user returned by getUserById does not change the stored user",
  { todo: "store returns internal references; fix in db/store.js" },
  () => {
    const user = getUserById(1);
    const originalName = user.name;

    try {
      user.name = "Changed Name";

      assert.strictEqual(getUserById(1).name, originalName);
    } finally {
      user.name = originalName;
    }
  }
);

// Edge cases for the read functions. The users route always normalises input
// before calling the store (Number() on the id, trim + lowercase on the email),
// so these pin down what the store itself does with un-normalised input.

test("getUserById returns undefined for NaN, 0, negative and fractional ids", () => {
  // GET /users/abc calls getUserById(Number("abc")), which is NaN.
  for (const id of [NaN, 0, -1, 1.5]) {
    assert.strictEqual(getUserById(id), undefined, `id ${id} should not match`);
  }
});

test("getUserByEmail does not trim, so surrounding whitespace does not match", () => {
  // Trimming is the caller's job (validateUser in routes/users.js does it).
  assert.strictEqual(getUserByEmail(" ada@example.com "), undefined);
  assert.strictEqual(getUserByEmail("ada@example.com\n"), undefined);
});

test("createUser stores name and email exactly as given", () => {
  const email = `  Raw.${Date.now()}@Example.com `;
  let user;

  try {
    user = createUser({ name: "  Untrimmed Name  ", email });

    assert.strictEqual(user.name, "  Untrimmed Name  ");
    assert.strictEqual(user.email, email);
    assert.strictEqual(getUserByEmail(email.toLowerCase()), user);
  } finally {
    const internal = getAllUsers();
    const index = internal.indexOf(user);
    if (index !== -1) {
      internal.splice(index, 1);
    }
  }
});

test(
  "getUserByEmail returns undefined instead of throwing for a non-string email",
  { todo: "getUserByEmail calls .toLowerCase() on its argument and throws a TypeError for undefined, null or numbers; fix in db/store.js" },
  () => {
    for (const email of [undefined, null, 42]) {
      assert.doesNotThrow(() => getUserByEmail(email));
      assert.strictEqual(getUserByEmail(email), undefined);
    }
  }
);
