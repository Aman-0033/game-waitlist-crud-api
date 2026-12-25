# Game Waitlist CRUD API with Route Parameters

A full-stack Game Waitlist management application featuring a layered Node.js/Express REST API with strict route parameter validation, server- and client-side XSS sanitization, and an accessible monochromatic React + Vite dashboard.

## Technologies Used

- **Backend**: Node.js (ESM), Express 5, `helmet`, `cors`, `dotenv`, `sanitize-html`
- **Frontend**: React 19, Vite 8, CSS custom properties (centralized design tokens), `xss`
- **Testing**: Vitest (`unit`, `api`, `frontend` projects), Supertest, React Testing Library, `user-event`, `axe-core`
- **Linting**: ESLint 10 (flat config)

## Features & Functionality

- Full CRUD REST API (`/api/waitlist` and `/api/waitlist/:id`) with strict UUID route parameter validation
- Case-insensitive search and platform filtering (both query parameters on the API and instant filtering in the UI)
- Server-side (`sanitize-html`) and client-side (`xss`) input sanitization against XSS injection
- Inline form validation with accessible error states (`aria-invalid` / `aria-describedby`) and duplicate-submission protection
- Slide-over create/edit drawer, detail modal fetching live `GET /api/waitlist/:id`, and delete confirmation `alertdialog`
- Loading skeletons, empty queue and empty search states, friendly API/network/malformed-response error banners, and React `ErrorBoundary`
- Responsive desktop table and mobile card layout (`<= 767px`) with touch-friendly controls and `prefers-reduced-motion`
- Monochromatic corporate design system using centralized CSS custom properties and a semantic danger token
- Simulated analytics logging (`[Analytics] User interacted with Game Waitlist CRUD API with Route Parameters`) with zero PII

## Project Structure

```text
.
├── .env.example                 # Example environment variables (no real secrets)
├── .gitignore                   # Ignores node_modules, dist, .env, logs
├── eslint.config.js             # ESLint flat config (zero-warning policy)
├── index.html                   # HTML entry point
├── package.json                 # Scripts and dependencies
├── PROMPTS.md                   # Exact development prompt history
├── README.md                    # Documentation
├── vite.config.js               # Vite config with /api dev proxy
├── vitest.config.js             # Multi-project Vitest config (api, unit, frontend)
├── public/
│   └── favicon.svg              # Monochrome SVG favicon
├── server/
│   ├── app.js                   # Express app factory (createApp)
│   ├── server.js                # HTTP server entrypoint & graceful shutdown
│   ├── config/env.js            # Environment variable loader
│   ├── constants/waitlist.js    # Platform allow-list, limits, demo seeds
│   ├── controllers/waitlistController.js
│   ├── middleware/
│   │   ├── errorHandler.js      # Safe JSON error mapping (no stack traces)
│   │   └── notFoundHandler.js   # Consistent 404 JSON envelope
│   ├── repositories/waitlistRepository.js
│   ├── routes/waitlistRoutes.js
│   ├── services/waitlistService.js
│   ├── utils/
│   │   ├── errors.js            # AppError class
│   │   ├── response.js          # sendSuccess / sendError helpers
│   │   └── sanitize.js          # Server-side sanitize-html helpers
│   └── validators/waitlistValidator.js
├── src/
│   ├── main.jsx                 # React root mount
│   ├── App.jsx                  # Dashboard orchestration & ErrorBoundary
│   ├── components/              # Header, StatsBar, Toolbar, Table, Cards, Drawer, Modals, States
│   ├── constants/waitlist.js    # Shared frontend constants
│   ├── hooks/                   # useWaitlist, useDialogFocus, useMediaQuery
│   ├── services/waitlistApi.js  # Fetch API client with envelope validation
│   ├── styles/
│   │   ├── tokens.css           # Centralized CSS design tokens
│   │   └── global.css           # Layout, components, responsive rules, motion
│   └── utils/                   # analytics, format, sanitize (xss), validation
└── tests/
    ├── api/waitlist.api.test.js # Supertest API integration tests (24 cases)
    ├── frontend/App.test.jsx    # RTL + user-event + axe-core tests (13 cases)
    ├── setup/frontend.setup.js  # jest-dom matchers & cleanup
    └── unit/sanitize.test.js    # Server & client sanitizer tests (16 cases)
```

## Data Model

Every waitlist entry follows a consistent schema across the backend, frontend, and test suite:

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | `string` (UUID v4) | Server-generated; validated on `:id` route parameters |
| `name` | `string` | Required, trimmed, sanitized plain text, 2–100 chars |
| `email` | `string` | Required, trimmed, sanitized, lowercased, valid email, unique (case-insensitive) |
| `platform` | `string \| null` | Optional; `PC`, `PlayStation`, `Xbox`, `Nintendo Switch`, `Mobile`, or `null` |
| `createdAt` | `string` (ISO 8601) | Server-generated UTC timestamp |

## Getting Started

### Prerequisites

- Node.js 20+ (tested on `v24.21.0`)
- npm 10+ (tested on `11.19.0`)

### Installation

```bash
npm install
```

### Environment Configuration

Copy `.env.example` to `.env` if you want to override defaults (never commit `.env`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4000` | Express API port |
| `NODE_ENV` | `development` | Runtime environment |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin(s), comma-separated |
| `SEED_DEMO_DATA` | `true` | Load 5 fictional `example.com` sample entries at server startup |
| `VITE_API_BASE_URL` | `/api` | Frontend API base URL (proxied to `http://localhost:4000` in dev) |

### Running Locally

Start the backend API and the frontend dev server in two separate terminals:

```bash
# Terminal 1 — Express REST API (http://localhost:4000)
npm start
# or with auto-reload during development:
npm run dev:server

# Terminal 2 — React + Vite dashboard (http://localhost:5173)
npm run dev
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

### Testing & Linting

```bash
npm test              # Run all unit, API, and frontend tests
npm run test:watch    # Run Vitest in watch mode
npm run test:unit     # Sanitization unit tests
npm run test:api      # Express + Supertest API integration tests
npm run test:frontend # React Testing Library + axe-core tests
npm run lint          # Run ESLint with zero-warning policy (--max-warnings=0)
```

## REST API Endpoints

| Method | Endpoint | Description | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/api/waitlist` | List entries (supports optional `?search=` and `?platform=`) | `200`, `500` |
| `GET` | `/api/waitlist/:id` | Fetch a single entry by UUID route parameter | `200`, `400`, `404`, `500` |
| `POST` | `/api/waitlist` | Create a new waitlist entry | `201`, `400`, `409`, `413`, `500` |
| `PUT` | `/api/waitlist/:id` | Update an existing entry (preserves `id` and `createdAt`) | `200`, `400`, `404`, `409`, `413`, `500` |
| `DELETE` | `/api/waitlist/:id` | Delete an existing entry | `200`, `400`, `404`, `500` |

### Example Request (`POST /api/waitlist` / `PUT /api/waitlist/:id`)

```json
{
  "name": "Elena Vance",
  "email": "elena.vance@example.com",
  "platform": "PC"
}
```

### Example Success Response

```json
{
  "success": true,
  "data": {
    "id": "6e9e9e82-0ac6-40e0-82bc-acfe4a52fc3d",
    "name": "Elena Vance",
    "email": "elena.vance@example.com",
    "platform": "PC",
    "createdAt": "2026-12-18T09:15:00.000Z"
  },
  "message": "Waitlist entry created successfully"
}
```

### Example Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the submitted information.",
    "details": [
      {
        "field": "email",
        "message": "Please enter a valid email address."
      }
    ]
  }
}
```

## Security & Accessibility Highlights

- Server-side (`sanitize-html`) and client-side (`xss`) sanitization strip HTML tags and executable payloads before storing or rendering text.
- Strict server-side UUID validation, input type/format checks, platform allow-listing, duplicate-email conflict checks, and mass-assignment protection.
- `helmet`, `cors`, disabled `x-powered-by`, `16kb` JSON body limit, and error middleware that never leaks stack traces or internal errors.
- No PII is logged by the API or the simulated analytics event (`[Analytics] User interacted with Game Waitlist CRUD API with Route Parameters`).
- Semantic HTML, skip link, keyboard focus traps and `Escape` handling, inline `aria-invalid`/`aria-describedby` validation errors, `prefers-reduced-motion`, responsive desktop table and mobile cards, and centralized high-contrast CSS tokens.

## Limitations

- **In-memory persistence**: Records stored in `InMemoryWaitlistRepository` (`server/repositories/waitlistRepository.js`) are **not persistent** across server restarts.
- **Demo seed data**: When `SEED_DEMO_DATA=true` (default), 5 fictional `example.com` entries are loaded on startup. Set `SEED_DEMO_DATA=false` to start with an empty waitlist.
- **No authentication**: Administrative endpoints are intentionally open for this engineering assignment.
- **Optional crawler files**: `robots.txt`, `llms.txt`, and `/.well-known/ard.json` are not included for this local management console.

## Prompt History

All prompts executed during development are recorded verbatim in [PROMPTS.md](./PROMPTS.md).
