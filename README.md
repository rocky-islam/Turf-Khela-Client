# TurfKhela (client)

Book a football, cricket or badminton turf by the hour. This is the Next.js frontend. The API is in the server repo.

- **Live site:** https://turf-khela.vercel.app
- **Live server:** https://turf-khela-server.vercel.app
- **Server repo:** https://github.com/rocky-islam/Turf-Khela-Server
- **Admin login:** `admin@turfkhela.test` / `turf-fdb2c629`
- **Owner and player logins:** `owner@turfkhela.test` and `player@turfkhela.test`, same password (demo data only)

## The problem

Turfs are usually booked by phone. Players cannot see which hours are free, and the same hour sometimes gets sold to two teams. TurfKhela shows the free hours, takes the payment online, and never gives one slot to two people.

## Roles

| Role | Can do |
|---|---|
| Player | Search turfs, book and pay for an hour, change the time, cancel, see booking history |
| Owner | Add, edit and delete own turfs, approve or decline paid bookings, mark games as completed |
| Admin | See all users, change roles, block users, see all bookings and payments |

## Features

- Email and password login, plus Google login
- A separate menu, data and stats overview for each role
- Search, filter, sort and pagination done by the server, with the filters kept in the URL
- Live slot board for every turf and date
- Stripe Checkout in test mode, checked on the server before a booking counts as paid
- Refund when a paid booking is declined or cancelled
- Private pages that send you back to the page you wanted after login
- Loading, empty and error states, and a layout for mobile, tablet and desktop

**Booking status:** Pending → Paid → Approved → Completed, or Cancelled.

## Tech stack

Next.js (App Router), React, Tailwind CSS, TanStack Query. Server: Node.js, Express, MongoDB with Mongoose, JWT, Stripe.

## Where the token is stored, and why

The JWT is in an **httpOnly cookie**, not in localStorage. JavaScript cannot read an httpOnly cookie, so a script injected into the page cannot steal the token. The cookie is also `SameSite=Lax`, so other websites cannot send POST requests with it, and `Secure` on the live site.

## A design decision: the /api proxy

The client and the server are on different domains. A cookie set by the server's domain would be a third-party cookie, and some browsers block those. So the browser only calls `/api/...` on the client's own domain, and Next.js passes the call to Express (see `rewrites` in `next.config.mjs`). The cookie then belongs to our own site. The cost is one extra network hop for each request.

## Run it locally

1. Start the server first (see its README).
2. `npm install`
3. Copy `.env.example` to `.env.local` and fill it in.
4. `npm run dev`, then open http://localhost:3000

To test a payment, use Stripe's test card `4242 4242 4242 4242` with any future date and any CVC.
