# 📖 Bun Commands Reference - Complete Guide

All commands for OneClick project using Bun instead of npm.

---

## 📦 INSTALLATION COMMANDS

### Initial Setup

```powershell
# Install Bun (one-time)
powershell -Command "irm https://bun.sh/install.ps1 | iex"

# Verify Bun installation
bun --version

# Install project dependencies
bun install

# Install specific package
bun add package-name

# Install dev-only package
bun add -d @types/node
```

### Cache Management

```powershell
# Clear Bun cache
bun pm cache rm

# Clear npm cache (fallback)
npm cache clean --force

# List all cached packages
bun pm cache ls
```

---

## 🚀 DEVELOPMENT COMMANDS

### Local Development

```powershell
# Start backend dev server
cd backend
bun run dev

# Start frontend dev server (separate terminal)
cd frontend
bun run dev

# Browser: http://localhost:5173
```

### Type Checking

```powershell
# Check for TypeScript errors
bun run type-check

# More detailed type output
bun run tsc --noEmit --pretty
```

---

## 🗄️ DATABASE COMMANDS

### Database Setup

```powershell
# Create D1 database
bun run wrangler d1 create oneclick

# Get database info
bun run wrangler d1 info oneclick

# Execute raw SQL
bun run wrangler d1 execute oneclick --command "SELECT * FROM services;"
```

### Migrations

```powershell
# Generate migration files from schema
bun run db:generate

# Apply migrations to database
bun run db:migrate

# Open Drizzle Studio (visual DB editor)
bun run db:studio
```

### Alternative Database Commands

```powershell
# Using wrangler directly
bun wrangler d1 create oneclick
bun wrangler d1 migrate oneclick

# Using drizzle-kit directly
bun drizzle-kit generate --config drizzle.config.ts
bun drizzle-kit migrate --config drizzle.config.ts
```

---

## 🔨 BUILD & DEPLOYMENT

### Building

```powershell
# Backend build
cd backend
bun run build

# Frontend build
cd ../frontend
bun run build

# Outputs go to dist/
```

### Deployment

```powershell
# Deploy backend to Cloudflare Workers
cd backend
bun run deploy

# Or with wrangler directly
bun wrangler deploy --env production

# Deploy frontend to Cloudflare Pages
cd ../frontend
bun run wrangler pages deploy dist --project-name oneclick-frontend
```

### Environment Setup for Deployment

```powershell
# Set environment variables (Windows)
$env:CLOUDFLARE_API_TOKEN = "your-token"
$env:CLOUDFLARE_ACCOUNT_ID = "your-id"

# Verify variables are set
echo $env:CLOUDFLARE_API_TOKEN
```

---

## 📝 PACKAGE MANAGEMENT

### Adding Packages

```powershell
# Add to production dependencies
bun add react-query
bun add axios
bun add zustand

# Add to dev dependencies
bun add -d @types/react
bun add -d typescript
bun add -d vite

# Add specific version
bun add package-name@1.2.3

# Add from git
bun add git+https://github.com/user/repo.git
```

### Removing Packages

```powershell
# Remove package
bun remove package-name

# Remove dev dependency
bun remove -d @types/node
```

### Updating Packages

```powershell
# Update all packages
bun update

# Update specific package
bun update package-name

# Check for outdated packages
bun outdated
```

### Listing Packages

```powershell
# List all packages
bun list

# List with versions
bun list --all

# Show tree view
bun list --tree

# Show licenses
bun list --licenses
```

---

## 🔍 DEBUGGING & TROUBLESHOOTING

### Checking Status

```powershell
# Bun version
bun --version

# Node version (Bun uses Node.js runtime)
bun run node --version

# Check what Bun binary is being used
where bun

# Show Bun environment
bun env
```

### Debugging Commands

```powershell
# Run with verbose output
bun install --verbose

# Show dependency tree
bun list --tree

# Find package location
bun list package-name

# Check if package is installed
bun list | findstr package-name
```

### Port Management

```powershell
# Find process on port 8787
netstat -ano | findstr :8787

# Kill process by PID
taskkill /PID <PID> /F

# List all listening ports
netstat -ano | findstr LISTENING
```

---

## 📂 PROJECT STRUCTURE COMMANDS

### Backend Commands

```powershell
cd backend

# View structure
dir /s

# Install backend deps
bun install

# Type check backend
bun run type-check

# Generate migrations
bun run db:generate

# Apply migrations
bun run db:migrate

# Start dev server
bun run dev

# Build
bun run build

# Deploy
bun run deploy
```

### Frontend Commands

```powershell
cd frontend

# View structure
dir /s

# Install frontend deps
bun install

# Type check frontend
bun run type-check

# Start dev server
bun run dev

# Build for production
bun run build

# Preview built app
bun run preview
```

---

## 🔄 BUN-SPECIFIC COMMANDS

### Bun Runtime

```powershell
# Run a script directly with Bun
bun run script.ts

# Run from stdin
echo "console.log('Hello')" | bun

# Execute JavaScript directly
bun -e "console.log('Hello World')"

# Run with watch mode
bun --watch script.ts
```

### Package Management Advanced

```powershell
# Check package.json
bun pm ls

# Show why package is installed
bun pm why package-name

# Verify lock file
bun pm verify

# Audit packages
bun audit

# Fix audit issues
bun audit --fix
```

---

## 🌐 WRANGLER INTEGRATION (Cloudflare)

### Basic Wrangler Commands via Bun

```powershell
# Show Wrangler version
bun wrangler --version

# Deploy to Cloudflare Workers
bun wrangler deploy

# Deploy with environment
bun wrangler deploy --env production

# Create D1 database
bun wrangler d1 create oneclick

# Execute SQL
bun wrangler d1 execute oneclick --command "SELECT * FROM users;"

# Get database info
bun wrangler d1 info oneclick

# Create Pages project
bun wrangler pages project create oneclick-frontend

# Deploy to Pages
bun wrangler pages deploy dist --project-name oneclick-frontend
```

---

## 📊 USEFUL SCRIPTS (Update package.json)

### Recommended Scripts to Add

```json
{
  "scripts": {
    "dev": "wrangler dev",
    "dev:frontend": "vite",
    "dev:backend": "wrangler dev",
    "build": "vite build",
    "build:backend": "wrangler build",
    "preview": "vite preview",
    "type-check": "tsc --noEmit",
    "lint": "eslint src --ext ts,tsx",
    "db:generate": "drizzle-kit generate --config drizzle.config.ts",
    "db:migrate": "wrangler d1 migrations apply oneclick",
    "db:studio": "drizzle-kit studio --config drizzle.config.ts",
    "db:push": "drizzle-kit push --config drizzle.config.ts",
    "db:drop": "drizzle-kit drop --config drizzle.config.ts",
    "format": "prettier --write 'src/**/*.{ts,tsx,json}'",
    "format:check": "prettier --check 'src/**/*.{ts,tsx,json}'",
    "clean": "bun run rm -rf dist node_modules bun.lockb"
  }
}
```

### Run These Scripts with Bun

```powershell
bun run dev
bun run build
bun run type-check
bun run lint
bun run db:generate
bun run db:migrate
bun run format
bun run clean
```

---

## 🔐 SECURITY COMMANDS

### Auditing

```powershell
# Audit packages for vulnerabilities
bun audit

# Show detailed audit results
bun audit --all

# Fix audit vulnerabilities
bun audit --fix

# Fix specific package
bun add package-name@latest
```

---

## 📋 COMPLETE WORKFLOW EXAMPLE

### Full Development Cycle with Bun

```powershell
# 1. Initial setup
powershell -Command "irm https://bun.sh/install.ps1 | iex"
cd c:\Capstone-Dev\oneclick

# 2. Install dependencies
cd backend
bun install
cd ../frontend
bun install

# 3. Setup database
cd ../backend
bun run wrangler d1 create oneclick
# Copy database_id to wrangler.toml
bun run db:generate
bun run db:migrate

# 4. Start development
# Terminal 1:
bun run dev

# Terminal 2:
cd ../frontend
bun run dev

# 5. Test
# Browser: http://localhost:5173

# 6. Build for production
cd ../backend
bun run build
cd ../frontend
bun run build

# 7. Deploy
cd ../backend
bun run deploy
cd ../frontend
bun wrangler pages deploy dist --project-name oneclick-frontend

# Done!
```

---

## 🔗 CONVERSION GUIDE

### From NPM to Bun

| Task | NPM | Bun |
|------|-----|-----|
| Install | `npm install` | `bun install` |
| Add | `npm add pkg` | `bun add pkg` |
| Remove | `npm remove pkg` | `bun remove pkg` |
| Update | `npm update` | `bun update` |
| Run script | `npm run dev` | `bun run dev` |
| Check version | `npm -v` | `bun -v` |
| List packages | `npm list` | `bun list` |
| Clear cache | `npm cache clean` | `bun pm cache rm` |
| Type check | `npm run tsc` | `bun run type-check` |

---

## 💾 ENVIRONMENT VARIABLES

### Backend (.env.local)

```powershell
# Set in PowerShell
$env:CLOUDFLARE_API_TOKEN="your-token"
$env:CLOUDFLARE_ACCOUNT_ID="your-id"
$env:DATABASE_NAME="oneclick"
$env:ALLOWED_ORIGINS="http://localhost:5173"

# Or create .env.local file
@"
CLOUDFLARE_API_TOKEN=your-token
CLOUDFLARE_ACCOUNT_ID=your-id
DATABASE_NAME=oneclick
ALLOWED_ORIGINS=http://localhost:5173
"@ | Out-File .env.local
```

### Frontend (.env.local)

```powershell
# Set in PowerShell
$env:VITE_API_URL="http://localhost:8787/api"

# Or create .env.local file
@"
VITE_API_URL=http://localhost:8787/api
"@ | Out-File .env.local
```

---

## 🎯 QUICK REFERENCE CARD

```powershell
# Print this quick reference
@"
BUN QUICK REFERENCE
===================

Setup:              bun install
Add package:        bun add pkg-name
Remove package:     bun remove pkg-name
Update packages:    bun update

Development:        bun run dev
Type check:         bun run type-check
Build:              bun run build
Deploy:             bun run deploy

Database:
  Create:           bun run wrangler d1 create oneclick
  Generate:         bun run db:generate
  Migrate:          bun run db:migrate
  Studio:           bun run db:studio

Other:
  Version:          bun --version
  Help:             bun help
  List packages:    bun list
  Clear cache:      bun pm cache rm
"@
```

---

## 📞 GETTING HELP

```powershell
# Bun help
bun help

# Specific command help
bun help install
bun help add
bun help run

# Wrangler help
bun wrangler --help

# Drizzle help
bun drizzle-kit --help
```

---

**Master these commands and you'll be productive with Bun!** 🚀
