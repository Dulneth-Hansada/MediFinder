# MediFinder server

Express and MongoDB API. It currently handles login, signup (customers and pharmacies) and roles.

## Run it

```bash
cd server
npm install
cp .env.example .env    # set MONGO_URI and JWT_SECRET
npm run dev             # http://localhost:5000
npm run create-admin    # makes the administrator account from ADMIN_* in .env
```

## Files

- `server.js`: loads .env, connects to MongoDB, starts the server
- `app.js`: Express setup and error handling
- `config/db.js`: MongoDB connection
- `controllers/authController.js`: register, login, logout, me
- `models/User.js`: user schema, password hashing
- `models/Pharmacy.js`: pharmacy schema (owner, approval status, map location)
- `seed/createAdmin.js`: creates or updates the administrator account
- `routes/authRoutes.js`: the /api/auth routes
- `middleware/authMiddleware.js`: `requireAuth` and `requireRole` for protecting other routes

## Endpoints

| Method | Path | Body | Result |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | customer: `fullName` (or `firstName` + `lastName`), `email`, `phone`, `password`, `confirmPassword`, `role: "customer"` | 201 `{ user }`, 400 bad input, 409 email taken |
| POST | `/api/auth/register` | pharmacy: `{ user: {...same fields, role: "pharmacy_user"}, pharmacy: { pharmacyName, registrationNumber, address, city, phone, email, latitude?, longitude? } }` | 201 `{ user, pharmacy }` |
| POST | `/api/auth/login` | `email`, `password`, `remember` | 200 `{ user }` (plus `pharmacy` for pharmacy users), 401 wrong email or password |
| POST | `/api/auth/logout` | none | clears the login cookie |
| GET | `/api/auth/me` | none | 200 `{ user }` (plus `pharmacy` for pharmacy users) if logged in, otherwise 401 |

The body fields are the same names the Login and Register pages already use, so the form values can be sent as they are. `user` is `{ id, role, fullName, email, phone, createdAt }`.

## Roles

| Role | How the account is made | Notes |
| --- | --- | --- |
| `customer` | signup | the default |
| `pharmacy_user` | signup with the pharmacy form | their pharmacy starts as `registrationStatus: "pending"` until an administrator approves it, whatever the form sends |
| `administrator` | `npm run create-admin` only | signup refuses this role |

`pharmacy` is `{ ph_id, owner_u_id, pharmacyName, registrationNumber, listingType, registrationStatus, address, city, phone, email, location, createdAt, updatedAt }`. `location` is GeoJSON, `{ type: "Point", coordinates: [longitude, latitude] }`, and is only there if the pharmacy gave a position.

Errors come back as `{ "message": "..." }`, using the same wording as the page's own validation.

After login or signup the server sets an httpOnly cookie called `token` (a JWT). The frontend has to send requests with `credentials: "include"`. With `remember: true` the cookie lasts 30 days; otherwise it ends when the browser closes.

## Calling it from the frontend

The client runs on http://localhost:5173 and the API on http://localhost:5000. CORS already allows the client.

```js
async function post(path, body) {
  const res = await fetch(`http://localhost:5000/api/auth${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message); // useForm shows this as formError
  return data;
}

// Login.jsx, in onSubmit:    await post("/login", data);
// Register.jsx, in onSubmit: await post("/register", data);
```

Passwords are hashed with bcrypt and are never returned. Login and signup allow 10 failed attempts per 15 minutes per IP.

## Protecting a route

```js
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

router.get("/orders", requireAuth, handler);                         // any logged-in user (req.user)
router.put("/stock", requireAuth, requireRole("pharmacy_user"), handler); // pharmacies only
router.get("/users", requireAuth, requireRole("administrator"), handler); // administrators only
router.get("/x", requireAuth, requireRole("pharmacy_user", "administrator"), handler); // either
```
