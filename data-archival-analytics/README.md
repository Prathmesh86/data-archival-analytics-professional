# Task 3: Data Archival & Analytics

Professional full-stack internship assessment project with PostgreSQL data archival, optimized SQL aggregation APIs, and a dynamic Next.js analytics dashboard.

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS, React Query, Zustand, Recharts
- Backend: Node.js, Express.js, PostgreSQL, Joi validation
- Database: PostgreSQL with performance indexes
- DevOps: Docker Compose ready

## New Professional Features Added

- Dynamic dashboard connected to live backend APIs
- Backend JSON response preview shown directly in frontend
- Summary cards for active orders, archived orders, revenue, stores, and archive-ready records
- Recent active orders table from `orders`
- Recent archived orders table from `orders_archive`
- Date filters for analytics
- Professional hero section and cleaner UI
- New combined overview API for fast dashboard loading

## Main Requirements Covered

- `orders` table
- `orders_archive` table
- `POST /api/archive-old-orders`
- Moves orders older than 30 days into archive table using one transaction
- Orders per day analytics
- Total revenue per store analytics
- Top 5 selling items analytics
- Uses `GROUP BY`, indexes, pagination, and SQL aggregation

## Backend APIs

```txt
GET  /
POST /api/archive-old-orders
GET  /api/analytics/summary
GET  /api/analytics/overview
GET  /api/analytics/orders-per-day?page=1&limit=20
GET  /api/analytics/revenue-per-store?page=1&limit=20
GET  /api/analytics/top-selling-items
GET  /api/analytics/recent-orders?table=orders
GET  /api/analytics/recent-orders?table=orders_archive
```

## Quick Run With Docker

```bash
docker compose up --build
```

Open:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

## Manual Run

### 1. Setup PostgreSQL

Create database:

```bash
psql -U postgres
CREATE DATABASE analytics_db;
\q
```

Run schema and seed:

```bash
cd backend
psql -U postgres -d analytics_db -f database/schema.sql
psql -U postgres -d analytics_db -f database/seed.sql
```

### 2. Backend

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

### 3. Frontend

```bash
cd frontend
copy .env.local.example .env.local
npm install
npm run dev
```

Frontend runs on:

```txt
http://localhost:3000
```

Frontend `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## API Testing Examples

Archive old orders:

```bash
curl -X POST http://localhost:5000/api/archive-old-orders
```

Full dashboard response:

```bash
curl http://localhost:5000/api/analytics/overview
```

Orders per day:

```bash
curl "http://localhost:5000/api/analytics/orders-per-day?page=1&limit=20"
```

Revenue per store:

```bash
curl "http://localhost:5000/api/analytics/revenue-per-store?page=1&limit=20"
```

Top 5 selling items:

```bash
curl http://localhost:5000/api/analytics/top-selling-items
```

## Database Optimization

Indexes used:

- `idx_orders_order_date` for archival and date filtering
- `idx_orders_store_date` for revenue per store analytics
- `idx_orders_item_date` for top selling item analytics
- `idx_archive_order_date` and `idx_archive_store_date` for archive lookup

Archival uses a transaction with `DELETE ... RETURNING` and then inserts into `orders_archive`, so old records are moved safely.

## Project Demo Flow

1. Start PostgreSQL database.
2. Run schema and seed files.
3. Start backend.
4. Start frontend.
5. Open dashboard.
6. Check charts and backend result preview.
7. Click **Archive Old Orders**.
8. Active orders decrease and archived orders increase.
