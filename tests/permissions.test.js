const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");

// Checks the shared rules that Claude Code's /permissions screen displays.
// It checks the file only, not how Claude Code applies the rules.
const settingsPath = path.join(__dirname, "..", ".claude", "settings.json");
const { permissions } = JSON.parse(fs.readFileSync(settingsPath, "utf8"));

// Passes if at least one of the accepted rules is in the list.
function assertHasOneOf(list, accepted) {
  const rules = permissions[list] ?? [];
  if (!accepted.some((rule) => rules.includes(rule))) {
    assert.fail(`missing ${list} rule, expected one of: ${accepted.join(", ")}`);
  }
}

function bothShells(commands) {
  return commands.flatMap((command) => [`Bash(${command})`, `PowerShell(${command})`]);
}

test("permissions allow running the tests", () => {
  assertHasOneOf("allow", bothShells(["npm test:*"]));
});

test("permissions ask before git push", (t) => {
  // Ask rules are optional for this task.
  if (!permissions.ask?.length) {
    t.skip("no ask rules");
    return;
  }
  assertHasOneOf("ask", bothShells(["git push:*"]));
});

test("permissions deny reading .env or force-pushing", () => {
  assertHasOneOf("deny", [
    "Read(./.env)",
    ...bothShells([
      "git push --force:*",
      "git push *--force*",
      "git push -f*",
      "git push * -f*",
    ]),
  ]);
});
