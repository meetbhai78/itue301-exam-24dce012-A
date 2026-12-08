# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 – Advanced Web Development Frameworks (Set A)  
**Student:** `24dce012` | **Batch:** `A`  
**Repository:** `itue301-exam-24dce012-A`

---

## Project Structure

- `/backend` — Express.js REST API, Mongoose models, JWT auth, middleware pipeline, `node-cache`, and `EventEmitter` async notifications
- `/frontend` — React (Vite) SPA with React Router, `AuthContext`, lazy-loaded `AgentPanel`, and Tailwind/CSS styling

---

## MongoDB Setup Steps

1. Start MongoDB locally on port `27017` (or use a MongoDB Atlas connection string).
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
3. Seed initial hubs (including one non-operational hub):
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
npm start              # or: node server.js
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

| Build Variant | Main JS Bundle Size | Separate `AgentPanel` Chunk |
|---|---|---|
| Before `React.lazy` | _Pending measurement_ | No |
| After `React.lazy` | _Pending measurement_ | _Pending measurement_ |

---

## Task 3: Richardson Maturity Model Level

_To be completed after API implementation._

---

## Task 5: Cache Response-Time Measurement (`GET /api/v1/hubs`)

| Request # | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
|---|---|---|
| 1 | _Pending_ | _Pending_ |
| 2 | _Pending_ | _Pending_ |
| 3 | _Pending_ | _Pending_ |
| **Average** | _Pending_ | _Pending_ |

---

## Task 5: Scaling Analysis (3 Backend Instances Behind Load Balancer)

_To be completed._
