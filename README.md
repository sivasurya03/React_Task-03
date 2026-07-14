# Flower Admin Dashboard

A full-featured Next.js 15 / React 19 / TypeScript admin dashboard, built to match the provided Figma screenshots (dashboards, profile, mail, chat, calendar, projects, kanban tasks, e‑commerce, file manager, contacts, notes, finance, settings).

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 — it redirects to `/dashboard`.

> This project was generated in an environment without internet/npm access, so dependencies have **not** been installed or compiled here. Run `npm install` locally and fix any version-drift issues that come up (see "Known risk areas" below) before shipping to production.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS + hand-rolled Shadcn-style UI kit (Radix primitives under `src/components/ui`)
- Zustand for client state (sidebar, tasks, mail, chat, calendar, contacts, finance, notifications, cart, notes)
- TanStack Query (provider wired app-wide; see `src/hooks/queries/use-products-query.ts` for the pattern) + TanStack Table (`src/components/shared/data-table.tsx`)
- Recharts for all charts
- Framer Motion for page/sidebar/dropdown/modal transitions
- FullCalendar (`@fullcalendar/react` + dayGrid/timeGrid/interaction/list plugins) for `/calendar`
- Dnd Kit for the Kanban board drag-and-drop (`/tasks`)
- React Hook Form + Zod for validated forms (Add Card, Add Contact)
- react-dropzone for File Manager uploads
- Sonner for toasts, next-themes for dark mode

## Folder structure

```
src/
  app/                 # routes (App Router)
  components/
    ui/                # Shadcn-style primitives (button, card, dialog, ...)
    layout/             # Sidebar, Header, AppShell
    charts/             # Recharts wrappers
    shared/             # PageHeader, KpiCard, DataTable, EmptyState, ...
  features/             # feature-scoped components, grouped by domain
    dashboard/ profile/ mail/ chat/ calendar/ projects/ tasks/
    ecommerce/ file-manager/ contacts/ finance/
  store/                # Zustand stores
  data/                 # typed mock data (users, projects, tasks, mail, ...)
  types/                # shared TypeScript interfaces
  hooks/                # useMediaQuery, useDisclosure, useDebouncedValue, queries/
  lib/                  # utils.ts (cn, formatters), constants.ts (chart data), nav.ts
  providers/            # ThemeProvider, QueryProvider
```

## Routes

| Route | Page |
|---|---|
| `/dashboard` | Dashboard 1 — Overview |
| `/dashboard/analytics` | Dashboard 2 — Income/Sales/Statistics/Analytics |
| `/dashboard/growth` | Dashboard 4 — Profit/Sales, Top Browser/Platform/Country |
| `/dashboard/tasks-overview` | Dashboard 5 — Tasks overview + posting heatmap |
| `/dashboard/v2` | Dashboard 5 V2 |
| `/dashboard/finance` | Dashboard 6 — Finance (cards, transactions, payments) |
| `/profile` | Profile (feed, friends, photos) |
| `/mail/inbox` `/sent` `/drafts` `/starred` `/deleted` `/important` | Mail client |
| `/chat` | Chat |
| `/calendar` | Calendar (FullCalendar) |
| `/projects`, `/projects/[id]` | Projects grid + detail |
| `/tasks` | Kanban board |
| `/ecommerce/products` `/orders` `/customers` | E‑commerce |
| `/file-manager` | File Manager |
| `/contacts` | Contacts |
| `/notes` | Notes |
| `/settings` | Settings |

## Known risk areas (please verify locally)

Because this codebase could not be compiled in the generation environment (no network access), review these areas first when you run `npm install && npm run build`:

1. **Peer dependency versions** — React 19 / Next 15 are new; some of the pinned versions (Radix packages, `@dnd-kit/*`, `@fullcalendar/*`) may need a minor bump if npm reports peer conflicts. Run `npm install --legacy-peer-deps` if you hit peer errors, then tighten versions afterward.
2. **FullCalendar CSS** — v6 auto-injects styles; if the calendar looks unstyled, confirm `@fullcalendar/*` versions match and that `globals.css` FullCalendar overrides at the bottom of the file are loading.
3. **`Checkbox` indeterminate state** in `DataTable`'s row-select column — treated as truthy; adjust if you need tri-state select-all behavior.
4. **Images** use plain `<img>` tags (not `next/image`) intentionally, to avoid remote-pattern config edge cases — swap to `next/image` if you want built-in optimization (domains are already whitelisted in `next.config.ts`).
5. Run `npm run lint` and `tsc --noEmit` after install — strict mode is on, so fix any type nits that surface from dependency type defs not available at generation time.

## Mock data / "backend"

Everything is driven by typed mock data in `src/data/*` plus Zustand stores that mutate in-memory state (add/edit/delete tasks, contacts, cards, mail, events, notes, products persist for the session but reset on reload). Swap the data layer for real API calls via TanStack Query (`QueryProvider` is already mounted in `app/layout.tsx`) when you're ready to connect a backend.
