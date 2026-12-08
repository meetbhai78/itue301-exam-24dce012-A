# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 – Advanced Web Development Frameworks (Set A)  
**Student:** `24dce012` | **Batch:** `A`  
**Repository:** `itue301-exam-24dce012-A`  
**Status:** Verified & Ready for Final Submission (`08/12/2026`)

---

## Project Structure

- `/backend` — Express.js REST API, Mongoose models, JWT auth, middleware pipeline, `node-cache`, and `EventEmitter` async notifications
- `/frontend` — React (Vite) SPA with React Router, `AuthContext`, `ParcelCard`, and lazy-loaded `AgentPanel`

---

## MongoDB Setup Steps

1. Start MongoDB locally on port `27017` (or use a MongoDB Atlas connection string).
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
3. Seed initial hubs (4 hubs, including 1 with `isOperational: false`) and demo accounts:
   ```bash
   cd backend
   npm run seed
   ```

---

## Backend Run Instructions

```bash
cd backend
npm install
cp .env.example .env   # Configure MONGO_URI, JWT_SECRET, PORT
npm start              # Runs: node server.js
```

---

## Frontend Run Instructions

```bash
cd frontend
npm install
cp .env.example .env   # Configure VITE_API_URL=http://localhost:5000/api/v1
npm run dev
```

---

## Task 2: Lazy Loading Bundle-Size Measurement

Measured using `npm run build` (`vite build`) before and after converting `AgentPanel` to `React.lazy + Suspense`:

| Build Variant | Main JS Bundle Size | Separate `AgentPanel` Chunk |
|---|---|---|
| Before `React.lazy` | `174.75 kB` (`56.65 kB` gzip) | None |
| After `React.lazy` | `187.32 kB` (`59.85 kB` gzip) | `AgentPanel-CsNmBehb.js` — `3.89 kB` (`1.65 kB` gzip) |

---

## Task 3: Richardson Maturity Model Level

This API reaches **Level 2** of the Richardson Maturity Model.  
It models domain entities as plural noun resource URIs (`/api/v1/hubs`, `/api/v1/parcels`) and uses appropriate HTTP verbs (`GET`, `POST`, `PATCH`) together with standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing HATEOAS hypermedia controls (Level 3).

---

## Task 5: Cache Response-Time Measurement (`GET /api/v1/hubs`)

Measured from the Express `requestLogger` middleware across 3 cache misses and 3 cache hits (invalidated via `PATCH /api/v1/hubs/:id` between misses):

| Request # | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
|---|---|---|
| 1 | `5.22` | `0.68` |
| 2 | `2.82` | `0.83` |
| 3 | `2.89` | `0.45` |
| **Average** | **`3.64 ms`** | **`0.65 ms`** |

**Interpretation:** Serving hubs from `node-cache` in memory avoids MongoDB query and network round-trip overhead, reducing response time by ~5.6× on average (`0.65 ms` vs `3.64 ms`).

---

## Task 5: Scaling Analysis (3 Backend Instances Behind Load Balancer)

Running 3 Express instances behind a load balancer breaks both `node-cache` and the in-process `EventEmitter` because each instance has isolated process memory. Invalidating `node-cache` on one instance leaves the other two serving stale hub data, so it should be replaced with a shared external cache such as **Redis** to keep instances stateless. Likewise, an in-process `EventEmitter` only executes listeners inside the originating process and loses pending notifications on restart, so it should be replaced with a distributed message broker/queue such as **BullMQ (Redis)** or **RabbitMQ** so any worker can process events reliably.
