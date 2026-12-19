#!/bin/bash
# PostToolUse: запускає prettier --write для відредагованого .js-файлу.
f=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).tool_input.file_path||"")}catch{}})')
case "$f" in
  *.js|*.mjs|*.cjs) ;;
  *) exit 0 ;;
esac
[ -f "$f" ] || exit 0
# лише файли всередині проєкту
case "$f" in
  "${CLAUDE_PROJECT_DIR:-$PWD}"/*) ;;
  *) exit 0 ;;
esac
cd "${CLAUDE_PROJECT_DIR:-.}" && npx --no-install prettier --write "$f" >&2 || true
exit 0
