# Development environment

How to start the project. This is the page the agent must find when asked
"how do I start the project?".

Write commands exactly as they are typed. If a command differs on Windows,
give both versions.

## Requirements

- Docker Desktop (with Docker Compose v2).
- Git (on Windows, Git for Windows: bin\check.cmd needs its `sh`).

Node 24 and Yarn 4 run inside the container; nothing else is installed on the host.

## Start

The commands are the same on Windows (PowerShell) and macOS/Linux.

```
docker compose up -d --build
docker compose exec app sh
```

The first command builds the image (.docker/Dockerfile) and starts the `app`
container; the second opens a shell in it, in /app, which is the repository.

Inside the container (prompt `/app $`):

```
yarn install
yarn dev
```

`yarn install` is needed only after a fresh clone or when yarn.lock changed.
`yarn dev` runs `vite --host` and the app opens at http://localhost:5173;
`--host` makes Vite listen on 0.0.0.0, without it the host gets no answer.

To build the version that gets published: `yarn build`, which writes dist/
(not committed). `yarn preview` serves dist/ on the same port.

Git runs on the host (prompt `PS D:\...>`), not in the container.

## Stop

```
docker compose down
```

## Common problems

Add each problem that actually happens, with its fix.

**"Install @vitejs/plugin-vue to handle .vue files"** in the browser, although
the package is installed (2026-12-15). The vite.config.js that was edited was
the one in the scaffolded `vue-model/` folder, not the one in the repository
root. Fix: add `vue()` to the plugins in the root vite.config.js, next to
package.json; Vite reads only that file.

**`rm -rf`: "A parameter cannot be found that matches parameter name 'rf'"**
(2026-12-15). The Linux command was typed in PowerShell on the host
(`PS D:\...>`) instead of the container (`/app $`). Fix: run it in
`docker compose exec app sh`, or on the host use
`Remove-Item -Recurse -Force <folder>`.
