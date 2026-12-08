# Tenacious Techies — Full-Stack 3D IT & Digital Solutions Platform

Built with **React 18**, **React Router**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, **Lucide Icons**, **Node.js / Express**, and **MySQL / SQLite**.

## Running Locally

```powershell
cd "C:\Users\arpit\.gemini\antigravity\scratch\tenacious-techies"
npm.cmd run dev
```

- Frontend (Vite): `http://localhost:5173/` (proxies `/api` requests to port `5000`)
- Backend API: `http://127.0.0.1:5000/`

### Production Build & Single-Server Run

```powershell
npm.cmd run build
npm.cmd start
```

Serves both the built React app (`dist/`) and `/api/*` endpoints from `http://127.0.0.1:5000/`.

## Database Configuration (MySQL + Local SQLite Fallback)

- **Default Local Mode**: Because no MySQL server is required out of the box, `server/db.js` automatically initializes a persistent SQLite database at `server/data/tenacious.db` and seeds Services, Demo Portfolio projects, Placeholder Testimonials, and the Admin user.
- **Connecting MySQL**:
  1. Run `server/schema.sql` or point `MYSQL_*` credentials in `.env` (see `.env.example`) to an empty database (`tenacious_techies`).
  2. Set `DB_CLIENT=mysql` in `.env` and restart the server.

## Admin CMS Dashboard (`/admin`)

- URL: `/admin`
- Default Email: `admin@tenacioustechies.local`
- Default Password: `Tenacious@2026`
- Capabilities: Full CRUD for **Services**, **Portfolio Projects**, and **Testimonials**, plus reviewing/updating/deleting **Contact Enquiries** and **IT Career Enquiries**.
