# 🪟 Bun on Windows - Setup & Troubleshooting Guide

Complete guide for using Bun on Windows with OneClick project.

---

## ✅ WINDOWS-SPECIFIC INSTALLATION

### Prerequisites

- **Windows 10/11** (64-bit recommended)
- **Administrator access** (for PATH modification)
- **PowerShell 5.1+** (comes with Windows)
- **Visual C++ Redistributable** (optional, Bun provides)

### Installation Methods

#### Method 1: PowerShell (Recommended for Windows)

```powershell
# Run as Administrator
# Right-click PowerShell → Run as Administrator

powershell -Command "irm https://bun.sh/install.ps1 | iex"
```

This will:
- ✅ Download Bun binary
- ✅ Extract to `C:\Users\YourUsername\.bun\bin`
- ✅ Add to PATH automatically
- ✅ Ready to use

#### Method 2: Chocolatey (if installed)

```powershell
choco install bun
```

#### Method 3: Manual Installation

1. Download from https://bun.sh/download
2. Choose Windows x64
3. Extract to `C:\Program Files\bun` (or any folder)
4. Add to PATH manually (see below)

### Verify Installation

```powershell
# Close and reopen PowerShell first!

# Check Bun version
bun --version

# Should show: bun 1.x.x
# If not found, proceed to PATH setup below
```

### Fix: Bun Command Not Found

If `bun --version` doesn't work:

```powershell
# Check if Bun is in PATH
$env:Path -split ";"

# Look for: C:\Users\YourUsername\.bun\bin

# If not found, add it manually:
$BunPath = "C:\Users\$env:USERNAME\.bun\bin"
$env:Path += ";$BunPath"

# Verify
bun --version

# Make permanent (add to user PATH):
[Environment]::SetEnvironmentVariable(
  "Path",
  [Environment]::GetEnvironmentVariable("Path", [EnvironmentVariableTarget]::User) + ";$BunPath",
  [EnvironmentVariableTarget]::User
)

# Restart PowerShell after this
```

---

## 🚀 QUICK START ON WINDOWS

### Setup Script (Automated)

```powershell
# Navigate to project
cd c:\Capstone-Dev\oneclick

# Run setup script
powershell -ExecutionPolicy Bypass -File setup_bun.ps1

# This will:
# ✅ Check Bun installation
# ✅ Install backend dependencies
# ✅ Install frontend dependencies
# ✅ Create .env files
```

### Manual Setup (5 minutes)

```powershell
# Backend setup
cd c:\Capstone-Dev\oneclick\backend
bun install

# Frontend setup
cd ../frontend
bun install

# Database setup
cd ../backend
bun run wrangler d1 create oneclick

# Copy database_id from output to wrangler.toml

# Generate migrations
bun run db:generate

# Apply migrations
bun run db:migrate

# Start backend (Terminal 1)
bun run dev

# Start frontend (Terminal 2)
cd ../frontend
bun run dev

# Visit: http://localhost:5173
```

---

## 🔧 WINDOWS CONFIGURATION

### PowerShell Profile (Optional but Recommended)

```powershell
# Create/edit PowerShell profile
notepad $PROFILE

# Add these aliases to make work easier:
Set-Alias br "bun run"
Set-Alias bi "bun install"
Set-Alias ba "bun add"
Set-Alias bp "bun pm cache rm"

# Now you can use:
br dev          # instead of bun run dev
bi              # instead of bun install
ba package      # instead of bun add package
```

### Recommended PowerShell Settings

```powershell
# Set execution policy for current user (less restrictive)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Enable PSReadLine for better line editing
Import-Module PSReadLine
Set-PSReadLineKeyHandler -Key Tab -Function MenuComplete

# Add to PowerShell profile ($PROFILE) for persistence
```

---

## 📁 WINDOWS FOLDER STRUCTURE

Where Bun stores files on Windows:

```
C:\Users\YourUsername\
├── .bun\
│   ├── bin\
│   │   └── bun.exe          ← Bun executable
│   └── cache\               ← Package cache
├── AppData\
│   ├── Local\
│   │   └── bun\             ← Local data
│   └── Roaming\
│       └── npm\             ← npm compatibility
└── [Your Projects]
    └── oneclick\
        ├── backend\
        │   ├── node_modules\    ← From bun install
        │   ├── bun.lockb        ← Bun lock file
        │   └── package.json
        └── frontend\
            ├── node_modules\
            ├── bun.lockb
            └── package.json
```

---

## 🛠️ TROUBLESHOOTING ON WINDOWS

### Issue 1: "bun: command not found"

**Cause:** Bun not in PATH or needs PowerShell restart

**Solutions:**

```powershell
# Solution 1: Restart PowerShell
# Close all PowerShell windows and open new one

# Solution 2: Check PATH
$env:Path -split ";" | grep bun

# Solution 3: Use full path
C:\Users\$env:USERNAME\.bun\bin\bun --version

# Solution 4: Add to PATH permanently
$BunPath = "C:\Users\$env:USERNAME\.bun\bin"
[Environment]::SetEnvironmentVariable(
  "Path",
  [Environment]::GetEnvironmentVariable("Path", [EnvironmentVariableTarget]::User) + ";$BunPath",
  [EnvironmentVariableTarget]::User
)
# Restart PowerShell
```

### Issue 2: "Permission denied" or Access issues

**Cause:** Missing administrator rights or antivirus blocking

**Solutions:**

```powershell
# Run PowerShell as Administrator
# Right-click PowerShell → Run as Administrator

# If antivirus is blocking:
# Add to antivirus whitelist:
#   - C:\Users\YourUsername\.bun\
#   - C:\Capstone-Dev\oneclick\

# Or temporarily disable antivirus for installation
```

### Issue 3: Package installation fails

**Cause:** Network issues, corrupted cache, or permission problems

**Solutions:**

```powershell
# Solution 1: Clear cache
bun pm cache rm

# Solution 2: Clean reinstall
Remove-Item bun.lockb
Remove-Item node_modules -Recurse -Force
bun install

# Solution 3: Use npm as fallback
npm install

# Solution 4: Check network
ping www.npmjs.com

# Solution 5: Use npm mirror (China)
bun config set registry https://registry.npmmirror.com
bun install
```

### Issue 4: "Port already in use"

**Cause:** Another process using port 8787 or 5173

**Solutions:**

```powershell
# Find what's using the port
netstat -ano | findstr :8787

# Output will show PID (Process ID)
# Kill that process (replace 12345 with actual PID)
taskkill /PID 12345 /F

# Or kill by name
taskkill /IM node.exe /F

# Or use different port
bun run dev -- --port 8788
```

### Issue 5: "Cannot find module" errors

**Cause:** Dependencies not installed or installation failed

**Solutions:**

```powershell
# Solution 1: Reinstall dependencies
Remove-Item node_modules -Recurse -Force
Remove-Item bun.lockb
bun install

# Solution 2: Check if file exists
Test-Path node_modules

# Solution 3: Install specific package
bun add package-name

# Solution 4: Check package.json
Get-Content package.json | ConvertFrom-Json | .dependencies
```

### Issue 6: Development server won't start

**Cause:** Port conflict, missing env vars, or config issues

**Solutions:**

```powershell
# Solution 1: Check .env files
Test-Path .env.local
Get-Content .env.local

# Solution 2: Verify wrangler config
Test-Path wrangler.toml
Get-Content wrangler.toml

# Solution 3: Check TypeScript errors
bun run type-check

# Solution 4: Clear everything and restart
Remove-Item .wrangler -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item dist -Recurse -Force -ErrorAction SilentlyContinue
bun install
bun run dev
```

### Issue 7: Database commands fail

**Cause:** Wrangler not configured, database doesn't exist, or auth issues

**Solutions:**

```powershell
# Solution 1: Create database first
bun run wrangler d1 create oneclick

# Solution 2: Update wrangler.toml with database_id

# Solution 3: Verify database
bun run wrangler d1 info oneclick

# Solution 4: Check auth
bun wrangler whoami

# Solution 5: Login to Cloudflare
bun wrangler login

# Solution 6: Verify migrations folder
Test-Path migrations
Get-ChildItem migrations
```

### Issue 8: CORS or API errors

**Cause:** Backend not running, wrong API URL, or CORS not configured

**Solutions:**

```powershell
# Solution 1: Check if backend is running
curl http://localhost:8787

# Solution 2: Verify API URL in frontend .env.local
Get-Content frontend\.env.local

# Solution 3: Restart backend with CORS enabled
cd backend
bun run dev

# Solution 4: Check CORS in index.ts
grep -n "CORS\|cors" src/index.ts

# Solution 5: Check browser console for exact error
# Press F12 in browser
```

### Issue 9: Build fails on Windows

**Cause:** Long file paths, special characters, or disk space

**Solutions:**

```powershell
# Solution 1: Check disk space
Get-Volume

# Solution 2: Move to shorter path
# C:\long\path\to\project → C:\project

# Solution 3: Clean build
Remove-Item dist -Recurse -Force
Remove-Item build -Recurse -Force
bun run build

# Solution 4: Check for special characters
Get-ChildItem -Path src -Recurse -File | % { $_.Name }
```

### Issue 10: Antivirus blocking Bun

**Cause:** Antivirus flagging Bun binary as suspicious

**Solutions:**

```powershell
# Whitelist Bun directory in antivirus:
# Windows Defender:
#   Settings → Virus & threat protection
#   → Manage settings
#   → Add exclusions
#   → Add: C:\Users\YourUsername\.bun\

# Or temporarily disable:
# Settings → Virus & threat protection
# → Disable real-time protection (temporary)
```

---

## 💡 WINDOWS BEST PRACTICES

### 1. Use PowerShell 7+ (Optional but Better)

```powershell
# Install PowerShell 7
winget install Microsoft.PowerShell

# Or download from: https://github.com/PowerShell/PowerShell/releases

# Benefits:
# - Better performance
# - Cross-platform compatible
# - Modern features
```

### 2. Set Up Git Bash Integration (Optional)

```bash
# If using Git Bash instead of PowerShell
cd /c/Capstone-Dev/oneclick
bun install
bun run dev
```

### 3. Use WSL2 for Linux-like Experience (Advanced)

```powershell
# Enable WSL2 (requires Windows 10 build 19041+)
wsl --install

# Then in WSL2:
cd /mnt/c/Capstone-Dev/oneclick
bun install
bun run dev
```

### 4. Create Batch File Shortcuts

```batch
@echo off
REM save as: dev.bat in oneclick folder
cd /d "%~dp0"
start cmd /k "cd backend && bun run dev"
start cmd /k "cd frontend && bun run dev"
echo Development servers started!
```

---

## 🔍 DIAGNOSTICS ON WINDOWS

### Full Diagnostic Check

```powershell
# Run this to diagnose issues
function Diagnose-Bun {
    Write-Host "=== Bun Diagnostics ===" -ForegroundColor Cyan
    
    Write-Host "`n1. Bun Installation:"
    bun --version
    
    Write-Host "`n2. Bun Location:"
    which bun
    
    Write-Host "`n3. Node/NPM (for comparison):"
    node --version
    npm --version
    
    Write-Host "`n4. Disk Space:"
    Get-Volume | Format-Table Name, Size, SizeRemaining
    
    Write-Host "`n5. PowerShell Version:"
    $PSVersionTable.PSVersion
    
    Write-Host "`n6. Environment Variables:"
    $env:Path -split ";" | Where-Object { $_ -match "bun|node" }
    
    Write-Host "`n7. Project Structure:"
    if (Test-Path "package.json") { Write-Host "✓ package.json found" }
    if (Test-Path "backend") { Write-Host "✓ backend folder found" }
    if (Test-Path "frontend") { Write-Host "✓ frontend folder found" }
    
    Write-Host "`n8. Lock Files:"
    Get-ChildItem -Filter "*.lockb" -Recurse
    Get-ChildItem -Filter "bun.lock" -Recurse
    
    Write-Host "`nDiagnostics complete!" -ForegroundColor Green
}

# Run diagnostics
Diagnose-Bun
```

---

## 📊 PERFORMANCE ON WINDOWS

Expected performance on Windows:

```
Installation (first time):
  npm:  60-90 seconds
  bun:  15-25 seconds (3-4x faster)

Installation (cached):
  npm:  8-12 seconds
  bun:  2-4 seconds (3x faster)

Dev server start:
  npm:  4-6 seconds
  bun:  2-3 seconds

Build:
  npm:  18-25 seconds
  bun:  14-18 seconds (20% faster)
```

---

## 🔄 FALLBACK TO NPM

If Bun causes issues:

```powershell
# Use npm instead
npm install
npm run dev

# Or use yarn
yarn install
yarn dev

# Both work with same package.json files
```

---

## 📚 ADDITIONAL RESOURCES

### Windows-Specific Help

- **Bun Discord:** https://discord.gg/bnXfkzfxzB
- **Bun Issues:** https://github.com/oven-sh/bun/issues
- **Windows Terminal:** https://apps.microsoft.com/store/detail/windows-terminal/9N0DX20HK701
- **PowerShell:** https://github.com/PowerShell/PowerShell

### Related Tools

- **Node.js:** https://nodejs.org
- **npm:** https://docs.npmjs.com
- **Wrangler:** https://developers.cloudflare.com/workers/cli-wrangler/

---

## ✅ WINDOWS SETUP CHECKLIST

- [ ] Windows 10/11 (64-bit)
- [ ] Administrator access
- [ ] Bun installed (`bun --version` works)
- [ ] Bun in PATH (can run from any folder)
- [ ] PowerShell 5.1+ or 7+
- [ ] Visual C++ Redistributable (if needed)
- [ ] Project folder accessible (C:\Capstone-Dev\oneclick)
- [ ] Backend installed (`cd backend && bun install`)
- [ ] Frontend installed (`cd frontend && bun install`)
- [ ] .env files created
- [ ] Database created
- [ ] Migrations applied
- [ ] Dev servers running
- [ ] http://localhost:5173 loads ✅

---

**Ready to develop faster on Windows with Bun?** 🚀
