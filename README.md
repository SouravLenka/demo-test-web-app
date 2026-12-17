# Northstar Demo Workspace

A deliberately small, local-only React application built as a test target for **BugScout Phase 4 — Source-Aware Project Understanding**.

## What this app exercises

- React Router routes: `/`, `/dashboard`, `/users`, `/users/:userId`, `/login`, and `/settings`.
- Reusable React components such as `AppShell`, `HomePage`, `DashboardPage`, `UsersPage`, `UserDetailPage`, `LoginPage`, and `SettingsPage`.
- HTML form extraction: login form, labels, required email/password fields and POST method.
- API path extraction: `/api/health`, `/api/users`, `/api/users/:id`, and `/api/login`.
- Browser-to-source route correlation with static and dynamic paths.
- A local Vite middleware API; no external backend or database is needed.

## Intentional QA defects

The demo includes a few safe, visible issues for BugScout to report:

1. An icon-only button without an accessible name.
2. An image element in the UI with no alternative text (if/when included in the visual demo).
3. A fixed-width activity strip that causes horizontal overflow at common viewport widths.
4. A help link that leads to a not-found route.

These are test fixtures, not production patterns.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open the URL printed by Vite. The configured local URL is:

`http://127.0.0.1:5173`

The app uses synthetic demo data only. The login form accepts any non-empty password and never creates a real account. Do not enter real credentials.

## Build check

```powershell
npm run build
```

## BugScout analysis target

From your BugScout checkout, run the source-only analysis against this repository's local clone:

```powershell
bugscout "C:\path\to\demo-test-web-app" --json
```

For browser exploration, start BugScout from its CLI using the local URL and review the exact startup command before typing `YES`.

## Safety

- No real authentication, email, payments, destructive operations, or external API calls.
- The local Vite middleware serves static synthetic data.
- Form submission only calls the local mock endpoint.
- This repository is a QA fixture and should not be deployed with real user data.
