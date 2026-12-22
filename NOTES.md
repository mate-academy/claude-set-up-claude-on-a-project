# Notes

## CLAUDE.md choices

I included a one-line project summary, the frequent `npm` scripts (`dev`, `test`, `lint`), conventions that protect the existing Express structure and lint rules, and a short map of `server.js`, `routes/`, `db/store.js`, and `tests/`. I deliberately left out full file contents, one-off setup instructions, secrets, and personal notes so the context stays concise and high-signal.

## Permissions and verification

I added `allow` rules for `npm test` and `npm run lint`, an `ask` rule for `git push`, and `deny` rules for reading `.env` files, force-pushing, and destructive `rm -rf` commands. Without the `deny` rules, a session could accidentally expose local secrets from `.env` or overwrite remote history with a force-push. In a fresh session, `/memory` confirmed `CLAUDE.md` was loaded and `/permissions` listed the configured allow, ask, and deny rules.
