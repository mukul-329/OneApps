# OneApps Platform

OneApps Platform is a category-based app launcher that lets users discover and open official websites from one place instead of switching across multiple apps and tabs.

## What It Does

- Category-based app discovery
- Search and filter across apps
- Redirect users to official app or website URLs
- Demo sign-in with role-based access
- Admin onboarding for categories and app listings
- Prisma-ready data layer with PostgreSQL support

## Current Status

The project is ready to push to GitHub and clone on another laptop.

Working today:

- Next.js app shell
- Sign-in flow using NextAuth credentials
- Admin route protection
- Catalog browsing UI
- Admin forms for app and category onboarding
- Prisma client integration
- Docker Compose file for PostgreSQL

Still in progress:

- Full database migration and live persistence verification
- Favorites and recent visits persistence
- Click analytics persistence
- Edit and delete flows in admin

## Tech Stack

- Next.js 14
- React 18
- NextAuth
- Prisma
- PostgreSQL
- Docker Compose
- GitHub Actions

## Project Structure

```text
.
|-- apps/
|   `-- web/
|-- docs/
|-- infra/
|   |-- docker/
|   |-- kubernetes/
|   `-- terraform/
|-- .github/
|   `-- workflows/
`-- package.json
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/mukul-329/OneApps.git
cd OneApps
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the local environment file

Copy `apps/web/.env.example` to `apps/web/.env.local` and set:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/oneapps"
NEXTAUTH_SECRET="replace-with-a-secure-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Start PostgreSQL

```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

### 5. Generate Prisma client

```bash
npm run db:generate
```

### 6. Run migrations

```bash
npm run db:migrate
```

### 7. Start the app

```bash
npm run dev
```

Then open:

- `http://localhost:3000`

## Demo Credentials

- Admin: `mukul@example.com` / `Password@123`
- User: `user@example.com` / `Password@123`

## Important Notes

- The app redirects to official third-party sites. It does not host or clone those services.
- If PostgreSQL is not running yet, parts of the catalog can fall back to mock data.
- Do not commit `apps/web/.env.local`, `node_modules`, or local log files.

## GitHub Push Steps

After you copy this project to the machine where you want to push:

```bash
git init
git branch -M main
git remote add origin https://github.com/mukul-329/OneApps.git
git add .
git commit -m "Initial commit for OneApps Platform"
git push -u origin main
```

If the remote already has content:

```bash
git remote set-url origin https://github.com/mukul-329/OneApps.git
git add .
git commit -m "Prepare OneApps Platform for GitHub"
git push -u origin main
```

## Next Recommended Steps

1. Finish PostgreSQL migration on a machine with Docker running
2. Persist admin-created apps and categories end to end
3. Add edit and delete actions in admin
4. Persist favorites, recent visits, and redirect analytics
