# OneClick - Services Marketplace

A complete full-stack application for booking household services like maid, sweeper, cook, driver, tutor, and food delivery.

## Project Structure

```
oneclick/
├── backend/          # Cloudflare Workers backend
├── frontend/         # React + Vite frontend
└── database/         # Database migrations
```

## Tech Stack

- **Backend**: Hono.js + Cloudflare Workers + Drizzle ORM
- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Database**: Cloudflare D1 (SQLite)
- **Deployment**: Cloudflare Workers + Pages

## Setup & Installation

### Prerequisites

- Node.js 18+
- Wrangler CLI (`npm install -g wrangler`)
- Git

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env.local

# Set up database
npm run db:generate
npm run db:migrate

# Run locally
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install

# Create .env.local
echo "VITE_API_URL=http://localhost:8787/api" > .env.local

# Run development server
npm run dev
```

## Services Offered

1. **Maid** - House cleaning and tidying
2. **Sweeper** - Floor and area sweeping
3. **Cook** - Cooking and meal preparation
4. **Driver** - Transportation services
5. **Tutor** - Educational tutoring
6. **Food Delivery** - Food delivery services

## Database Schema

### Core Tables

- **users**: Customer and service provider accounts
- **services**: Available service types
- **service_providers**: Verified service providers
- **bookings**: User bookings and orders
- **reviews**: Customer reviews and ratings
- **payments**: Payment records
- **favorites**: User favorite providers

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service details
- `GET /api/services/:id/providers` - Get service providers

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `POST /api/bookings/:id/cancel` - Cancel booking

## Deployment

### Deploy Backend to Cloudflare Workers

```bash
cd backend

# Set up Cloudflare D1 Database
wrangler d1 create oneclick

# Deploy
wrangler deploy
```

### Deploy Frontend to Cloudflare Pages

```bash
cd frontend

# Build
npm run build

# Deploy using Wrangler
wrangler pages deploy dist
```

## Environment Variables

### Backend (.env.local)
```
ENVIRONMENT=development
API_BASE_URL=http://localhost:8787
JWT_SECRET=your-secret-key
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:8787/api
```

## Development

### Running Both Services Locally

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

Then visit `http://localhost:5173`

## Features

- ✅ User registration and authentication
- ✅ Service browsing and filtering
- ✅ Service provider profiles with ratings
- ✅ Easy booking system
- ✅ Booking history
- ✅ Review and rating system
- ✅ Payment integration
- ✅ Support ticketing

## Next Steps

1. Implement payment gateway (Stripe, Razorpay, etc.)
2. Add real-time notifications (Pusher, Socket.io)
3. Implement service provider dashboard
4. Add admin management panel
5. Set up email notifications
6. Implement SMS notifications

## License

MIT

## Support

For support, email support@oneclick.com or open an issue on GitHub.
