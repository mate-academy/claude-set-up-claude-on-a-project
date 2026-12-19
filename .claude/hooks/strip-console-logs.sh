#!/bin/bash
# PreToolUse hook (Bash): перед `git commit` видаляє рядки console.log/debug/info
# зі staged .js-файлів і додає зміни назад у staging.

cmd=$(jq -r '.tool_input.command // empty')
[[ "$cmd" =~ git[[:space:]]+commit ]] || exit 0

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

changed=()
while IFS= read -r f; do
  [ -f "$f" ] || continue
  grep -qE '^\s*console\.(log|debug|info)\(' "$f" || continue
  # не чіпаємо файли з незастейдженими змінами, щоб не застейджити зайве
  if ! git diff --quiet -- "$f"; then
    echo "Пропущено $f: є незастейджені зміни, прибери console.log вручну" >&2
    continue
  fi
  perl -i -ne 'print unless /^\s*console\.(log|debug|info)\(.*\)\s*;?\s*$/' "$f"
  git add -- "$f"
  changed+=("$f")
done < <(git diff --cached --name-only --diff-filter=ACM -- '*.js' '*.mjs' '*.cjs')

if [ ${#changed[@]} -gt 0 ]; then
  echo "Видалено console.log у: ${changed[*]}" >&2
fi

# Якщо лишились багаторядкові/inline виклики — блокуємо коміт, щоб Claude їх прибрав
left=$(git diff --cached --name-only --diff-filter=ACM -- '*.js' '*.mjs' '*.cjs' \
  | xargs -I{} grep -nH -E 'console\.(log|debug|info)\(' {} 2>/dev/null)
if [ -n "$left" ]; then
  echo "Лишились console.log, які не вдалося прибрати автоматично. Видали їх і повтори коміт:" >&2
  echo "$left" >&2
  exit 2
fi
exit 0
