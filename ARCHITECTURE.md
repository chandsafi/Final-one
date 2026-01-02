# OneClick - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Frontend (Cloudflare Pages)                 │
│   React 18 + TypeScript + Tailwind CSS                         │
│   - Single Page Application                                     │
│   - Client-side routing                                         │
│   - State management with Zustand                               │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              Backend API (Cloudflare Workers)                   │
│   Hono.js REST API                                              │
│   - Authentication & Authorization                              │
│   - Service Management                                          │
│   - Booking System                                              │
│   - Payment Processing                                          │
│   - User Management                                             │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Database (Cloudflare D1)                      │
│   SQLite with Drizzle ORM                                       │
│   - Users & Profiles                                            │
│   - Services & Providers                                        │
│   - Bookings & Payments                                         │
│   - Reviews & Ratings                                           │
│   - Support Tickets                                             │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Components

```
App
├── Navbar
├── Router
│   ├── HomePage (/)
│   ├── LoginPage (/login)
│   ├── RegisterPage (/register)
│   ├── ServiceDetailPage (/service/:id)
│   ├── BookingPage (/booking)
│   ├── BookingsHistoryPage (/bookings)
│   ├── DashboardPage (/dashboard)
│   └── ProfilePage (/profile)
└── Footer
```

### Backend API Routes

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── GET /me
├── /services
│   ├── GET /
│   ├── GET /:id
│   └── GET /:id/providers
└── /bookings
    ├── POST /
    ├── GET /
    ├── GET /:id
    └── POST /:id/cancel
```

## Database Schema

### Users Table
```typescript
{
  id: UUID (primary key)
  email: String (unique)
  password: String (hashed)
  name: String
  phone: String
  address: String (optional)
  profileImage: String (optional)
  role: 'user' | 'service_provider' | 'admin'
  isVerified: Boolean
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Services Table
```typescript
{
  id: UUID (primary key)
  name: String (unique) - 'maid', 'sweeper', 'cook', 'driver', 'tutor', 'food_delivery'
  description: String
  icon: String
  basePrice: Float
  estimatedDuration: Integer (minutes)
  isActive: Boolean
  createdAt: Timestamp
}
```

### Service Providers Table
```typescript
{
  id: UUID (primary key)
  userId: UUID (foreign key -> users)
  serviceId: UUID (foreign key -> services)
  rating: Float (0-5)
  reviewCount: Integer
  totalBookings: Integer
  isAvailable: Boolean
  verificationStatus: 'pending' | 'verified' | 'rejected'
  documents: JSON array (URLs)
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Bookings Table
```typescript
{
  id: UUID (primary key)
  userId: UUID (foreign key -> users)
  serviceProviderId: UUID (foreign key -> serviceProviders)
  serviceId: UUID (foreign key -> services)
  bookingDate: Timestamp
  duration: Integer (minutes)
  location: String
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  totalPrice: Float
  notes: String (optional)
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded'
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Reviews Table
```typescript
{
  id: UUID (primary key)
  bookingId: UUID (foreign key -> bookings)
  userId: UUID (foreign key -> users)
  serviceProviderId: UUID (foreign key -> serviceProviders)
  rating: Integer (1-5)
  comment: String (optional)
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

### Payments Table
```typescript
{
  id: UUID (primary key)
  bookingId: UUID (foreign key -> bookings)
  userId: UUID (foreign key -> users)
  amount: Float
  paymentMethod: 'card' | 'upi' | 'wallet' | 'bank_transfer'
  transactionId: String (unique)
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

## Authentication Flow

```
User
  │
  ├─► Register
  │   └─► Hash password
  │   └─► Create user in DB
  │   └─► Return success
  │
  ├─► Login
  │   ├─► Validate email & password
  │   ├─► Generate JWT token
  │   ├─► Store token in localStorage
  │   └─► Redirect to home
  │
  └─► Authenticated Requests
      ├─► Add token to Authorization header
      ├─► Backend verifies token
      ├─► Process request
      └─► Return data
```

## Request/Response Flow

### Example: Create Booking

```
Frontend
  │
  ├─► User selects service provider
  ├─► Fills booking details
  ├─► Clicks "Book Now"
  │
  ▼
API Request: POST /api/bookings
{
  "serviceProviderId": "uuid",
  "serviceId": "uuid",
  "bookingDate": "2024-01-15T10:00:00Z",
  "duration": 120,
  "location": "123 Main St",
  "notes": "Please bring supplies"
}
  │
  ▼
Backend Processing
  ├─► Verify user authentication
  ├─► Validate input data
  ├─► Create booking record
  ├─► Update service provider availability
  ├─► Log transaction
  │
  ▼
API Response
{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "pending",
    "totalPrice": 15000,
    ...
  }
}
  │
  ▼
Frontend
  ├─► Update booking state
  ├─► Show success message
  └─► Navigate to booking details
```

## Security Architecture

### Authentication
- JWT tokens stored in localStorage
- Tokens included in Authorization header
- Server-side token validation
- Token expiry (24 hours)

### Database Security
- D1 runs in Cloudflare's secure infrastructure
- Encrypted connections
- No direct public access
- Automated backups

### API Security
- CORS validation
- Input validation with Zod
- Rate limiting (via Cloudflare)
- HTTPS only
- SQL injection prevention (Drizzle ORM)

### Password Security
- Hashed passwords (bcrypt recommended)
- No plain text storage
- Secure password reset flow

## Performance Optimization

### Frontend
- **Code Splitting**: Route-based lazy loading
- **Bundling**: Vite optimizes for production
- **Caching**: Browser and service workers
- **CSS**: Tailwind purges unused styles
- **Images**: Optimize and lazy load

### Backend
- **Database Indexing**: Queries on frequently searched fields
- **Caching**: Cache service lists
- **Pagination**: Limit data per request
- **Compression**: Gzip responses
- **CDN**: Cloudflare global network

### Database
- **Indexes**: On userId, serviceId, bookingDate
- **Query Optimization**: Minimal joins
- **Connection Pooling**: Via D1
- **Backups**: Automatic D1 backups

## Scalability

### Horizontal Scaling
- Cloudflare Workers auto-scale
- D1 handles concurrent requests
- Stateless design

### Data Growth
- D1 SQLite can handle millions of records
- Archive old bookings
- Implement data retention policies

### User Growth
- Workers handle unlimited concurrent requests
- Database indexes for fast queries
- CDN caching for static assets

## Monitoring & Analytics

### Frontend
- Error tracking (Sentry optional)
- User event analytics
- Performance metrics

### Backend
- Request logging
- Error monitoring
- Performance analytics
- Database query logs

### Infrastructure
- Cloudflare Analytics
- Worker performance metrics
- Error rates and response times

## Disaster Recovery

### Backup Strategy
- D1 automatic daily backups
- Code backups via Git
- Environment variable encryption

### Failover
- Multi-region via Cloudflare
- Auto-failover for workers
- Database redundancy

## Future Enhancements

### Real-time Features
- WebSocket for live updates
- Notification system
- Chat/messaging
- Real-time location tracking

### Mobile
- React Native app
- Native push notifications
- Offline-first sync

### Advanced Features
- Machine learning for recommendations
- Predictive pricing
- Automated scheduling
- AI-powered support chat

### Payment
- Multiple payment gateways
- Wallet system
- Subscription plans
- Invoicing system

## Technology Rationale

| Technology | Why |
|-----------|-----|
| Cloudflare Workers | Global edge computing, low latency, serverless |
| D1 Database | Integrated with Workers, SQLite reliability |
| Drizzle ORM | Type-safe queries, migrations, great DX |
| Hono.js | Lightweight, perfect for edge functions |
| React | Large ecosystem, component reusability |
| Tailwind CSS | Utility-first, fast styling, small bundle |
| Zustand | Minimal state management overhead |
| TypeScript | Type safety, better DX |

## Deployment Pipeline

```
Code Commit
  │
  ▼
GitHub Actions
  ├─► Run tests
  ├─► Type check
  ├─► Build backend
  ├─► Build frontend
  │
  ▼
Deploy to Cloudflare
  ├─► Deploy Workers
  ├─► Deploy to Pages
  ├─► Run migrations
  │
  ▼
Production
  ├─► Health checks
  ├─► Smoke tests
  ├─► Monitor performance
  │
  ▼
Done ✓
```

## Conclusion

OneClick is built on a modern, scalable architecture optimized for performance and user experience. The tech stack leverages Cloudflare's global infrastructure for fast, reliable service delivery.
