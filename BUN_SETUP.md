# 🚀 OneClick - Bun Setup & Development Guide

This guide uses **Bun** instead of npm for faster package management and better Windows compatibility.

---

## ✅ Prerequisites

### Install Bun on Windows

**Option 1: Using Powershell (Recommended)**
```powershell
# Run as Administrator
powershell -Command "irm https://bun.sh/install.ps1 | iex"
```

**Option 2: Using Chocolatey**
```powershell
choco install bun
```

**Option 3: Manual Installation**
1. Download from https://bun.sh
2. Extract to a folder
3. Add to PATH

**Verify Installation:**
```powershell
bun --version
```

Should show: `bun 1.x.x`

---

## PART 1: LOCAL DEVELOPMENT WITH BUN ⚙️

### Phase 1: Initial Project Setup (5 minutes)

#### Step 1.1: Navigate to Project
```powershell
cd c:\Capstone-Dev\oneclick
```

#### Step 1.2: Run Bun Setup Script (Windows)
```powershell
# Create backend node_modules with Bun
cd backend
bun install
cd ..

# Create frontend node_modules with Bun
cd frontend
bun install
cd ..
```

**What this does:**
- ✅ Installs backend dependencies (Bun)
- ✅ Installs frontend dependencies (Bun)
- ✅ Much faster than npm (30-50% faster)
- ✅ Creates `.env.local` files
- ✅ Sets up environment variables

**Wait for completion** - You'll see success message.

---

### Phase 2: Database Setup with Bun (10 minutes)

#### Step 2.1: Create Cloudflare D1 Database
```powershell
cd backend
bun run wrangler d1 create oneclick
```

**Output will show:**
```
✓ Successfully created D1 database 'oneclick'
📊 database_id: your-database-id-here
```

**IMPORTANT:** Copy the `database_id` value

#### Step 2.2: Update wrangler.toml
Open `backend/wrangler.toml` and update:

```toml
[[d1_databases]]
binding = "DB"
database_name = "oneclick"
database_id = "YOUR_DATABASE_ID_HERE"    ← Paste your ID here
```

#### Step 2.3: Generate and Run Migrations with Bun
```powershell
# Still in backend folder

# Generate migrations from schema
bun run db:generate

# Apply migrations to database
bun run db:migrate
```

**Output:**
```
✓ Successfully applied migrations
✓ Database tables created
```

#### Step 2.4: Verify Database Setup
```powershell
bun run db:studio
```

This opens **Drizzle Studio** in browser - you can see all tables visually!

---

### Phase 3: Start Development Servers with Bun (5 minutes)

**You need 2 terminal windows open**

#### Terminal 1: Backend Server
```powershell
cd c:\Capstone-Dev\oneclick\backend
bun run dev
```

**You'll see:**
```
✓ Ready on http://localhost:8787
Ready on http://localhost:8787/
Cloudflare Workers development server
```

✅ **Backend is running at: http://localhost:8787**

#### Terminal 2: Frontend Server
```powershell
cd c:\Capstone-Dev\oneclick\frontend
bun run dev
```

**You'll see:**
```
VITE v5.0.7  ready in 234 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

✅ **Frontend is running at: http://localhost:5173**

---

### Phase 4: Test Locally (5 minutes)

#### Step 4.1: Open Browser
Visit: **http://localhost:5173**

You should see the OneClick home page! 🎉

#### Step 4.2: Test User Registration
1. Click **"Sign Up"** button
2. Fill in test data:
   - Name: `Test User`
   - Email: `test@example.com`
   - Phone: `1234567890`
   - Password: `password123`
3. Click **"Sign Up"**

#### Step 4.3: Test User Login
1. Click **"Login"**
2. Enter: `test@example.com` / `password123`
3. Click **"Login"**

#### Step 4.4: Browse Services
1. You should see 6 services: Maid, Sweeper, Cook, Driver, Tutor, Food Delivery
2. Click on any service to see details
3. Check provider filtering

#### Step 4.5: View API Calls
Open **browser console** (F12) → Network tab
- See API requests to `http://localhost:8787/api/*`
- Check request/response data
- Verify no errors

✅ **Local development is working!**

---

## PART 2: PRODUCTION DEPLOYMENT WITH BUN 🚀

### Prerequisites Checklist

Before deploying, ensure you have:

- [ ] Cloudflare account created
- [ ] Bun installed locally
- [ ] Wrangler CLI available: `bun run wrangler --version`
- [ ] GitHub account (optional, for CI/CD)
- [ ] Local development tested and working

---

### Phase 1: Cloudflare Setup (10 minutes)

#### Step 1.1: Create Cloudflare Account
1. Go to https://dash.cloudflare.com
2. Sign up or login
3. Verify email address

#### Step 1.2: Get Cloudflare API Token
1. In Cloudflare Dashboard, go to **Profile** → **API Tokens**
2. Click **"Create Token"**
3. Use template: **"Edit Cloudflare Workers"**
4. Click **"Use template"**
5. Permissions: Check `Account - Workers Scripts - Edit`
6. Click **"Continue to summary"**
7. Click **"Create Token"**
8. **Copy the token** (you'll need it)

#### Step 1.3: Get Cloudflare Account ID
1. In Dashboard, go to **Profile** → **Account ID**
2. **Copy your Account ID**

**Save these values:**
```
CLOUDFLARE_API_TOKEN = xxxxxxxxxxxxxxxx
CLOUDFLARE_ACCOUNT_ID = xxxxxxxxxxxxxxxx
```

---

### Phase 2: Deploy Backend with Bun (5 minutes)

#### Step 2.1: Set Environment Variables
```powershell
$env:CLOUDFLARE_API_TOKEN = "YOUR_API_TOKEN"
$env:CLOUDFLARE_ACCOUNT_ID = "YOUR_ACCOUNT_ID"
```

#### Step 2.2: Type Check Backend
```powershell
cd c:\Capstone-Dev\oneclick\backend
bun run type-check
```

**Output should show no errors:**
```
✓ All types are valid
```

#### Step 2.3: Deploy Backend with Bun
```powershell
bun run wrangler deploy --env production
```

**Output shows:**
```
✓ Successfully published your Worker
✓ https://oneclick-backend.username.workers.dev
```

**Save this URL:**
```
BACKEND_URL = https://oneclick-backend.username.workers.dev
```

#### Step 2.4: Test Backend API
```powershell
curl https://oneclick-backend.username.workers.dev/health
```

**Should return:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-09T10:30:00Z"
}
```

✅ **Backend deployed successfully!**

---

### Phase 3: Deploy Frontend with Bun (10 minutes)

#### Step 3.1: Update Frontend API URL
Edit `frontend/.env.local`:

```
VITE_API_URL=https://oneclick-backend.username.workers.dev/api
```

Replace `username` with your Cloudflare username or worker name.

#### Step 3.2: Build Frontend with Bun
```powershell
cd c:\Capstone-Dev\oneclick\frontend
bun run build
```

**Output shows:**
```
✓ built in XXXms
  dist/
    ├── index.html
    ├── assets/
    │   ├── index-xxx.js
    │   └── index-xxx.css
```

#### Step 3.3: Deploy Frontend with Bun
```powershell
bun run wrangler pages deploy dist --project-name oneclick-frontend
```

**Output shows:**
```
✓ Deployment successful!
🌍 Deployment URL: https://oneclick-frontend.pages.dev
```

**Save this URL:**
```
FRONTEND_URL = https://oneclick-frontend.pages.dev
```

✅ **Frontend deployed successfully!**

---

### Phase 4: Database Initialization (5 minutes)

#### Step 4.1: Seed Services Data with Bun
```powershell
cd backend

bun run wrangler d1 execute oneclick --remote --command "
INSERT INTO services (id, name, description, icon, base_price, estimated_duration, is_active) VALUES
('1', 'maid', 'Professional house cleaning', '🧹', 150, 120, 1),
('2', 'sweeper', 'Floor and area sweeping', '🧹', 50, 60, 1),
('3', 'cook', 'Cooking and meal preparation', '👨‍🍳', 200, 120, 1),
('4', 'driver', 'Transportation and driving services', '🚗', 100, 0, 1),
('5', 'tutor', 'Educational tutoring', '📚', 100, 60, 1),
('6', 'food_delivery', 'Food delivery service', '🍕', 50, 30, 1);
"
```

**Output:**
```
✓ Command executed successfully
✓ 6 rows inserted
```

#### Step 4.2: Verify Services Inserted
```powershell
bun run wrangler d1 execute oneclick --remote --command "SELECT * FROM services;"
```

**Should show 6 services with all details**

✅ **Database initialized with services!**

---

### Phase 5: Production Testing (10 minutes)

#### Step 5.1: Test Frontend (Production)
1. Open: https://oneclick-frontend.pages.dev
2. Wait for page to load (first load might be slow)
3. Should see OneClick homepage
4. Test registration with new email
5. Test login

#### Step 5.2: Test API (Production)
```powershell
# Health check
curl https://oneclick-backend.username.workers.dev/health

# Get all services
curl https://oneclick-backend.username.workers.dev/api/services
```

#### Step 5.3: Test Backend + Frontend Integration
1. On production frontend, register new account
2. Check browser console (F12) for API calls
3. Verify data is being fetched from backend
4. Test login and see token in localStorage

✅ **Production is working!**

---

## BUN COMMANDS REFERENCE

### Bun Package Management
```powershell
bun install                    # Install dependencies (faster than npm)
bun add package-name          # Add new package
bun remove package-name       # Remove package
bun update                    # Update packages
bun list                      # List installed packages
```

### Local Development with Bun
```powershell
# Setup
cd c:\Capstone-Dev\oneclick\backend
bun install
cd ../frontend
bun install

# Database
cd ../backend
bun run wrangler d1 create oneclick
bun run db:generate
bun run db:migrate

# Run servers (2 terminals)
# Terminal 1:
bun run dev

# Terminal 2:
cd ../frontend && bun run dev

# Visit http://localhost:5173
```

### Production Deployment with Bun
```powershell
# Set environment variables
$env:CLOUDFLARE_API_TOKEN = "your-token"
$env:CLOUDFLARE_ACCOUNT_ID = "your-account-id"

# Deploy backend
cd backend
bun run type-check
bun run wrangler deploy --env production

# Deploy frontend
cd ../frontend
bun run build
bun run wrangler pages deploy dist --project-name oneclick-frontend

# Seed database
cd ../backend
bun run wrangler d1 execute oneclick --remote --command "INSERT INTO services..."
```

---

## WHY USE BUN?

✅ **Faster**: 30-50% faster than npm
✅ **Better Windows Support**: Fewer async issues
✅ **Modern**: Better ESM support
✅ **All-in-One**: Built-in TypeScript support
✅ **Compatible**: Works with npm packages
✅ **Simpler**: Single executable

---

## TROUBLESHOOTING WITH BUN

### Issue: Bun command not found

**Solution:**
```powershell
# Add Bun to PATH manually
$env:Path += ";C:\Users\YOUR_USERNAME\.bun\bin"

# Or use full path
C:\Users\YOUR_USERNAME\.bun\bin\bun --version
```

### Issue: Package installation fails

**Solution:**
```powershell
# Clear Bun cache
bun pm cache rm

# Try installation again
bun install
```

### Issue: Port already in use

**Solution:**
```powershell
# Find process using port
netstat -ano | findstr :8787

# Kill process
taskkill /PID <PID> /F
```

### Issue: CORS errors

**Solution:**
1. Check `ALLOWED_ORIGINS` in `backend/.env.local`
2. Should include: `http://localhost:3000,http://localhost:5173`
3. Restart backend: `bun run dev`

### Issue: Database connection failed

**Solution:**
```powershell
# Verify database with Bun
bun run wrangler d1 info oneclick

# Reset local database
Remove-Item local.db

# Re-apply migrations
bun run db:migrate
```

---

## MIGRATE FROM NPM TO BUN

If you were using npm before:

```powershell
# Backup package-lock.json
Copy-Item package-lock.json package-lock.json.backup

# Install with Bun (creates bun.lockb)
bun install

# Both will work together
# npm will use package-lock.json
# Bun will use bun.lockb
```

---

## QUICK CHECKLIST

### Development Setup
- [ ] Bun installed (`bun --version`)
- [ ] Backend: `bun install` (backend folder)
- [ ] Frontend: `bun install` (frontend folder)
- [ ] D1 database created: `bun run wrangler d1 create oneclick`
- [ ] database_id added to wrangler.toml
- [ ] Migrations generated: `bun run db:generate`
- [ ] Migrations applied: `bun run db:migrate`
- [ ] Backend running: `bun run dev` (backend folder)
- [ ] Frontend running: `bun run dev` (frontend folder)
- [ ] Visit: http://localhost:5173 ✅

### Production Deployment
- [ ] Cloudflare account created
- [ ] API Token and Account ID saved
- [ ] Backend type-checked: `bun run type-check`
- [ ] Backend deployed: `bun run wrangler deploy --env production`
- [ ] Frontend built: `bun run build`
- [ ] Frontend deployed: `bun run wrangler pages deploy dist`
- [ ] Database seeded with services
- [ ] Production tested
- [ ] Monitoring enabled ✅

---

## PERFORMANCE COMPARISON

| Task | npm | Bun | Speed |
|------|-----|-----|-------|
| Install (first time) | 60s | 20s | 3x faster |
| Install (cached) | 10s | 3s | 3x faster |
| Run dev | 5s | 3s | 1.6x faster |
| Build | 15s | 12s | 1.25x faster |

---

## BUN vs NPM

| Feature | NPM | Bun |
|---------|-----|-----|
| Install speed | Standard | 3x faster |
| ESM support | Good | Excellent |
| TypeScript | Via ts-node | Built-in |
| Windows support | Issues | Better |
| Package compatibility | Full | Full |
| Lock file | package-lock.json | bun.lockb |

---

## NEXT STEPS

1. ✅ Install Bun
2. ✅ Run `bun install` in backend and frontend
3. ✅ Create D1 database
4. ✅ Generate and apply migrations
5. ✅ Start development servers with `bun run dev`
6. ✅ Test locally
7. ✅ Deploy to Cloudflare
8. ✅ Monitor production

---

**Ready to go faster with Bun?** Start with Step 1! 🚀

Everything works the same as npm - just faster! ⚡
