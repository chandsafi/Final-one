# ▶️ RUN THESE COMMANDS - Copy & Paste in Order

---

## 1️⃣ Install Bun

```powershell
powershell -c "irm bun.sh | iex"
```

Close and reopen PowerShell. Verify:
```powershell
bun --version
```

---

## 2️⃣ Go to Project

```powershell
cd c:\Capstone-Dev\oneclick
```

---

## 3️⃣ Install Everything

```powershell
bun install
```

Wait for completion (3-5 min).

---

## 4️⃣ Setup Database

```powershell
bun run db:generate
bun run db:migrate
```

---

## 5️⃣ Start Backend (Terminal 1)

```powershell
bun run dev:backend
```

Keep this open.

---

## 6️⃣ Start Frontend (Terminal 2)

Open a new PowerShell and run:

```powershell
cd c:\Capstone-Dev\oneclick
bun run dev:frontend
```

---

## 7️⃣ Open Website

Visit: **http://localhost:5173**

---

## ✅ Done!

You should see the OneClick homepage.

Try:
1. Click Register
2. Create account
3. Browse services

---

## All Commands at a Glance

```powershell
bun run dev:backend       # Terminal 1
bun run dev:frontend      # Terminal 2
bun run dev               # Both together
bun run db:studio         # View database
bun run build             # Build production
```

---

**Next?** Edit services, add features, or deploy!
