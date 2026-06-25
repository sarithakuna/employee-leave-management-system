# Employee Leave Management System

A React-based mini project demonstrating authentication, form handling, conditional rendering, and React Hooks — all using `localStorage` (no backend required).

## Features
- Employee Registration
- Login Authentication
- Auto-login on page refresh (via `useEffect` checking a saved session)
- Dashboard with employee details
- Apply for Leave (Casual / Sick / Earned, with date range and reason)
- View all leave requests with status (Pending / Approved / Rejected)
- Cancel a pending leave request
- Logout (clears session, returns to login page)

## Tech Used
- React (functional components + Hooks: `useState`, `useEffect`)
- `localStorage` for persisting employee data, session, and leave records
- Plain CSS (no external UI library)

## Setup

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## How it works

1. **Register** — fills out the form, saved to `localStorage` under the key `employee`.
2. **Login** — checks the entered email/password against the stored `employee` record. On success, saves a `session` key to `localStorage` and shows the dashboard.
3. **Auto-login** — on every page load, `useEffect` checks if a `session` already exists; if so, it skips login and goes straight to the dashboard. This is what makes the login "stick" across page refreshes.
4. **Apply for Leave** — adds a new leave object (with a unique `id`, defaulting to `status: "Pending"`) to a `localStorage` key scoped to that employee (`leaves_<employeeId>`), so each employee only sees their own requests.
5. **Logout** — removes the `session` key only (not the `employee` record), so the user can log back in again later.

## Note on localStorage as "storage"

This project stores everything in the browser's `localStorage`, which is fine for a learning/demo project but has real limits worth mentioning in a viva:
- Data is per-browser, per-device — it won't sync across devices or be visible to other users.
- It's not secure storage for real passwords (stored in plain text here) — a production app would hash passwords and use a real backend + database.
- Clearing browser data wipes everything.

## Possible Extensions
- Replace localStorage with a real backend (Node/Express + MongoDB) and JWT auth
- Add an admin view to approve/reject leave requests
- Add leave balance tracking (e.g. 12 casual leaves per year, decremented on approval)
- Form validation (e.g. "to date" must be after "from date")
