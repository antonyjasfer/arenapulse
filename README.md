# 🏟️ ArenaPulse | Tactical Sports Intelligence

ArenaPulse is an elite sports media platform engineered for sub-second tactical data synchronization and premium visual excellence.

## ⚡ Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, GSAP, TanStack Query.
- **Backend**: Node.js (Express), Socket.io, Prisma ORM, Zod.
- **Security**: JWT Auth, Helmet (CSP), Rate Limiting, XSS Sanitization.
- **Deployment**: Vercel, GitHub Actions CI/CD.

## 🏗️ Architecture
```mermaid
graph TD
    User((Operative)) -->|HTTPS/WSS| Frontend[Vite Frontend]
    Frontend -->|API Requests| Express[Tactical Express API]
    Express -->|ORM| Prisma[Prisma Client]
    Prisma -->|Query| DB[(SQLite/Postgres)]
    Express -->|Events| Sockets[Socket.io Stream]
    Sockets -->|Push| Frontend
```

## 🛠️ Setup Instructions
1. **Clone the Sector**: `git clone ...`
2. **Install Intelligence**: `npm install`
3. **Configure Environment**: Copy `.env.local.example` to `.env.local` and fill secrets.
4. **Initialize Tactical DB**: `npx prisma migrate dev`
5. **Launch Engine**: `npm run dev`

## 🎯 Features
- **Real-Time Match Ticker**: Live score polling via WebSockets.
- **Cmd+K Tactical Search**: Fuzzy search across teams, players, and news.
- **Personalized Command Hub**: Manage favorites and tactical notifications.
- **Premium Visualization**: Radar charts for athlete performance metrics.
- **Secure Sector**: Role-based access control and JWT-secured intelligence.

## 🚀 Deployment Checklist
- [ ] Configure Environment Variables in Vercel.
- [ ] Initialize Production DB (Postgres recommended).
- [ ] Run `npx prisma migrate deploy`.
- [ ] Verify SSL and CSP headers.
- [ ] Run Smoke Tests (check /api/health).
