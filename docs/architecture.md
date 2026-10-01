# OneApps Architecture

## Architecture model

OneApps follows a **three-tier application architecture**. The frontend and backend are delivered together as a Next.js modular monolith, while PostgreSQL is a separate persistence tier.

```text
Browser / React UI
        |
        v
Next.js application server
        |
        v
PostgreSQL database
```

This approach keeps the first deployment operationally simple while maintaining clear separation between presentation, application logic, and data persistence. The backend can be extracted into independent services later if scale or team ownership requires it.

## Tier 1: Frontend

**Tools:** Next.js 14, React 18, TypeScript, CSS

**Responsibilities:**

- Responsive OneApps workspace and service directory
- Search and category filtering
- Saved-service controls and recent-activity views
- Sign-in and role-aware navigation
- Admin catalog forms

The interface is rendered with Next.js App Router pages and client components only where interaction is required.

## Tier 2: Backend

**Tools:** Next.js App Router server components, Route Handlers, Server Actions, NextAuth, Prisma Client

**Responsibilities:**

- Authentication and JWT session handling
- Role-based authorization for directory administration
- Catalog reads and service onboarding
- HTTPS URL validation for official destinations
- Redirect handling through `/go/[slug]`
- Favorite persistence, recent-launch recording, and click-event auditing

The application is a modular monolith: frontend and backend share one Next.js deployable, but server logic remains separate from UI components and database access.

## Tier 3: Database

**Tools:** PostgreSQL, Prisma ORM, Prisma Migrate

**Responsibilities:**

- User accounts and roles
- Service categories and catalog entries
- Saved services
- Recent launches
- Click-event analytics

The Prisma schema includes indexes for user favorites, recent activity, and service/category click-event queries.

## Data flow

1. A user interacts with the React workspace.
2. Next.js server components and route handlers retrieve or update data through Prisma.
3. Prisma reads or writes the relevant PostgreSQL records.
4. When a user launches a service, the backend records optional activity data and redirects to the official destination.

## Deployment boundary

For production, run the Next.js application and PostgreSQL as separate services. Your CI/CD pipeline should build the application image, apply Prisma migrations in a controlled release step, deploy the application, and provide the database connection through `DATABASE_URL`.
