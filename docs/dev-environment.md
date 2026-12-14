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

There is no application yet, so there is nothing to start inside the
container. When the Vue project exists, the dev server starts with
`yarn dev --host 0.0.0.0` (or `host: true` in the Vite config) and opens at
http://localhost:5173. Update this section then.

## Stop

```
docker compose down
```

## Common problems

None recorded yet. Add each problem that actually happens, with its fix.
