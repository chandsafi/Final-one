# OneClick - Local Development Guide

## Quick Start

### 1. Initial Setup

```bash
# Clone or navigate to project
cd oneclick

# Run setup script
# On macOS/Linux:
bash setup.sh

# On Windows:
setup.bat
```

### 2. Set Up Database

```bash
cd backend

# Create D1 database
wrangler d1 create oneclick

# Copy database_id from output to wrangler.toml
# Then run:
npm run db:generate
npm run db:migrate
```

### 3. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Visit http://localhost:5173

## Project Structure

```
oneclick/
├── backend/                 # Hono + Cloudflare Workers API
│   ├── src/
│   │   ├── db/             # Database & Drizzle schema
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth, CORS, etc.
│   │   └── index.ts        # Main app file
│   ├── migrations/         # Database migrations
│   ├── wrangler.toml       # Wrangler configuration
│   └── package.json
│
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── store/          # Zustand stores
│   │   ├── api/            # API client
│   │   ├── types/          # TypeScript types
│   │   └── App.tsx
│   ├── vite.config.ts
│   └── package.json
│
├── database/               # Database related files
├── README.md
├── DEPLOYMENT.md
└── ARCHITECTURE.md
```

## Available Commands

### Backend

```bash
cd backend

npm run dev              # Start dev server
npm run build           # Build for production
npm run deploy          # Deploy to Cloudflare
npm run db:migrate      # Run database migrations
npm run db:generate     # Generate new migrations
npm run db:studio       # Open Drizzle Studio
npm run type-check      # TypeScript check
```

### Frontend

```bash
cd frontend

npm run dev             # Start dev server
npm run build          # Build for production
npm run preview        # Preview production build
npm run lint           # Run ESLint
npm run type-check     # TypeScript check
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service details
- `GET /api/services/:id/providers` - List providers

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user's bookings
- `GET /api/bookings/:id` - Get booking details
- `POST /api/bookings/:id/cancel` - Cancel booking

## Database Schema

### Users
- User registration and profiles
- Support for customers and service providers

### Services
- 6 core services: maid, sweeper, cook, driver, tutor, food delivery
- Pricing and duration info

### Service Providers
- Provider profiles linked to users
- Ratings and verification status

### Bookings
- Customer bookings with status tracking
- Payment integration

### Reviews & Ratings
- Customer feedback system
- Ratings for providers

### Payments
- Payment records and status
- Multiple payment methods support

### Support Tickets
- Customer support system
- Issue tracking

## Environment Variables

### Backend (.env.local)

```
DATABASE_URL=file:./local.db
ENVIRONMENT=development
API_BASE_URL=http://localhost:8787
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
JWT_SECRET=dev-secret-key-change-in-production
```

### Frontend (.env.local)

```
VITE_API_URL=http://localhost:8787/api
```

## Testing

### Backend Testing

```bash
cd backend

# Create a test script or use curl
curl http://localhost:8787/health

# Test registration
curl -X POST http://localhost:8787/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User",
    "phone": "1234567890"
  }'
```

### Frontend Testing

1. Open http://localhost:5173
2. Sign up with test account
3. Browse services
4. Create a booking
5. View booking history

## Troubleshooting

### Port Already in Use

```bash
# macOS/Linux - Kill process on port
lsof -ti:8787 | xargs kill -9   # Backend
lsof -ti:5173 | xargs kill -9   # Frontend

# Windows
netstat -ano | findstr :8787
taskkill /PID <PID> /F
```

### Database Issues

```bash
cd backend

# Reset local database
rm local.db

# Regenerate migrations
npm run db:generate

# Re-apply migrations
npm run db:migrate
```

### CORS Errors

Check that both URLs are in `ALLOWED_ORIGINS` in backend `.env.local`

### Module Not Found

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Performance Optimization

### Frontend
- Code splitting with React.lazy()
- Image optimization
- CSS minification (Tailwind)
- Build size < 200KB gzipped

### Backend
- Request caching with Cloudflare
- Database query optimization
- Gzip compression

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS only
- [ ] Validate all inputs
- [ ] Implement rate limiting
- [ ] Add request logging
- [ ] Use secure CORS policy
- [ ] Hash passwords with bcrypt
- [ ] Implement 2FA for providers
- [ ] Add API authentication

## Next Development Steps

1. **Complete Page Implementations**
   - ServiceDetail page with provider list
   - Booking creation form
   - Booking history with filters
   - Profile/account management

2. **Payment Integration**
   - Stripe or Razorpay integration
   - Payment processing
   - Receipt generation

3. **Real-time Features**
   - WebSocket for booking updates
   - Live location tracking for drivers
   - In-app notifications

4. **Admin Dashboard**
   - User management
   - Service provider verification
   - Booking analytics
   - Payment tracking

5. **Mobile App**
   - React Native version
   - Native push notifications
   - Offline support

## Resources

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Hono.js Documentation](https://hono.dev/)
- [Drizzle ORM Guide](https://orm.drizzle.team/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review error logs
3. Check GitHub Issues
4. Contact: support@oneclick.com
