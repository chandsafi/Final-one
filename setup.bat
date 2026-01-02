@echo off
REM OneClick Project Setup Script for Windows

echo 🚀 OneClick Setup Script
echo =======================

echo ✓ Checking Node.js...
for /f "tokens=*" %%i in ('node -v') do echo   Found: %%i

echo ✓ Checking npm...
for /f "tokens=*" %%i in ('npm -v') do echo   Found: %%i

echo ✓ Installing Wrangler CLI...
npm install -g wrangler

echo.
echo 🔧 Setting up Backend...
cd backend
call npm install
copy .env.example .env.local
echo   ✓ Backend dependencies installed
echo   ✓ Environment file created

echo.
echo 🎨 Setting up Frontend...
cd ..\frontend
call npm install
echo VITE_API_URL=http://localhost:8787/api > .env.local
echo   ✓ Frontend dependencies installed
echo   ✓ Environment file created

echo.
echo 💾 Setting up Database...
cd ..\backend

echo.
echo To complete the database setup, run:
echo.
echo 1. Create D1 database:
echo    wrangler d1 create oneclick
echo.
echo 2. Copy the database_id to backend/wrangler.toml:
echo    [[d1_databases]]
echo    binding = "DB"
echo    database_name = "oneclick"
echo    database_id = "^<YOUR_DATABASE_ID^>"
echo.
echo 3. Generate and run migrations:
echo    npm run db:generate
echo    npm run db:migrate
echo.

echo.
echo ✅ Setup Complete!
echo.
echo 📝 To start development:
echo    Terminal 1 - Backend:  cd backend ^&^& npm run dev
echo    Terminal 2 - Frontend: cd frontend ^&^& npm run dev
echo.
echo 🌐 Open http://localhost:5173 in your browser
