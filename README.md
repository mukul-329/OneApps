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

## Containerization Mode

If you want to run the app entirely in containers, use the Docker Compose file in `infra/docker/docker-compose.yml`.

### 1. Create the container env file

The web container reads its runtime values from the Compose file, but you should still keep a local `apps/web/.env.local` for non-container development. A minimal container-friendly example is:

```env
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/oneapps"
NEXTAUTH_SECRET="<replace-with-a-secure-secret>"
NEXTAUTH_URL="http://localhost:3000"
```

### 2. Start the containers

```bash
docker compose -f infra/docker/docker-compose.yml up -d --build
```

This starts:

- `postgres` on port `5432`
- `web` on port `3000`

### 3. Open the app

Visit:

- **Web app**: `http://localhost:3000`
- **Database UI (pgAdmin)**: `http://localhost:5050`
  - Email: `admin@example.com`
  - Password: `admin`

Once in pgAdmin, you can connect to the PostgreSQL database:
- **Host**: `postgres` (Docker internal hostname)
- **Port**: `5432`
- **Database**: `oneapps`
- **Username**: `postgres`
- **Password**: `postgres`

### 4. Stop the stack

```bash
docker compose -f infra/docker/docker-compose.yml down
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

## Docker Deployment via GitHub Actions

The repository now publishes a Docker image to GitHub Container Registry on every push to `main`.

Published image:

```text
ghcr.io/mukul-329/oneapps-platform:latest
```

On a server or VPS, you can run it with Postgres like this:

```bash
docker pull ghcr.io/mukul-329/oneapps-platform:latest
docker run -d --name oneapps-postgres \
	-e POSTGRES_DB=oneapps \
	-e POSTGRES_USER=postgres \
	-e POSTGRES_PASSWORD=postgres \
	-p 5432:5432 \
	postgres:16-alpine

docker run -d --name oneapps-web \
	-e DATABASE_URL="postgresql://postgres:postgres@host.docker.internal:5432/oneapps" \
	-e NEXTAUTH_URL="http://localhost:3000" \
	-e NEXTAUTH_SECRET="replace-with-a-secure-secret" \
	-p 3000:3000 \
	--restart unless-stopped \
	ghcr.io/mukul-329/oneapps-platform:latest
```

If your server is on Linux, replace `host.docker.internal` with the Postgres container name on the same Docker network, or use a managed database and point `DATABASE_URL` at it.

To automate the server restart from GitHub Actions, add these repository secrets:

```text
DEPLOY_HOST
DEPLOY_USER
DEPLOY_SSH_KEY
GHCR_USERNAME
GHCR_READ_TOKEN
PROD_DATABASE_URL
PROD_NEXTAUTH_URL
PROD_NEXTAUTH_SECRET
```

The deploy workflow uses those secrets to SSH into your server, pull the latest image, and restart `oneapps-web`.

## Next Recommended Steps

1. Finish PostgreSQL migration on a machine with Docker running
2. Persist admin-created apps and categories end to end
3. Add edit and delete actions in admin
4. Persist favorites, recent visits, and redirect analytics
