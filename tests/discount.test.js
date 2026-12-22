const test = require("node:test");
const assert = require("node:assert");

const { getDiscount } = require("../lib/discount");

test("getDiscount applies 10% off for SAVE10", () => {
  assert.strictEqual(getDiscount(100, "SAVE10"), 90);
});

test("getDiscount applies 20% off for SAVE20", () => {
  assert.strictEqual(getDiscount(100, "SAVE20"), 80);
});

test("getDiscount returns the full price for an unknown code", () => {
  assert.strictEqual(getDiscount(100, "NOPE"), 100);
});

test("getDiscount returns the full price when no code is given", () => {
  assert.strictEqual(getDiscount(100), 100);
  assert.strictEqual(getDiscount(100, null), 100);
});

test("getDiscount does not match codes case-insensitively", () => {
  assert.strictEqual(getDiscount(100, "save10"), 100);
});

test("getDiscount ignores inherited object properties as codes", () => {
  assert.strictEqual(getDiscount(100, "constructor"), 100);
  assert.strictEqual(getDiscount(100, "toString"), 100);
});

test("getDiscount rejects a price that is not a finite number", () => {
  assert.throws(() => getDiscount("100", "SAVE10"), TypeError);
  assert.throws(() => getDiscount(NaN, "SAVE10"), TypeError);
  assert.throws(() => getDiscount(Infinity, "SAVE10"), TypeError);
});

test("getDiscount rejects a negative price", () => {
  assert.throws(() => getDiscount(-1, "SAVE10"), RangeError);
});

test("getDiscount rejects a code that is not a string", () => {
  assert.throws(() => getDiscount(100, 10), TypeError);
});

test("getDiscount returns 0 for a price of 0 with or without a code", () => {
  assert.strictEqual(getDiscount(0, "SAVE10"), 0);
  assert.strictEqual(getDiscount(0, "SAVE20"), 0);
  assert.strictEqual(getDiscount(0), 0);
});

// getDiscount does not round to cents; results carry normal floating-point error.
test("getDiscount applies no rounding to fractional prices", () => {
  const actual = getDiscount(19.99, "SAVE10");
  const expected = 17.991;
  assert.ok(Math.abs(actual - expected) < 1e-9, `expected ~${expected}, got ${actual}`);
});

test("getDiscount handles very large finite prices with SAVE20", () => {
  for (const price of [Number.MAX_SAFE_INTEGER, 1e300]) {
    const actual = getDiscount(price, "SAVE20");
    assert.ok(Number.isFinite(actual));
    assert.strictEqual(actual, price * 0.8);
  }
});

test("getDiscount accepts -0 as a price and returns -0", () => {
  assert.doesNotThrow(() => getDiscount(-0, "SAVE10"));
  assert.ok(Object.is(getDiscount(-0, "SAVE10"), -0));
  assert.ok(Object.is(getDiscount(-0, "SAVE20"), -0));
  assert.ok(Object.is(getDiscount(-0), -0));
});

test("getDiscount rejects -Infinity as a price", () => {
  assert.throws(() => getDiscount(-Infinity, "SAVE10"), TypeError);
});
