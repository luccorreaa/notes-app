# Notes App

Full-stack notes application built with NestJS and React.

## Requirements

| Tool | Version |
|---|---|
| Node.js | 20.x |
| npm | 10.x |

## Running the App

The backend requires a PostgreSQL database. Create a free one at [neon.tech](https://neon.tech) and set the connection string:

```bash
export DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
bash run.sh
```

This command will:
1. Install backend dependencies
2. Sync the database schema via Prisma
3. Install frontend dependencies
4. Start both apps concurrently

## Default Ports

| App | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3000 |

## No login required

The app has no authentication. Open http://localhost:5173 to start using it.

## Live Demo

| App | URL |
|---|---|
| Frontend | https://frontend-zeta-nine-63.vercel.app |
| Backend API | https://backend-psi-nine-64.vercel.app |

## Deployment

The app is deployed across two Vercel projects backed by Neon PostgreSQL.

### Backend (Vercel + Neon)

1. Create a free PostgreSQL database at [neon.tech](https://neon.tech)
2. Create a Vercel project pointing to this repo with **Root Directory** set to `backend`
3. Set **Framework Preset** to `Other`
4. Set **Build Command** to: `npx prisma generate && npx prisma db push`
5. Set environment variables:
   - `DATABASE_URL`: Neon connection string
   - `FRONTEND_URL`: deployed frontend URL

### Frontend (Vercel)

1. Create a Vercel project pointing to this repo with **Root Directory** set to `frontend`
2. **Framework Preset** auto-detects as Vite
3. Set environment variable:
   - `VITE_API_URL`: deployed backend URL
