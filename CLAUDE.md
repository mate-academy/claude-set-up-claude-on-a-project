# CLAUDE.md

API REST didáctica en Express (CommonJS, Node 22) para el curso de Claude Code. No persiste datos: todo vive en memoria y se pierde al reiniciar.

## Comandos

```bash
npm install                # instalar dependencias
npm run dev                # servidor con recarga automática (node --watch) en http://localhost:3000
npm start                  # servidor sin recarga
npm test                   # todos los tests (node --test)
npm run lint               # ESLint sobre todo el proyecto
```

Ejecutar un solo test:

```bash
node --test tests/users.test.js                                  # un archivo
node --test --test-name-pattern="GET /health" tests/users.test.js  # un test por nombre
```

## Arquitectura

- **Entrada y app**: [server.js](server.js) construye la app Express y la exporta. Solo llama a `listen` cuando el archivo se ejecuta directamente (`require.main === module`). Esto permite que los tests importen `app` y usen `supertest` sin abrir un puerto. Si añades middleware o rutas, hazlo aquí.
- **Rutas**: cada recurso tiene su propio router en `routes/` y se monta en `server.js` con un prefijo (`/users`, `/health`).
- **Capa de datos**: [db/store.js](db/store.js) es el único sitio que guarda estado (un array de usuarios y un contador de ids). Los routers llaman a sus funciones (`getAllUsers`, `getUserById`, `createUser`) y nunca tocan el array directamente. Para cambiar a una base de datos real, la modificación debería quedar dentro de `store.js`.
- **Tests**: [tests/users.test.js](tests/users.test.js) importa `app` y hace peticiones HTTP con `supertest`. Como el estado es global en memoria, los tests comparten datos entre sí: no asumas un estado inicial vacío ni un id concreto al crear usuarios.
- **CI**: [.github/workflows/ci.yml](.github/workflows/ci.yml) ejecuta `npm install`, `npm run lint` y `npm test` en cada push y pull request. Si cambias algo, comprueba que lint y tests pasan en local antes de subirlo.

## Convenciones

- Módulos CommonJS (`require` / `module.exports`), no ESM.
- Las respuestas de error tienen la forma `{ "error": "mensaje" }` con el código HTTP correspondiente (400, 404).
- Nunca leas el archivo .env; usa .env.example como referencia.
- ESLint: la variable no usada se permite si empieza por `_` o se llama `req`, `res` o `next`.
