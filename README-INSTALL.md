# HomeCarey — Luxury Home Care Platform

A complete, production-style home-services platform: claymorphism + neumorphism
landing page, **role-based login** (Customer · Staff · Admin), a **real-time
booking system** (a slot booked on any device instantly shows as unavailable on
every other device), a spiral-**notebook customer dashboard with page-turn
animations**, a construction-scene preloader, sorcerer cursor FX, and simple
Indian pricing: **first booking ₹200, every visit after ₹300**.

---

## 1. Prerequisites

| Tool | Version | Notes |
|---|---|---|
| [Bun](https://bun.sh) | ≥ 1.1 | Recommended runtime + package manager |
| Node.js | ≥ 20 | Works too (`npm` / `npx`) |
| SQLite | bundled | No server needed — file DB at `db/custom.db` |

## 2. Install & Run

```bash
# 1. install dependencies
bun install

# 2. create the database schema (Service, Booking, User, SlotState, Enquiry)
bun run db:push

# 3. seed demo users + demo booking + INR service prices
bun run db:seed

# 4. start the real-time booking hub (Socket.IO, port 3003)
cd mini-services/booking-sync && bun install && bun run dev &

# 5. start the app (port 3000)
bun run dev
```

Open **http://localhost:3000**. The construction preloader plays the
“neighbourhood under construction” build video (timelapse-cut to ~5 s, in
`public/preloader/`) while the counter climbs 0–100 and the picture brightens
from dusk to daylight (plays once per day; “Replay Intro” is in the footer).

## 3. Demo Accounts

| Role | Email | Password | What you get |
|---|---|---|---|
| Customer | `priya@homecarey.in` | `Customer@123` | Zero bookings → first booking costs **₹200** |
| Customer | `rahul@homecarey.in` | `Customer@123` | Has demo booking HC-DEMO1 → next booking costs **₹300** |
| Staff | `staff@homecarey.in` | `Staff@123` | Today's jobs, status stepper, customer contacts |
| Admin | `admin@homecarey.in` | `Admin@123` | Revenue/stats, all bookings, users, project download |

Sign in with the **user disc** in the navbar (top-right). Customers can also
self-register ("Create a customer account").

### Sign in with Google / Facebook

The sign-in card has **Continue with Google** and **Continue with Facebook**
buttons. Both go **straight to the provider's real sign-in page**
(`accounts.google.com` / `facebook.com`) — no demo accounts, no pickers:

1. Create OAuth credentials:
   - **Google** — Google Cloud Console → APIs & Services → Credentials →
     Create credentials → OAuth client ID (Web application).
   - **Facebook** — developers.facebook.com → My Apps → Create App →
     add the **Facebook Login** product.
2. Register the redirect URI (the start route prints the exact one for your
   origin when keys are missing):
   - `{APP_ORIGIN}/api/auth/oauth/google/callback`
   - `{APP_ORIGIN}/api/auth/oauth/facebook/callback`
3. Put the keys in `.env`, restart, done:
   `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` and/or
   `FACEBOOK_CLIENT_ID` + `FACEBOOK_CLIENT_SECRET` (plus `APP_ORIGIN` when
   running behind a proxy).

Until the keys are added, clicking a button opens a short **setup page**
listing the same steps with your exact redirect URI — so the flow is never
a dead end. New OAuth accounts are created as CUSTOMERs; existing accounts
keep their role.

### Booking requires an account

Clicking any **Book / Reserve** control while signed out pops
**“Please log in to book”** with Sign in / Create account / Google /
Facebook shortcuts. The booking API itself also returns **401** for guests —
the gate is enforced client- AND server-side.

## 4. Pricing Rules (INR)

- **First booking for a customer → ₹200. Every booking after that → ₹300.**
- Applies to **all services** uniformly.
- The price is computed **server-side, inside the booking transaction**
  (`src/app/api/bookings/route.ts`) by counting the customer's prior bookings
  (by session user id OR email). The client only ever displays the constants
  from `src/lib/pricing.ts`. Booking requires a signed-in session (401 otherwise).

## 5. Real-Time Booking — How It Works

The **database is the single source of truth**. Socket.IO only refreshes UIs.

1. **Server-side validation** — zod schemas check service/date/window/contact.
2. **Atomic reservation** — inside one Prisma transaction, a
   `SlotState.updateMany({ where: { bookedCount: { lt: capacity } } })`
   guard increments the booked counter. Two devices racing for the same slot:
   exactly one transaction wins.
3. **Database-level constraint** — `SlotState @@unique([serviceId, date, timeSlot])`
   + capacity 1 make double-booking impossible.
4. **Broadcast after commit** — only after the transaction resolves does the
   API fire-and-forget `POST http://127.0.0.1:3003/broadcast` → the hub emits
   `slot:reserved` to every connected client → all grids flip the slot to
   RESERVED **without any refresh**.
5. **Race failure message** — the losing request gets HTTP 409 with
   *"Sorry — this arrival window was just reserved on another device.
   Please choose another window."*

Cancelling a booking (staff/admin) transactionally decrements the SlotState so
the window becomes bookable again everywhere.

## 6. Architecture

```
src/
├─ app/
│  ├─ page.tsx                 # the ONLY route — server reads hc_booted cookie,
│  │                           # renders <HomeCareyApp> (SPA shell)
│  ├─ layout.tsx               # fonts: Outfit · Inter · JetBrains Mono · Caveat
│  ├─ globals.css              # claymorphism + neumorphism design system
│  └─ api/
│     ├─ auth/{login,register,logout,me}   # scrypt + HMAC cookie sessions
│     ├─ auth/oauth/[provider]/(+callback) # Google/Facebook OAuth 2.0 (start + setup page)
│     ├─ bookings/             # POST create (₹200/₹300 + atomic slot guard,
│     │                        #   session required — 401 for guests)
│     ├─ bookings/mine/        # customer's bookings
│     ├─ bookings/staff/       # GET all + PATCH status (slot freeing)
│     ├─ admin/stats/          # revenue, counts, user directory
│     ├─ availability/         # live slot grid from DB
│     ├─ services/ · contact/  # catalogue + concierge form
├─ components/
│  ├─ app/                     # SPA shell, app context, cursor FX, dashboards' chrome
│  ├─ auth/                    # role-tabbed sign-in portal + OAuth buttons
│  ├─ customer/                # NOTEBOOK dashboard (page-turn animations)
│  ├─ staff/ · admin/          # consoles
│  └─ homecarey/               # landing: navbar, hero, services, booking, footer…
├─ lib/
│  ├─ session.ts               # scrypt hashing + signed cookies (server-only)
│  ├─ oauth.ts                 # Google/Facebook OAuth helpers (server-only)
│  ├─ client-api.ts            # typed fetchers (frontend contract)
│  ├─ auth-types.ts            # shared shapes
│  ├─ pricing.ts               # ₹200 / ₹300 constants
│  └─ socket.ts                # io("/?XTransformPort=3003") singleton
mini-services/booking-sync/    # Socket.IO hub on port 3003 (+ /broadcast, /health)
prisma/schema.prisma           # Service · Booking · User · SlotState · Enquiry
```

**SPA behaviour**: the landing page, auth portal and dashboards are *views*
swapped client-side — navigating never reloads the site, and each view has its
own refresh button (only that view's data refetches). The preloader plays once
per day via the `hc_booted` cookie.

## 7. Gateway Note (sandbox/preview)

One port is exposed externally; a Caddy gateway forwards by the
`XTransformPort` query parameter. The browser **always** connects to the
Socket.IO hub with `io("/?XTransformPort=3003")` (path `/`). Never hardcode
ports in client URLs.

## 8. Rebuild the Downloadable Zip

```bash
bash scripts/make-project-zip.sh
# → public/downloads/homecarey-project.zip
```

The footer ("Download Project") and the Admin console link to this file.

## 9. Troubleshooting

| Symptom | Fix |
|---|---|
| `db.user is not a valid relation` | Schema changed while dev server ran — `touch next.config.ts` to force a recycle, or restart `bun run dev` |
| Slot grid stuck on "Reconnecting…" | booking-sync not running — `cd mini-services/booking-sync && bun run dev` (port 3003); direct localhost:3000 access bypasses the gateway (use the preview) |
| Login always fails | Run `bun run db:seed` (demo accounts) — passwords are scrypt-hashed in `User.passwordHash` |
| Real-time not syncing | Check `curl localhost:3003/health` → `{"ok":true}` |

---

© 2025 HomeCarey Spatial Systems Inc. · 24/7 +1 (800) 427-391
