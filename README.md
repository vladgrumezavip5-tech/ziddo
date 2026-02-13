# Ziddo Marketplace

Production-grade marketplace scaffold for construction materials with multi-vendor checkout and logistics-aware ordering.

## Stack
- Next.js 14 + TypeScript + Tailwind
- Prisma + PostgreSQL
- JWT auth with refresh tokens + RBAC guard
- BullMQ + Redis notifications queue
- S3-compatible storage environment scaffold

## Monorepo Structure
- `apps/web`: Web app + modular API routes + Prisma
- `docker-compose.yml`: Local infra (PostgreSQL, Redis, MinIO)

## Implemented Modules (Initial Iteration)
1. Auth + RBAC (register/login/refresh/me, role guard)
2. Catalog (category and product APIs, SSR pages)
3. Prisma data model covering marketplace entities (users, suppliers, catalog, cart, orders, payments, disputes, RFQ)
4. Delivery pricing utility
5. Payment provider interface with mock provider
6. Queue scaffold for notification jobs
7. Admin and Supplier dashboard starter views
8. i18n scaffolding for EN/RO/RU
9. OpenAPI endpoint scaffold (`/api/openapi`)

## Local Setup
1. Copy env template:
   ```bash
   cp .env.example .env
   ```
2. Start infrastructure:
   ```bash
   docker compose up -d
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Generate Prisma client and run migration:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```
5. Seed demo data:
   ```bash
   npm run prisma:seed
   ```
6. Start app:
   ```bash
   npm run dev
   ```

## Core Journey Coverage
- Customer journey: browse category/product, auth endpoints ready, delivery pricing utility and payment provider scaffolding in place for checkout orchestration.
- Supplier journey: supplier dashboard scaffold and supplier-linked orders schema via split models.
- Admin journey: admin dashboard scaffold with KYC/disputes/commission overview cards and supplier KYC fields in schema.

## Scripts
- `npm run dev`
- `npm run lint`
- `npm run test`
- `npm run build`
- `npm run prisma:generate`
- `npm run prisma:migrate`
- `npm run prisma:seed`

## Next Iterations
- Complete cart/checkout/order orchestration with multi-supplier split creation and escrow state machine transitions.
- Add chat, disputes workflows, RFQ offers APIs.
- Add end-to-end integration tests and hardened API validation.
