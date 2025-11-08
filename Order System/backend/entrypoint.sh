#!/bin/sh

echo "Pushing database schema..."
npx prisma db push --accept-data-loss

echo "Seeding database..."
npx prisma db seed || echo "Seed already exists or failed"

echo "Starting server..."
npm start
