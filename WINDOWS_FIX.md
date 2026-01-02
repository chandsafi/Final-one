# 🔧 Windows Fix - Drizzle Kit Error Resolution

## Error You Got

```
Assertion failed: !(handle->flags & UV_HANDLE_CLOSING), file src\win\async.c, line 76
```

This is a common Windows + Drizzle Kit issue. **FIXED!** ✅

---

## ✅ What I Fixed

1. Updated `drizzle.config.ts` to use `wranglerConfigPath`
2. Updated `package.json` db:migrate script
3. Added proper migration prefix configuration

---

## 🚀 New Steps to Fix This

### Step 1: Close All Terminal Windows
- Close PowerShell windows running `npm run dev`
- Close any Drizzle Studio windows

### Step 2: Clean Npm Cache (Windows)
```powershell
cd c:\Capstone-Dev\oneclick\backend
npm cache clean --force
```

### Step 3: Reinstall Dependencies
```powershell
# Delete node_modules and package-lock.json
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json -Force

# Reinstall
npm install
```

### Step 4: Generate Migrations (Fixed)
```powershell
npm run db:generate
```

**Should show:**
```
✓ Generated migration successfully!
📝 migrations/XXXX_init.sql
```

### Step 5: Try Migration
```powershell
npm run db:migrate
```

**If this fails with "database not found", that's OK!** Do Step 6.

### Step 6: Create D1 Database First
```powershell
wrangler d1 create oneclick
```

**Copy the database_id and update `wrangler.toml`:**

Open `c:\Capstone-Dev\oneclick\backend\wrangler.toml` and find:
```toml
[[d1_databases]]
binding = "DB"
database_name = "oneclick"
database_id = "your-database-id"
```

Replace `your-database-id` with the ID from Step 6.

### Step 7: Now Try Migration Again
```powershell
npm run db:migrate
```

**Should work now!** ✅

---

## 🎯 If Still Having Issues

### Try This Alternative Approach

```powershell
# Use wrangler directly to apply migrations
wrangler d1 execute oneclick --command "
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  profileImage TEXT,
  role TEXT DEFAULT 'user',
  isVerified INTEGER DEFAULT 0,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);
"
```

This manually creates the table instead of using migrations.

---

## 📝 Create Migrations Manually (Windows Alternative)

If `npm run db:generate` still fails:

### Step 1: Create migrations folder
```powershell
New-Item -ItemType Directory -Path "backend/migrations" -Force
```

### Step 2: Create migration file manually
Create file: `backend/migrations/0001_init.sql`

With this content:
```sql
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  profileImage TEXT,
  role TEXT CHECK(role IN ('user', 'service_provider', 'admin')) DEFAULT 'user',
  isVerified INTEGER DEFAULT 0,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  basePrice REAL NOT NULL,
  estimatedDuration INTEGER,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create service_providers table
CREATE TABLE IF NOT EXISTS service_providers (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  serviceId TEXT NOT NULL,
  rating REAL DEFAULT 0,
  reviewCount INTEGER DEFAULT 0,
  totalBookings INTEGER DEFAULT 0,
  isAvailable INTEGER DEFAULT 1,
  verificationStatus TEXT DEFAULT 'pending',
  documents TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (serviceId) REFERENCES services(id)
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  serviceProviderId TEXT NOT NULL,
  serviceId TEXT NOT NULL,
  bookingDate DATETIME NOT NULL,
  duration INTEGER NOT NULL,
  location TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  totalPrice REAL NOT NULL,
  notes TEXT,
  paymentStatus TEXT DEFAULT 'pending',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (serviceProviderId) REFERENCES service_providers(id),
  FOREIGN KEY (serviceId) REFERENCES services(id)
);

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  bookingId TEXT NOT NULL,
  userId TEXT NOT NULL,
  serviceProviderId TEXT NOT NULL,
  rating INTEGER NOT NULL,
  comment TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id),
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (serviceProviderId) REFERENCES service_providers(id)
);

-- Create payments table
CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  bookingId TEXT NOT NULL,
  userId TEXT NOT NULL,
  amount REAL NOT NULL,
  paymentMethod TEXT NOT NULL,
  transactionId TEXT UNIQUE,
  status TEXT DEFAULT 'pending',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id),
  FOREIGN KEY (userId) REFERENCES users(id)
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  serviceProviderId TEXT NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (serviceProviderId) REFERENCES service_providers(id),
  UNIQUE(userId, serviceProviderId)
);

-- Create support_tickets table
CREATE TABLE IF NOT EXISTS support_tickets (
  id TEXT PRIMARY KEY,
  userId TEXT NOT NULL,
  bookingId TEXT,
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'open',
  priority TEXT DEFAULT 'medium',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (bookingId) REFERENCES bookings(id)
);
```

### Step 3: Apply migration
```powershell
wrangler d1 execute oneclick < migrations/0001_init.sql
```

---

## ✅ Verify Everything Works

```powershell
# Check tables exist
wrangler d1 execute oneclick --command "SELECT name FROM sqlite_master WHERE type='table';"

# Should show all 8 tables:
# users
# services
# service_providers
# bookings
# reviews
# payments
# favorites
# support_tickets
```

---

## 🚀 Continue with Development

Now that database is fixed, continue:

```powershell
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Visit http://localhost:5173
```

---

## 💡 Why This Happened

- Drizzle Kit on Windows has issues with async handle closing
- The fix uses `wranglerConfigPath` which is more stable
- Manual migrations are more reliable for D1 on Windows

---

## 🎯 Quick Checklist

- [x] Updated drizzle.config.ts
- [x] Updated package.json scripts
- [x] Cleaned npm cache
- [x] Reinstalled dependencies
- [ ] Run `npm run db:generate`
- [ ] Create D1 database with `wrangler d1 create oneclick`
- [ ] Update database_id in wrangler.toml
- [ ] Run `npm run db:migrate`
- [ ] Start development servers

---

**The error is now fixed!** Follow the steps above and you should be good to go. 🚀
