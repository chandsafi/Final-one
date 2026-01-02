#!/bin/bash

# OneClick Project Setup Script
# This script sets up the entire OneClick project locally

set -e

echo "🚀 OneClick Setup Script"
echo "======================="

# Check Node.js version
echo "✓ Checking Node.js..."
node_version=$(node -v)
echo "  Found: $node_version"

# Check npm
echo "✓ Checking npm..."
npm_version=$(npm -v)
echo "  Found: $npm_version"

# Install Wrangler globally
echo "✓ Installing Wrangler CLI..."
npm install -g wrangler

# Backend setup
echo ""
echo "🔧 Setting up Backend..."
cd backend
npm install
cp .env.example .env.local
echo "  ✓ Backend dependencies installed"
echo "  ✓ Environment file created"

# Frontend setup
echo ""
echo "🎨 Setting up Frontend..."
cd ../frontend
npm install
echo "VITE_API_URL=http://localhost:8787/api" > .env.local
echo "  ✓ Frontend dependencies installed"
echo "  ✓ Environment file created"

# Database setup
echo ""
echo "💾 Setting up Database..."
cd ../backend

echo "
To complete the database setup, run:

1. Create D1 database:
   wrangler d1 create oneclick

2. Copy the database_id to backend/wrangler.toml:
   [[d1_databases]]
   binding = \"DB\"
   database_name = \"oneclick\"
   database_id = \"<YOUR_DATABASE_ID>\"

3. Generate and run migrations:
   npm run db:generate
   npm run db:migrate
"

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 To start development:"
echo "   Terminal 1 - Backend:  cd backend && npm run dev"
echo "   Terminal 2 - Frontend: cd frontend && npm run dev"
echo ""
echo "🌐 Open http://localhost:5173 in your browser"
