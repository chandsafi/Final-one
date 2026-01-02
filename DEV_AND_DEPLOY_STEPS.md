# 🚀 OneClick - Development & Deployment Complete Guide

This guide shows you exactly how to set up local development and deploy to production.

---

## PART 1: LOCAL DEVELOPMENT SETUP ⚙️

### Phase 1: Initial Project Setup (5 minutes)

#### Step 1.1: Navigate to Project
```powershell
cd c:\Capstone-Dev\oneclick
```

#### Step 1.2: Run Automatic Setup (Windows)
```powershell
.\setup.bat
```

**What this does:**
- ✅ Installs backend dependencies (npm install)
- ✅ Installs frontend dependencies (npm install)
- ✅ Creates `.env.local` files in backend and frontend
- ✅ Sets up environment variables
- ✅ Ready for next step!

**Wait for completion** - You'll see success message at the end.

---

### Phase 2: Database Setup (10 minutes)

#### Step 2.1: Create Cloudflare D1 Database
```powershell
cd backend
wrangler d1 create oneclick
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

#### Step 2.3: Generate and Run Migrations
```powershell
# Still in backend folder

# Generate migrations from schema
npm run db:generate

# Apply migrations to database
npm run db:migrate
```

**Output:**
```
✓ Successfully applied migrations
✓ Database tables created
```

#### Step 2.4: Verify Database Setup
```powershell
npm run db:studio
```

This opens **Drizzle Studio** in browser - you can see all tables visually!

---

### Phase 3: Start Development Servers (5 minutes)

**You need 2 terminal windows open**

#### Terminal 1: Backend Server
```powershell
cd c:\Capstone-Dev\oneclick\backend
npm run dev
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
npm run dev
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

## PART 2: PRODUCTION DEPLOYMENT 🚀

### Prerequisites Checklist

Before deploying, ensure you have:

- [ ] Cloudflare account created
- [ ] Node.js 18+ installed
- [ ] Wrangler CLI installed globally: `npm install -g wrangler`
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

### Phase 2: Deploy Backend to Cloudflare Workers (5 minutes)

#### Step 2.1: Set Environment Variables Locally
```powershell
$env:CLOUDFLARE_API_TOKEN = "YOUR_API_TOKEN"
$env:CLOUDFLARE_ACCOUNT_ID = "YOUR_ACCOUNT_ID"
```

#### Step 2.2: Type Check Backend
```powershell
cd c:\Capstone-Dev\oneclick\backend
npm run type-check
```

**Output should show no errors:**
```
✓ All types are valid
```

#### Step 2.3: Deploy Backend
```powershell
wrangler deploy --env production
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

### Phase 3: Deploy Frontend to Cloudflare Pages (10 minutes)

#### Step 3.1: Update Frontend API URL
Edit `frontend/.env.local`:

```
VITE_API_URL=https://oneclick-backend.username.workers.dev/api
```

Replace `username` with your Cloudflare username or worker name.

#### Step 3.2: Build Frontend
```powershell
cd c:\Capstone-Dev\oneclick\frontend
npm run build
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

#### Step 3.3: Deploy Frontend
```powershell
wrangler pages deploy dist --project-name oneclick-frontend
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

#### Step 4.1: Seed Services Data
```powershell
cd backend

wrangler d1 execute oneclick --remote --command "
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
wrangler d1 execute oneclick --remote --command "SELECT * FROM services;"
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

## QUICK REFERENCE COMMANDS

### Local Development
```powershell
# Setup
cd c:\Capstone-Dev\oneclick
.\setup.bat

# Database
cd backend
wrangler d1 create oneclick
npm run db:generate
npm run db:migrate

# Run servers (2 terminals)
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend && npm run dev

# Visit http://localhost:5173
```

### Production Deployment
```powershell
# Set environment variables
$env:CLOUDFLARE_API_TOKEN = "your-token"
$env:CLOUDFLARE_ACCOUNT_ID = "your-account-id"

# Deploy backend
cd backend
npm run type-check
wrangler deploy --env production

# Deploy frontend
cd frontend
npm run build
wrangler pages deploy dist --project-name oneclick-frontend

# Seed database
wrangler d1 execute oneclick --remote --command "INSERT INTO services..."
```

---

## TROUBLESHOOTING

### Issue: Port 8787 already in use

**Solution:**
```powershell
# Find process using port
netstat -ano | findstr :8787

# Kill process
taskkill /PID <PID> /F

# Try again
npm run dev
```

### Issue: CORS errors in frontend

**Solution:**
1. Check `ALLOWED_ORIGINS` in `backend/.env.local`
2. Should include: `http://localhost:3000,http://localhost:5173`
3. Restart backend: `npm run dev`

### Issue: Database connection failed

**Solution:**
```powershell
# Verify database
wrangler d1 info oneclick

# Reset local database
rm local.db

# Re-apply migrations
npm run db:migrate
```

### Issue: Deployment fails

**Solution:**
```powershell
# Check errors
wrangler deploy --verbose

# Check credentials
echo $env:CLOUDFLARE_API_TOKEN
echo $env:CLOUDFLARE_ACCOUNT_ID

# View deployment logs
wrangler tail
```

### Issue: Frontend not connecting to backend

**Solution:**
1. Check `VITE_API_URL` in `frontend/.env.local`
2. Should be your backend URL
3. Rebuild: `npm run build`
4. Redeploy: `wrangler pages deploy dist`

---

## ENVIRONMENT CHECKLIST

### Local Development (.env.local)

**Backend `backend/.env.local`:**
```
DATABASE_URL=file:./local.db
ENVIRONMENT=development
API_BASE_URL=http://localhost:8787
JWT_SECRET=dev-secret-key-change-in-production
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

**Frontend `frontend/.env.local`:**
```
VITE_API_URL=http://localhost:8787/api
```

### Production

**Backend (Cloudflare Secrets):**
- `JWT_SECRET` = Strong random string
- `ENVIRONMENT` = production
- `ALLOWED_ORIGINS` = Your frontend domain

**Frontend (Build time):**
- `VITE_API_URL` = Your backend workers URL

---

## MONITORING PRODUCTION

### View Backend Logs
```powershell
wrangler tail
```

### Monitor in Cloudflare Dashboard
1. Go to https://dash.cloudflare.com
2. Select your account
3. **Workers** → See real-time logs
4. **Pages** → See deployment status
5. **Analytics** → View performance metrics

---

## COMMON TASKS

### Update Code and Redeploy Backend
```powershell
cd backend
npm run type-check
wrangler deploy --env production
```

### Update Code and Redeploy Frontend
```powershell
cd frontend
npm run build
wrangler pages deploy dist --project-name oneclick-frontend
```

### Add New Service
```powershell
wrangler d1 execute oneclick --remote --command "
INSERT INTO services (id, name, description, icon, base_price) VALUES
('7', 'service_name', 'description', '📱', 100);
"
```

### View Database (Local)
```powershell
cd backend
npm run db:studio
```

### View Database (Production)
```powershell
wrangler d1 execute oneclick --remote --command "SELECT * FROM services;"
```

---

## NEXT STEPS

1. ✅ Complete Phase 1 (Local Dev Setup)
2. ✅ Complete Phase 2 (Production Deploy)
3. ✅ Test in production
4. 🔄 Set up custom domain (optional)
5. 🔄 Enable automatic deployments with GitHub Actions
6. 🔄 Add monitoring and alerting
7. 🔄 Implement payment gateway

---

## URLS TO SAVE

After deployment, save these:

```
LOCAL:
- Frontend: http://localhost:5173
- Backend: http://localhost:8787
- Database: Via npm run db:studio

PRODUCTION:
- Frontend: https://oneclick-frontend.pages.dev
- Backend: https://oneclick-backend.username.workers.dev
- Dashboard: https://dash.cloudflare.com
```

---

## QUICK HELP

**Something not working?**
1. Check error message carefully
2. Check the troubleshooting section above
3. Check DEVELOPMENT.md for dev issues
4. Check DEPLOYMENT.md for deploy issues
5. Check ARCHITECTURE.md to understand the system

---

**Ready to start?** Follow Part 1 first, then Part 2! 🚀
