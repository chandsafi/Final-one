# 🚀 OneClick - Quick Start with Bun

**Your OneClick website is ready to run! Follow these simple steps.**

---

## ⚡ **STEP 1: Install Bun (Windows)**

Run this command in PowerShell:

```powershell
powershell -c "irm bun.sh | iex"
```

**Then:**
- Close PowerShell completely
- Open PowerShell again
- Verify: `bun --version` (should show `bun v1.x.x`)

---

## 📂 **STEP 2: Go to Project Folder**

```powershell
cd c:\Capstone-Dev\oneclick
```

---

## 📦 **STEP 3: Install Everything** (Wait 3-5 minutes)

```powershell
bun install
```

This installs dependencies for both backend and frontend.

---

## 🗄️ **STEP 4: Setup Database** (1 minute)

```powershell
bun run db:generate
bun run db:migrate
```

This creates all your database tables.

---

## 🚀 **STEP 5: Start Development**

### **Option A: Both Servers Together** (Easiest)

```powershell
bun run dev
```

### **Option B: Separate Terminals** (Recommended)

**Terminal 1:**
```powershell
bun run dev:backend
```

**Terminal 2:**
```powershell
bun run dev:frontend
```

---

## 🌐 **STEP 6: Open Your Website**

Visit: **http://localhost:5173**

---

## 📋 **All Commands**

```powershell
bun run dev              # Both servers
bun run dev:backend      # Backend only
bun run dev:frontend     # Frontend only
bun run db:generate      # Create migrations
bun run db:migrate       # Create tables
bun run db:studio        # View database
bun run build            # Build for production
bun run type-check       # Check TypeScript
```

---

## 🐛 **Troubleshooting**

### Bun not found?
```powershell
powershell -c "irm bun.sh | iex"
```

### Modules missing?
```powershell
bun install --force
```

### Port in use?
```powershell
taskkill /F /IM node.exe
```

---

## 📚 **More Documentation**

- [START_HERE.md](START_HERE.md) - Detailed setup
- [DEVELOPMENT.md](DEVELOPMENT.md) - Development guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment
- [BUN_COMMANDS_REFERENCE.md](BUN_COMMANDS_REFERENCE.md) - All Bun commands

---

## 🎉 **You're Ready!**

Run `bun run dev` and visit http://localhost:5173

---

## File Structure

```
oneclick/
├── backend/
│   ├── src/
│   │   ├── db/schema.ts
│   │   ├── index.ts (main app)
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── services.ts
│   │   │   └── bookings.ts
│   │   └── middleware/
│   ├── migrations/
│   ├── wrangler.toml
│   ├── drizzle.config.ts
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── ...
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ...
│   │   ├── store/authStore.ts
│   │   ├── api/index.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── README.md
├── DEPLOYMENT.md
├── DEVELOPMENT.md
├── ARCHITECTURE.md
├── setup.sh
└── setup.bat
```

## Services

| Service | Icon | Base Price | Duration |
|---------|------|-----------|----------|
| Maid | 🧹 | ₹150/hr | 2 hours |
| Sweeper | 🧹 | ₹50/hr | 1 hour |
| Cook | 👨‍🍳 | ₹200/hr | 2 hours |
| Driver | 🚗 | ₹100/hr | Variable |
| Tutor | 📚 | ₹100/hr | 1 hour |
| Food Delivery | 🍕 | ₹50 | 30 mins |

## Key Features

✅ User authentication
✅ Service browsing
✅ Provider management
✅ Booking system
✅ Payment tracking
✅ Review system
✅ Support tickets
✅ Responsive design

## Environment URLs

| Environment | Frontend | Backend |
|-------------|----------|---------|
| Local | http://localhost:5173 | http://localhost:8787 |
| Production | https://yourdomain.com | https://api.yourdomain.com |

## Important Files to Update

Before deployment, update:

1. **backend/wrangler.toml**
   - Add your `database_id`
   - Update production domain

2. **frontend/.env.local**
   - Set `VITE_API_URL` to your API endpoint

3. **GitHub Secrets** (for CI/CD)
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`

## Common Issues

| Issue | Solution |
|-------|----------|
| Port in use | Kill process: `lsof -ti:8787 \| xargs kill -9` |
| CORS error | Check `ALLOWED_ORIGINS` in backend `.env` |
| Database error | Reset: `rm local.db && npm run db:migrate` |
| Module not found | Reinstall: `rm -rf node_modules && npm install` |

## Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite + Tailwind |
| Backend | Hono + Cloudflare Workers |
| Database | D1 SQLite + Drizzle ORM |
| Auth | JWT |
| Hosting | Cloudflare (Workers + Pages) |

## Next Steps

1. ✅ Project created
2. ⬜ Set up D1 database
3. ⬜ Deploy to Cloudflare
4. ⬜ Add payment gateway
5. ⬜ Implement notifications
6. ⬜ Add admin panel

---

**Project Status**: Initial setup complete ✓
**Version**: 1.0.0
**Last Updated**: 2024-01-09
