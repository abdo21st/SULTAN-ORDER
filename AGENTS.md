# SULTAN-ORDER

This Next.js App Router project uses React, TypeScript, and MongoDB through Mongoose.

## Development commands

- Install dependencies with `npm ci`.
- Start the development server with `npm run dev`.
- Run ESLint with `npm run lint`.
- Build for production with `npm run build`.

The current [package manifest](package.json) has no automated test script. For a behavior change, record the specific flow or inputs checked alongside any automated checks.

## Order flow

- [Orders API](app/api/orders/route.ts) lists and creates orders.
- [Order model](app/models/Order.ts) defines the persistence schema.
- [Client store](app/lib/store.ts) fetches the order list and uses it for search, filters, and lookup by ID. Check those callers when changing what the list returns.
- [Database connection](app/lib/db.ts) reads `MONGODB_URI` from the environment. Set it in `.env.local` to connect to a development database.
