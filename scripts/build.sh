#!/bin/bash

echo "Building TaskFlow..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate

# Push schema to database
echo "Syncing database schema..."
npx prisma db push --skip-generate

# Build Next.js
echo "Building Next.js application..."
npm run build

echo "Build complete! Ready for deployment."
