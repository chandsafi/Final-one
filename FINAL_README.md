# OneClick - One-Click Services Marketplace

Complete full-stack web application for booking household services. Built with modern technologies and deployed on Cloudflare's edge infrastructure.

## 🚀 Features

- **🔐 User Authentication**: Secure registration and login
- **📱 Service Browsing**: Browse 6 essential services
- **👨‍💼 Provider Profiles**: View ratings and reviews
- **📅 Easy Booking**: Simple booking interface
- **💳 Payment Integration**: Multiple payment methods
- **⭐ Review System**: Rate and review providers
- **📞 Support System**: Customer support tickets
- **📱 Responsive Design**: Works on all devices

## 🛠 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast bundler
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Zustand** - State management
- **Axios** - HTTP client

### Backend
- **Hono.js** - Web framework
- **Cloudflare Workers** - Serverless compute
- **D1 Database** - SQLite
- **Drizzle ORM** - Database ORM
- **Zod** - Validation

### Deployment
- **Cloudflare Workers** - Backend
- **Cloudflare Pages** - Frontend
- **Cloudflare D1** - Database

## 📦 Services Offered

| Service | Price | Duration |
|---------|-------|----------|
| 🧹 Maid | ₹150/hr | 2 hours |
| 🧹 Sweeper | ₹50/hr | 1 hour |
| 👨‍🍳 Cook | ₹200/hr | 2 hours |
| 🚗 Driver | ₹100/hr | Variable |
| 📚 Tutor | ₹100/hr | 1 hour |
| 🍕 Food Delivery | ₹50 | 30 mins |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Cloudflare account (free)

### Installation

1. **Clone/Navigate to project**
   ```bash
   cd oneclick
   ```

2. **Run setup script**
   ```bash
   # macOS/Linux
   bash setup.sh

   # Windows
   setup.bat
   ```

3. **Set up database**
   ```bash
   cd backend
   wrangler d1 create oneclick
   npm run db:generate
   npm run db:migrate
   ```

4. **Start development servers**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev

   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

5. **Visit http://localhost:5173**

## 📚 Documentation

- [README.md](README.md) - Full documentation
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- [DEVELOPMENT.md](DEVELOPMENT.md) - Development guide
- [ARCHITECTURE.md](ARCHITECTURE.md) - System architecture
- [QUICK_START.md](QUICK_START.md) - Quick reference

## 🏗 Project Structure

```
oneclick/
├── backend/          # Cloudflare Workers API
├── frontend/         # React + Vite app
├── database/         # Migrations
├── README.md
├── DEPLOYMENT.md
├── DEVELOPMENT.md
├── ARCHITECTURE.md
└── QUICK_START.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user

### Services
- `GET /api/services` - All services
- `GET /api/services/:id` - Service details
- `GET /api/services/:id/providers` - Providers

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - User bookings
- `GET /api/bookings/:id` - Booking details
- `POST /api/bookings/:id/cancel` - Cancel

## 🚀 Deployment

### Deploy to Cloudflare

```bash
# Backend
cd backend
wrangler deploy --env production

# Frontend
cd frontend
npm run build
wrangler pages deploy dist
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 💻 Development

### Available Commands

**Backend**
```bash
cd backend
npm run dev              # Dev server
npm run build           # Build
npm run deploy          # Deploy
npm run db:migrate      # Run migrations
npm run db:generate     # Generate migrations
npm run db:studio       # Drizzle Studio
```

**Frontend**
```bash
cd frontend
npm run dev             # Dev server
npm run build          # Build
npm run preview        # Preview build
npm run type-check     # TypeScript check
```

## 📋 Database Schema

### Core Tables
- **users** - User accounts and profiles
- **services** - Service definitions
- **service_providers** - Provider profiles
- **bookings** - Customer bookings
- **reviews** - Reviews and ratings
- **payments** - Payment records
- **favorites** - User favorites
- **support_tickets** - Support requests

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed schema.

## 🔐 Security Features

✅ JWT authentication
✅ Password hashing
✅ CORS validation
✅ Input validation (Zod)
✅ SQL injection prevention
✅ HTTPS only
✅ Secure D1 database

## 📊 Monitoring

Monitor your deployment:
- Cloudflare Dashboard - Workers & Pages
- Worker Logs - Real-time logs
- Analytics - Performance metrics
- Errors - Error tracking

## 🎯 Roadmap

- [ ] Payment gateway integration
- [ ] Real-time notifications
- [ ] Service provider dashboard
- [ ] Admin management panel
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Mobile app (React Native)
- [ ] AI recommendations

## 💰 Pricing

| Service | Cost/Month |
|---------|-----------|
| Workers | Free - $0.15/M requests |
| Pages | Free |
| D1 Database | Free (5GB included) |

**Typical monthly cost**: $0-10 for hobby usage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - See LICENSE file

## 📞 Support

- 📧 Email: support@oneclick.com
- 🐛 Issues: GitHub Issues
- 💬 Discussion: GitHub Discussions

## 🙏 Acknowledgments

Built with:
- [Cloudflare](https://cloudflare.com)
- [React](https://react.dev)
- [Hono.js](https://hono.dev)
- [Drizzle ORM](https://orm.drizzle.team)
- [Tailwind CSS](https://tailwindcss.com)

---

**Made with ❤️ for easy service booking**

Visit [oneclick.com](https://oneclick.com) | [GitHub](https://github.com/oneclick)
