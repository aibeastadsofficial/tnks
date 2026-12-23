# HomeCarey — The Prompts That Built This Project

Chronological record of the design/product prompts (condensed) that shaped the
platform, kept per request in the downloadable archive.

---

## 1. Landing page (master prompt)

> Create a landing page for **HomeCarey** — luxury home care / "Spatial Estate
> Care". Use genuine business data only: phone **+1 (800) 427-391**, 9 master
> technicians on dispatch (Greater LA & OC), 24/7 concierge, reference codes
> like **HC-XXXXXX**. No fabricated reviews or prices, no `alert()`,
> accessibility + reduced-motion support, TypeScript strict.

## 2. Branded UI pass

> UI like the pasted reference: animated logo (pulse ring + orbit), footer
> section names in capsule pills, page preloader counting **0–100%** where the
> logo **brightness increases** with progress.

## 3. Design language change

> I don't like the blueprint look — change to **fully claymorphism combined
> with neumorphism**: puffy clay cards, soft pastels, neumorphic raised /
> pressed controls, squishy interactions.

## 4. Real-time booking system

> Any device that books a time slot must make it **instantly unavailable on
> every other device, no refresh**. The **database is the single source of
> truth**; Socket.IO only refreshes the interface. Five anti-double-booking
> rules: (1) server-side validation, (2) reserve inside a transaction,
> (3) database-level constraint against overlaps, (4) broadcast only after
> commit, (5) on race failure return
> *"Sorry, this slot was just booked. Please choose another time."*

## 5. Navbar from pasted reference

> Redesign the navbar to match the pasted Wix-style reference: flat warm cream
> bar, HC monogram mark with leaf-green accent, "Your Trusted Home Companion."
> tagline, Title Case links with underline on active, cart badge + user disc.

## 6. Indian pricing + construction preloader + accounts + notebook + zip

> Generate **Indian prices for all services — first booking ₹200, after that
> ₹300**. Replace the logo preloader with a **house under construction** —
> rocks, cement, bricks building up to **100%**. Add **role-based login**:
> Customer, Staff and Admin dashboards. The **customer dashboard** should be a
> **notebook whose pages turn as you scroll**. Add **mouse/cursor animations
> and hover animations**. When refreshing, the whole site should not reload —
> only the specific page/view should refresh. Provide the **whole project as a
> downloadable zip** with the prompts and installation instructions.

---

## Implementation mapping

| Prompt | Where it lives |
|---|---|
| Clay + neu design system | `src/app/globals.css` |
| Construction preloader (0–100%, brightness ramp, once/day) | `src/components/homecarey/preloader.tsx` |
| ₹200 / ₹300 pricing (server-computed) | `src/lib/pricing.ts`, `src/app/api/bookings/route.ts` |
| Role-based auth (scrypt + HMAC cookies) | `src/lib/session.ts`, `src/app/api/auth/**` |
| Customer notebook (page-turn scroll) | `src/components/customer/**` |
| Staff / Admin consoles | `src/components/staff/**`, `src/components/admin/**` |
| Real-time slots (5 rules) | `src/app/api/bookings/route.ts`, `mini-services/booking-sync/` |
| Cursor FX + hover/magnetic animations | `src/components/app/cursor-fx.tsx`, `.hover-lift` / `.neu-press` utilities |
| SPA views + per-view refresh | `src/components/app/homecarey-app.tsx`, `app-context.tsx` |
| Project zip + install guide | `scripts/make-project-zip.sh`, `README-INSTALL.md`, this file |
