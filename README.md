# MediFinder

Find medicines at nearby pharmacies, compare prices and stock, and verify prescriptions.

## Structure

- `client/`: React + Tailwind CSS web app (Vite)
- `server/`: Node.js + Express + MongoDB API (not started yet)

## Run the web app

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173/login or http://localhost:5173/signup.

In development, requests to `/api` are proxied to the Express server at http://localhost:5000.
The login and signup forms call `POST /api/auth/login` and `POST /api/auth/register`.
