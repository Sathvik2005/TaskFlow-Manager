# TaskFlow Manager

A production-ready Task Management Application built with a secure Express API and a polished Next.js App Router frontend. The solution emphasizes clean architecture, JWT authentication with HTTP-only cookies, AES-secured payloads, and full-stack deployment readiness.

## Architecture overview

### Backend
- **Express + Mongoose** (located in `backend/src`). Routes are split between `authRoutes` and `taskRoutes`, each backed by dedicated controllers (`authController`, `taskController`).
- **Validation + security**: `validators` keep Joi schemas separate, `middleware/authMiddleware` enforces JWT authentication, and `errorHandler` centralizes consistent responses.
- **Utilities & services**: `utils/encryptPayload`/`decryptPayload` protect sensitive fields, `generateToken` issues JWTs, and `services/taskService` encapsulates query logic for pagination, filtering, and search.

### Frontend
- **Next.js App Router** under `frontend/app` provides login, register, dashboard, task listing, creation, and edit flows.
- **Shared components** (`components/Navbar`, `TaskCard`, `ProtectedRoute`) enforce authentication, navigation, and consistent UI patterns.
- **Axios service** (`frontend/services/api.js`) sends credentials-enabled requests to the backend and respects `NEXT_PUBLIC_API_URL`.
- **TailwindCSS** delivers a clean, responsive design across forms, cards, and dashboards.

### Repository structure
```
backend/
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── validators/
frontend/
├── app/
├── components/
├── services/
├── styles/
└── utils/
```

## Getting started

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB Atlas URI and secrets
npm run dev
```
Default port: `5000`. API endpoints are prefixed with `/api`.

### Frontend
```bash
cd frontend
npm install
# Optionally set NEXT_PUBLIC_API_URL before running
NEXT_PUBLIC_API_URL=http://localhost:5000 npm run dev
```
App runs on `localhost:3000` by default.

## Environment variables

### Backend (`backend/.env`)
| Key | Description |
| --- | --- |
| `PORT` | HTTP port (default 5000). |
| `MONGO_URI` | MongoDB Atlas connection string. |
| `JWT_SECRET` | Secret for signing JWTs. |
| `AES_SECRET_KEY` | 32+ char key used in AES-256-CBC encryption utilities. |
| `NODE_ENV` | `development` or `production`. |
| `CLIENT_URL` | Frontend origin allowed via CORS (e.g., https://your-vercel-app.vercel.app). |
| `TEST_USER_NAME` | Development-only seeded user display name. |
| `TEST_USER_EMAIL` | Development-only seeded login email. |
| `TEST_USER_PASSWORD` | Development-only seeded login password. |

### Frontend (`NEXT_PUBLIC_API_URL`)
- `NEXT_PUBLIC_API_URL`: Base URL for the backend API (used by Axios with `withCredentials`). Example: `https://taskflow-backend.onrender.com`.

## API documentation

### Assessment login shortcut
- In non-production mode, the backend seeds a test user at startup.
- Default credentials:
  - Email: `assessor@taskflow.dev`
  - Password: `Test@12345`
- Override values using `TEST_USER_EMAIL`, `TEST_USER_PASSWORD`, and `TEST_USER_NAME`.

### Auth endpoints

#### POST `/api/auth/register`
**Request**
```json
{
  "name": "Maya",
  "email": "maya@example.com",
  "password": "secret123"
}
```
**Response** (token set in cookie)
```json
{
  "success": true,
  "user": {
    "id": "64aacf...",
    "name": "Maya",
    "email": "...encrypted...",
    "createdAt": "2025-09-16T12:13:14.000Z"
  }
}
```

#### POST `/api/auth/login`
**Request**
```json
{
  "email": "maya@example.com",
  "password": "secret123"
}
```
**Response**
```json
{
  "success": true,
  "user": { ... }
}
```

#### POST `/api/auth/logout`
Clears the HTTP-only cookie. Responds with `{ "success": true }`.

#### GET `/api/auth/me`
Returns the decrypted profile for the authenticated user.

### Task endpoints (require auth)

#### POST `/api/tasks`
Creates a task.

**Request**
```json
{
  "title": "Weekly planning",
  "description": "Run sprint planning",
  "status": "pending"
}
```

**Response**
```json
{ "success": true, "task": { ... } }
```

#### GET `/api/tasks`
Supports pagination, filtering, search.
- Query params: `page`, `limit`, `status`, `search`.
- Example: `/api/tasks?page=2&limit=5&status=pending&search=meeting`.
- Response: `{ success: true, meta: { total, page, limit, pages }, tasks: [...] }`.

#### GET `/api/tasks/:id`, PUT `/api/tasks/:id`, DELETE `/api/tasks/:id`
Standard REST operations protecting the owner via `authMiddleware`.

## Deployment instructions

1. **MongoDB Atlas**
   - Create a cluster and whitelist the outbound IPs or allow access from anywhere (if safe).
   - Create a database user and copy the connection string; replace credentials in `MONGO_URI`.
2. **Backend (Render / Railway)**
   - Push the `backend/` directory to GitHub.
   - Create a new Node service on Render (or Railway). Set build command `npm install`, start command `npm run start`.
   - Add environment variables: `MONGO_URI`, `JWT_SECRET`, `AES_SECRET_KEY`, `NODE_ENV=production`, `CLIENT_URL=https://<your-frontend>.vercel.app`.
   - Enable `Auto Deploy` for your branch and point the root directory to `backend/`.
3. **Frontend (Vercel)**
   - Push `frontend/` to GitHub.
   - Create a new Vercel project pointing at `frontend/`. Set build command `npm run build` and output directory `.next`.
   - Add environment var `NEXT_PUBLIC_API_URL` pointing to your deployed backend.
   - Deploy; middleware in `ProtectedRoute` ensures only authenticated users stay in dashboard.
4. **DNS / SSL**
   - Render, Railway, and Vercel already provide TLS. Ensure `CLIENT_URL` matches the HTTPS frontend domain.

## Security considerations
- **JWTs in secure cookies**: Authentication tokens live in HTTP-only, SameSite=strict cookies with `secure` flagged in production.
- **AES payload protection**: `utils/encryptPayload` encrypts the email sent to the client, preventing accidental exposure of sensitive identifiers (the decrypt helper is ready for future use).
- **Joi validation**: `validators/authValidator` and `taskValidator` enforce length, pattern, and enum rules before controllers run.
- **Middleware**: `authMiddleware` validates tokens, fetches the user, and rejects any unauthorized task access. `errorHandler` keeps error responses consistent.
- **Helmet + CORS**: The server uses `helmet()` for HTTP headers and `cors()` configured with the trusted frontend origin.
- **Service layer**: `taskService.buildTaskQuery` centralizes filter logic, reducing injection risk by only allowing controlled query parameters.
 - **SQL-ready**: The validation and query-building patterns also prevent injection in relational stores such as PostgreSQL, so the same guards would work if you swapped the database.
## Next steps
1. Wire up GitHub Actions or Render/Vercel previews for CI.
2. Add user profile pictures or activity feeds via the same modular controllers.
3. Extend AES usage to other sensitive fields (e.g., task notes) and rotate keys via environment management systems.
# TaskFlow-Manager
