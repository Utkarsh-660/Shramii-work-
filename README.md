# Shramii – Delivery Management Application

Shramii is a role-based delivery management application. Customers create and track delivery orders, administrators manage orders and delivery agents, and agents work through the deliveries assigned to them.

## Features

### Customer
- Registration and login
- Create delivery orders
- View personal orders
- Track order details and delivery status

### Admin
- Admin dashboard
- View all customer orders with full details
- Create delivery agent accounts (name, email, password, phone, vehicle)
- View registered agents
- Assign an agent to a pending order

### Delivery Agent
- Agent dashboard showing only orders assigned to them
- View full details of an assigned order
- Update delivery status, one step at a time:
  `ASSIGNED → PICKED_UP → IN_TRANSIT → DELIVERED`

### Authentication and Authorization
- JWT-based authentication
- JWT stored in an HttpOnly cookie
- Password hashing with bcrypt
- Role-based access control (`CUSTOMER`, `ADMIN`, `AGENT`)
- Role-based protected frontend routes
- Backend authorization checks on every protected endpoint
- After login, users are redirected to the dashboard for their role

## Tech Stack

### Frontend
- React 19 + TypeScript
- Vite
- React Router DOM
- Redux Toolkit (auth state)
- React Hook Form + Zod
- Tailwind CSS
- Native Fetch API (wrapped in `src/utils/api.ts`)

### Backend
- Node.js + Express 5 + TypeScript
- JSON file-based mock database
- JWT (`jsonwebtoken`), `bcryptjs`
- Zod request validation
- Cookie Parser, CORS

## Project Structure

```text
Shramii/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # ProtectedRoute, StatusBadge, ...
│   │   ├── layouts/        # Admin / Agent / Customer layouts
│   │   ├── pages/
│   │   │   ├── admin/      # Dashboard, Orders, Agent management
│   │   │   ├── agent/      # Agent dashboard
│   │   │   └── customer/   # Dashboard, create order, orders, order detail
│   │   ├── schemas/        # Zod schemas
│   │   ├── services/       # API call functions
│   │   ├── store/          # Redux store and auth slice
│   │   ├── types/
│   │   └── utils/          # api.ts, roleRedirect.ts
│   └── package.json
│
├── server/                 # Express backend
│   ├── data/               # users.json, orders.json (JSON "database")
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/     # auth + role checks, error handling
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/       # user and order data access
│   │   ├── types/
│   │   └── utils/
│   └── package.json
│
└── README.md
```

## Prerequisites

- Node.js (LTS recommended)
- npm
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Shramii
```

### 2. Backend

```bash
cd server
npm install
cp .env.example .env     # then fill in the values
npm run dev
```

The API runs on `http://localhost:5000` by default.

### 3. Frontend

In a second terminal:

```bash
cd client
npm install
cp .env.example .env     # set VITE_API_URL if the backend is not on port 5000
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

## Environment Variables

**`server/.env`**

| Variable | Description |
|---|---|
| `PORT` | API port (default `5000`) |
| `CLIENT_ORIGIN` | Frontend origin allowed by CORS (default `http://localhost:5173`) |
| `JWT_SECRET` | Secret used to sign JWTs (required) |
| `JWT_EXPIRES_IN` | Token lifetime (default `7d`) |
| `NODE_ENV` | `development` or `production` (production enables secure cookies) |

**`client/.env`**

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL (default `http://localhost:5000`) |

Never commit your real `.env` files or expose secrets.

## Creating the first admin

Signup always creates a `CUSTOMER`. There is no admin signup endpoint, so create an admin by adding a user to `server/data/users.json` with `"role": "ADMIN"` and a bcrypt-hashed `passwordHash`. Agents are created by the admin from the **Agents** page in the Admin Console.

## Order Workflow

1. A customer creates a delivery order. It starts as `PENDING`.
2. The admin opens the order in **Manage Orders** and assigns a registered agent. The status becomes `ASSIGNED`.
3. The assigned agent marks the package `PICKED_UP`.
4. The agent updates the status to `IN_TRANSIT`.
5. The agent marks the order `DELIVERED`.

Only the assigned agent can update an order, and only to the next status in the sequence. Skipping or reversing a status is rejected by the backend. Customers see the latest status whenever they load their orders.

## API Overview

All endpoints are prefixed with `/api/v1`. Protected endpoints use the JWT HttpOnly cookie.

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Public | Customer registration |
| POST | `/api/v1/auth/login` | Public | Login |
| POST | `/api/v1/auth/logout` | Public | Logout |
| GET | `/api/v1/auth/me` | Any logged in | Get current user |
| POST | `/api/v1/orders` | Customer | Create order |
| GET | `/api/v1/orders/my` | Customer | Get own orders |
| GET | `/api/v1/orders/:id` | Customer | Get own order details |
| GET | `/api/v1/admin/orders` | Admin | View all orders |
| PATCH | `/api/v1/admin/orders/:id/assign` | Admin | Assign an agent (`{ agentId }`) |
| GET | `/api/v1/admin/agents` | Admin | List agents |
| POST | `/api/v1/admin/agents` | Admin | Create an agent |
| GET | `/api/v1/agent/orders` | Agent | View orders assigned to the agent |
| PATCH | `/api/v1/agent/orders/:id/status` | Agent | Update delivery status (`{ status }`) |
| GET | `/api/health` | Public | Health check |

## Testing

No automated tests are set up yet. The checks currently available are:

```bash
cd client && npm run lint && npx tsc -p tsconfig.app.json --noEmit
cd server && npx tsc --noEmit
```

To test the main flow manually: sign up as a customer and create an order, log in as admin and assign an agent, then log in as that agent and move the order through each status.

## AI Usage

AI tools were used as development assistants for:
- Understanding implementation approaches
- Debugging and resolving errors
- Reviewing code and improving implementation
- Assistance with TypeScript and React concepts

All generated suggestions were reviewed, adapted, and tested during development.

## Author

**Utkarsh Sharma**
