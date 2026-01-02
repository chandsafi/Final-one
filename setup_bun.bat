@echo off
REM OneClick Setup Script for Windows with Bun
REM This script sets up the entire project using Bun

echo.
echo ========================================
echo OneClick Setup with Bun
echo ========================================
echo.

REM Check if Bun is installed
bun --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Bun is not installed!
    echo.
    echo Install Bun from: https://bun.sh
    echo Run as Administrator:
    echo   powershell -Command "irm https://bun.sh/install.ps1 | iex"
    echo.
    pause
    exit /b 1
)

echo ✓ Bun installed: 
bun --version
echo.

REM Setup Backend
echo Step 1: Installing backend dependencies...
cd /d "%CD%\backend"
if errorlevel 1 (
    echo ERROR: Failed to navigate to backend folder
    pause
    exit /b 1
)

bun install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed
echo.

REM Setup Frontend
echo Step 2: Installing frontend dependencies...
cd /d "%CD%\..\frontend"
if errorlevel 1 (
    echo ERROR: Failed to navigate to frontend folder
    pause
    exit /b 1
)

bun install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed
echo.

REM Create .env files if they don't exist
echo Step 3: Setting up environment files...

cd /d "%CD%\.."

if not exist "backend\.env.local" (
    echo Creating backend\.env.local
    (
        echo CLOUDFLARE_API_TOKEN=your-api-token-here
        echo CLOUDFLARE_ACCOUNT_ID=your-account-id-here
        echo DATABASE_NAME=oneclick
        echo ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
    ) > "backend\.env.local"
    echo ✓ backend\.env.local created
)

if not exist "frontend\.env.local" (
    echo Creating frontend\.env.local
    (
        echo VITE_API_URL=http://localhost:8787/api
    ) > "frontend\.env.local"
    echo ✓ frontend\.env.local created
)
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo.
echo 1. Database Setup:
echo    cd backend
echo    bun run wrangler d1 create oneclick
echo.
echo 2. Generate Migrations:
echo    bun run db:generate
echo    bun run db:migrate
echo.
echo 3. Start Development (Terminal 1):
echo    cd backend
echo    bun run dev
echo.
echo 4. Start Frontend (Terminal 2):
echo    cd frontend
echo    bun run dev
echo.
echo 5. Open browser:
echo    http://localhost:5173
echo.
echo For detailed guide, see BUN_SETUP.md
echo.
pause
