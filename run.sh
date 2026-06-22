#!/usr/bin/env bash
set -e

echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "🗄️  Running Prisma migrations..."
npx prisma migrate deploy 2>/dev/null || npx prisma db push --accept-data-loss

echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

echo "🚀 Starting apps..."
cd ..

# Start backend in background
(cd backend && npm run start &)

# Start frontend in foreground
(cd frontend && npm run dev)
