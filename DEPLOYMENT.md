# Deployment Guide - OneClick

This guide covers deploying OneClick to Cloudflare with D1 database.

## Prerequisites

1. Cloudflare Account (free tier sufficient)
2. Node.js 18+ installed
3. Wrangler CLI installed: `npm install -g wrangler`
4. Git and GitHub account

## Step 1: Create Cloudflare Account & Project

1. Go to [cloudflare.com](https://cloudflare.com) and create account
2. Verify email address

## Step 2: Set Up D1 Database

```bash
cd backend

# Create D1 database
wrangler d1 create oneclick

# This will output database_id - save it
# Update wrangler.toml with the database_id:
# [[d1_databases]]
# binding = "DB"
# database_name = "oneclick"
# database_id = "your-database-id-here"

# Run migrations
wrangler d1 migrations apply oneclick

# Verify database
wrangler d1 info oneclick
```

## Step 3: Configure Wrangler

Edit `backend/wrangler.toml`:

```toml
name = "oneclick-backend"
main = "src/index.ts"
compatibility_date = "2024-01-01"
compatibility_flags = ["nodejs_compat"]

[[d1_databases]]
binding = "DB"
database_name = "oneclick"
database_id = "YOUR_DATABASE_ID_HERE"

[env.production]
name = "oneclick-backend"
routes = [{ pattern = "api.yourdomain.com/*", zone_name = "yourdomain.com" }]

[env.production.vars]
ENVIRONMENT = "production"
API_BASE_URL = "https://api.yourdomain.com"
JWT_SECRET = "your-production-secret-key"
```

## Step 4: Deploy Backend

```bash
cd backend

# Install dependencies
npm install

# Deploy to Cloudflare Workers
wrangler deploy --env production

# Get your deployment URL from the output
# It will be something like: https://oneclick-backend.username.workers.dev
```

## Step 5: Deploy Frontend

### Option A: Cloudflare Pages

```bash
cd frontend

# Install dependencies
npm install

# Build
npm run build

# Create .env.local with production URL
echo "VITE_API_URL=https://oneclick-backend.username.workers.dev/api" > .env.local

# Rebuild with production API
npm run build

# Deploy to Cloudflare Pages
wrangler pages deploy dist --project-name oneclick-frontend
```

### Option B: Connect Git Repository

1. Push code to GitHub
2. Go to Cloudflare Dashboard > Pages
3. Click "Create a Project" > "Connect to Git"
4. Select your repository
5. Configure build settings:
   - Framework preset: Vite
   - Build command: `npm install && npm run build`
   - Build output directory: `dist`
   - Environment variables:
     - `VITE_API_URL`: Your Workers URL

## Step 6: Configure Custom Domain (Optional)

1. Go to Cloudflare Dashboard
2. Select your project
3. Go to Custom Domain
4. Add your domain (e.g., oneclick.com, api.oneclick.com)
5. Update nameservers in domain registrar

## Step 7: Set Up Environment Variables

### Production Backend Variables

In Cloudflare Dashboard:
1. Workers > oneclick-backend > Settings > Environment Variables
2. Add:
   - `JWT_SECRET`: Strong random string
   - `ENVIRONMENT`: "production"
   - `API_BASE_URL`: Your API domain

### Production Frontend Variables

In Pages deployment:
1. Settings > Environment Variables
2. Add:
   - `VITE_API_URL`: Your backend API URL

## Step 8: Initialize Database with Seed Data

```bash
cd backend

# Connect to production database
wrangler d1 execute oneclick --remote < migrations/seed.sql

# Or insert services manually:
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

## Step 9: Testing

1. Frontend: Visit your Pages URL
2. Backend: Test API endpoints:
   ```bash
   curl https://api.yourname.workers.dev/health
   ```
3. Register a test account
4. Create a test booking

## Step 10: Monitoring & Logging

In Cloudflare Dashboard:
1. **Workers**: View real-time logs
2. **Pages**: View deployment logs
3. **Analytics**: Monitor performance and errors

## Troubleshooting

### Database Connection Issues

```bash
# Check D1 database status
wrangler d1 info oneclick --remote

# Verify migrations
wrangler d1 migrations list oneclick --remote
```

### Deployment Failures

```bash
# Check build logs
wrangler deploy --verbose

# View worker logs
wrangler tail
```

### CORS Issues

Update `wrangler.toml`:
```toml
[env.production.vars]
ALLOWED_ORIGINS = "https://yourdomain.com,https://api.yourdomain.com"
```

## Cost Estimation (Monthly)

| Service | Free Tier | Pricing |
|---------|-----------|---------|
| Workers | 100,000 requests | $0.15 per million requests |
| Pages | Unlimited | Free with custom domain |
| D1 | 5 GB storage | Included in Workers pricing |

**Estimated monthly cost**: $0-10 for hobby usage

## Next Steps

1. Set up CI/CD pipeline with GitHub Actions
2. Configure automatic deployments
3. Set up monitoring and alerting
4. Add custom analytics
5. Configure email notifications

## Support

For issues, check:
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [D1 Documentation](https://developers.cloudflare.com/d1/)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
