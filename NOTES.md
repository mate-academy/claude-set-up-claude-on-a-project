I deliberately leave out form CLAUDE.md this steps:

- Convert route params with `Number(req.params.id)` before lookup, because store ids are numbers.
- Tests use `node:test` and `supertest`. Don't add Jest, Mocha, or another test framework.

In the peremission rules i added:

- allow: tests.
- ask: git push.
- deny: force git push.

Without my deny rule, in the work process could be critical issues. Even critical bugs could be pushed into the origin.
