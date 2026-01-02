# OneClick Setup Script for Windows with Bun
# PowerShell Version - Run with: powershell -ExecutionPolicy Bypass -File setup_bun.ps1

Write-Host ""
Write-Host "========================================"
Write-Host "OneClick Setup with Bun" -ForegroundColor Cyan
Write-Host "========================================"
Write-Host ""

# Check if Bun is installed
try {
    $bunVersion = & bun --version 2>$null
    Write-Host "✓ Bun installed: $bunVersion" -ForegroundColor Green
}
catch {
    Write-Host "ERROR: Bun is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Install Bun from: https://bun.sh" -ForegroundColor Yellow
    Write-Host "Run as Administrator:" -ForegroundColor Yellow
    Write-Host "  powershell -Command `"irm https://bun.sh/install.ps1 | iex`"" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Get project root
$projectRoot = Get-Location
$backendPath = Join-Path $projectRoot "backend"
$frontendPath = Join-Path $projectRoot "frontend"

# Setup Backend
Write-Host "Step 1: Installing backend dependencies..." -ForegroundColor Cyan
Set-Location $backendPath

if (-not (Test-Path $backendPath)) {
    Write-Host "ERROR: Backend folder not found at $backendPath" -ForegroundColor Red
    exit 1
}

& bun install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install backend dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
Write-Host ""

# Setup Frontend
Write-Host "Step 2: Installing frontend dependencies..." -ForegroundColor Cyan
Set-Location $frontendPath

if (-not (Test-Path $frontendPath)) {
    Write-Host "ERROR: Frontend folder not found at $frontendPath" -ForegroundColor Red
    exit 1
}

& bun install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install frontend dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
Write-Host ""

# Create .env files if they don't exist
Write-Host "Step 3: Setting up environment files..." -ForegroundColor Cyan
Set-Location $projectRoot

$backendEnv = Join-Path $backendPath ".env.local"
if (-not (Test-Path $backendEnv)) {
    Write-Host "Creating backend\.env.local"
    @"
CLOUDFLARE_API_TOKEN=your-api-token-here
CLOUDFLARE_ACCOUNT_ID=your-account-id-here
DATABASE_NAME=oneclick
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
"@ | Out-File -FilePath $backendEnv -Encoding UTF8
    Write-Host "✓ backend\.env.local created" -ForegroundColor Green
}

$frontendEnv = Join-Path $frontendPath ".env.local"
if (-not (Test-Path $frontendEnv)) {
    Write-Host "Creating frontend\.env.local"
    @"
VITE_API_URL=http://localhost:8787/api
"@ | Out-File -FilePath $frontendEnv -Encoding UTF8
    Write-Host "✓ frontend\.env.local created" -ForegroundColor Green
}
Write-Host ""

# Success message
Write-Host "========================================"
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================"
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Database Setup:" -ForegroundColor Cyan
Write-Host "   cd backend"
Write-Host "   bun run wrangler d1 create oneclick"
Write-Host ""
Write-Host "2. Generate Migrations:" -ForegroundColor Cyan
Write-Host "   bun run db:generate"
Write-Host "   bun run db:migrate"
Write-Host ""
Write-Host "3. Start Development (Terminal 1):" -ForegroundColor Cyan
Write-Host "   cd backend"
Write-Host "   bun run dev"
Write-Host ""
Write-Host "4. Start Frontend (Terminal 2):" -ForegroundColor Cyan
Write-Host "   cd frontend"
Write-Host "   bun run dev"
Write-Host ""
Write-Host "5. Open browser:" -ForegroundColor Cyan
Write-Host "   http://localhost:5173"
Write-Host ""
Write-Host "For detailed guide, see BUN_SETUP.md" -ForegroundColor Yellow
Write-Host ""
Read-Host "Press Enter to exit"
