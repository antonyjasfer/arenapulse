#!/bin/bash

echo "🚀 Launching ArenaPulse Tactical Synchronization..."

# 1. Database Intelligence Deployment
echo "📡 Synchronizing Database Schema..."
npx prisma migrate deploy

# 2. Seeding Administrative Data (if needed)
# npx prisma db seed

# 3. Build & Optimized Launch
echo "⚡ Building Tactical Assets..."
npm run build

echo "🏁 Platform Live."
