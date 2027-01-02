# NOTES

- **Comandos exactos en CLAUDE.md:** incluimos los comandos que se repiten a diario (`npm run dev`, `npm test`, `npm run lint`) y cómo ejecutar un solo test, porque no se deducen de un vistazo a `package.json` y ahorran tanteos.
- **Arquitectura en CLAUDE.md:** explicamos cómo se conectan `server.js`, `routes/` y `db/store.js`, porque para entender el flujo hay que leer varios archivos. Por ejemplo, que `server.js` solo escucha el puerto si se ejecuta directamente, o que los routers nunca tocan el array de datos. Lo que se ve en el árbol de carpetas no se repite.
- **Convenciones en CLAUDE.md:** solo incluimos reglas específicas de este proyecto (CommonJS, formato de error `{ "error": ... }`, el estado compartido entre tests). Dejamos fuera consejos genéricos de buenas prácticas.
- **Permisos en `.claude/settings.json`:** lo compartimos con el equipo porque las reglas deben ser iguales para todos. Permitimos sin preguntar los comandos seguros y frecuentes (`npm test`, `npm run lint`, `git status`, `git diff`). Bloqueamos la lectura de `.env`, que contiene secretos, y los comandos destructivos (force-push y `rm -rf`), que no se pueden deshacer. Las reglas personales irían en `.claude/settings.local.json`, que no se sube al repositorio.

- **Verificaciones realizadas:** Se ejecutó `/memory` confirmando que `CLAUDE.md` (y las instrucciones de usuario) están cargados en la sesión, y se ejecutó `/permissions` confirmando que las reglas de `allow` y `deny` de `.claude/settings.json` están activas y aplicadas correctamente.
