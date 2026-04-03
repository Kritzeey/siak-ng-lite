# SIAK NG Lite Monorepo

SIAK NG Lite is a Turborepo monorepo that contains a microservices backend and a React frontend for basic academic course management.

## Architecture

- `apps/api-gateway`: public entrypoint, security middleware, request forwarding.
- `apps/auth-service`: authentication and session endpoint.
- `apps/courses-service`: course management domain and lecturer/student access rules.
- `apps/frontend`: React Router application for login and role-based dashboard.
- `packages/shared-types`: shared DTO and enum definitions.

Each backend service follows Clean Architecture boundaries:

- `domain`: entities and domain exceptions.
- `application`: use-cases and ports.
- `infrastructure`: adapters (Drizzle, JWT, logger, database).
- `presentation`: routes, controllers, middlewares.

## Auth and Access Control

- Access tokens are JWTs stored in an `HttpOnly` cookie named `access_token`.
- Middleware validates token from cookie first, then `Authorization: Bearer <token>` as fallback for non-browser clients.
- API Gateway applies RBAC checks for lecturer-only mutation endpoints.
- Courses service enforces ownership checks for update and delete.
- CSRF protection for cookie-auth write requests uses strict `Origin`/`Referer` validation at API Gateway.

## Prerequisites

- Node.js 20+
- pnpm 10+
- Docker (for local PostgreSQL)

## Setup

1. Install dependencies:

```bash
pnpm install
```

2. Start local databases:

```bash
docker compose up -d
```

3. Configure environment variables for each service:

- `apps/api-gateway/.env`
  - `PORT`
  - `NODE_ENV`
  - `JWT_SECRET`
  - `AUTH_SERVICE_URL`
  - `COURSES_SERVICE_URL`
  - `FRONTEND_URL`
- `apps/auth-service/.env`
  - `PORT`
  - `NODE_ENV`
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `JWT_EXPIRES_IN`
  - `FRONTEND_URL`
- `apps/courses-service/.env`
  - `PORT`
  - `NODE_ENV`
  - `DATABASE_URL`
  - `JWT_SECRET`
  - `FRONTEND_URL`
- `apps/frontend/.env`
  - `VITE_API_GATEWAY_URL`

4. Run migrations:

```bash
pnpm --filter auth-service db:migrate
pnpm --filter courses-service db:migrate
```

5. Start all apps:

```bash
pnpm dev
```

## Common Commands

- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm format`

## Railway Deployment

- Deploy each app (`api-gateway`, `auth-service`, `courses-service`, `frontend`) as a separate Railway service.
- Set service-specific environment variables from the list above.
- Ensure `FRONTEND_URL` and service URLs point to deployed Railway domains.
- Keep `JWT_SECRET` identical across gateway and backend services.
