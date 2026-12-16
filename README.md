# SupplyMe

A web purchasing app for hotels, restaurants, bakeries and pastry shops
(HoReCa): suppliers and their products, purchase requests with approval,
purchase and standing orders, goods receipts, supplier invoices and inventory.
A business registers, and its Admin invites users with a role (Requester,
Approver, Purchasing, Accountant, Admin). There is no sales part.

Front end only so far (Vue 3, Vite, Tailwind CSS). There is no backend yet,
so the data is sample data kept in your browser.

**Live:** https://baluselioanandrei-blip.github.io/ERP-achizitii/

## Demo login

| Email | Password | Role |
| --- | --- | --- |
| `admin@example.com` | `admin1234` | Admin |
| `user@example.com` | `user1234` | Requester |

These accounts are public and protect nothing. They stay only until there is
a backend.

## Start it with Docker

You need Docker Desktop (with Docker Compose v2) and Git. Node and Yarn run
inside the container.

```
docker compose up -d --build
docker compose exec app sh
```

Then, inside the container:

```
yarn install
yarn dev
```

Open http://localhost:5173. To stop: `docker compose down`.

More detail and common problems: [docs/dev-environment.md](docs/dev-environment.md).
