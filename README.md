# Notes App

A full-stack notes application built with NestJS, React, and PostgreSQL — deployed and running in production.

🔗 **Live demo:** https://frontend-zeta-nine-63.vercel.app

---

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Frontend | React · Vite · TypeScript         |
| Backend  | NestJS · TypeScript · REST API    |
| Database | PostgreSQL (Neon) · Prisma ORM    |
| Deploy   | Vercel (frontend + backend) · Neon|

---

## Features

- Create, edit, and delete notes
- Data persisted in PostgreSQL via Prisma ORM
- REST API with full CORS configuration
- Deployed as two independent Vercel projects backed by a serverless DB

---

## Run locally

Requires Node.js 20+ and a PostgreSQL database ([neon.tech](https://neon.tech) has a free tier).

```bash
export DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
bash run.sh
```

`run.sh` installs dependencies, syncs the DB schema via Prisma, and starts both apps concurrently.

| App         | URL                     |
|-------------|-------------------------|
| Frontend    | http://localhost:5173   |
| Backend API | http://localhost:3000   |