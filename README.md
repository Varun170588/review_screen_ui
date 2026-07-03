# COI Review Screen — React + Vite

A professional, modular **React 18 + Vite** frontend converted from the original COI Review
wireframe. The UI is preserved **pixel-for-pixel**; the architecture is built so that connecting
the real **MSSQL-backed REST APIs** later requires editing **only the service layer** — no UI
changes.

> **Stack:** React 18, Vite, JavaScript (no TypeScript), React Router DOM, Axios, React Hooks,
> Context API. No Redux, Next.js, MUI, Tailwind, or Bootstrap.

---

## Prerequisites

- **Node.js 18+** and npm — https://nodejs.org (LTS).
  Verify: `node --version` and `npm --version`.

> If you see "node is not recognized", Node isn't installed yet — install the LTS build and
> reopen your terminal.

## How to run

```bash
cd D:\OdsPro-ReviewScreen\React
npm install        # install dependencies (first time only)
npm run dev        # start the dev server -> http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build into /dist
npm run preview    # preview the production build locally
```

---

## Project structure

```
React
├── public/                     # static assets served as-is (incl. 70113242.pdf used by the viewer)
├── index.html                  # Vite entry HTML (loads Inter font + /src/main.jsx)
├── .env                        # environment variables (VITE_*)  ← change API base URL here
├── vite.config.js              # Vite + React plugin, dev server on :3000
└── src
    ├── main.jsx                # bootstrap: mounts <BrowserRouter><App/></BrowserRouter>
    ├── App.jsx                 # wraps routes in <DocumentsProvider>
    ├── index.css               # global reset/base (preserved from wireframe)
    │
    ├── assets/                 # images / icons / fonts
    ├── components/
    │   ├── common/             # Loader, ErrorMessage, NoData, Toast (reusable states)
    │   ├── layout/             # AppLayout (shell), TopBar, Sidebar, layoutStyles.js
    │   ├── form/ table/ ui/    # reserved for future reusable form/table/ui pieces
    │   └── review/             # the 3 screens copied VERBATIM from the wireframe:
    │                           #   ReviewQueue, ComplianceReview, HistoryScreen
    ├── pages/
    │   ├── Dashboard/          # DashboardPage  -> renders ReviewQueue      (route "/")
    │   ├── ReviewScreen/       # ReviewScreenPage -> renders ComplianceReview ("/review/:id")
    │   ├── History/            # HistoryPage    -> renders HistoryScreen    ("/history/:id")
    │   └── NotFound/           # NotFoundPage   -> 404                      ("*")
    │
    ├── routes/AppRoutes.jsx    # central route table (all routes render inside AppLayout)
    ├── services/
    │   ├── api.js              # single Axios instance (baseURL, auth header, interceptors, 401/500, timeout)
    │   ├── endpoints.js        # all API paths in one object  ← change paths here
    │   └── reviewService.js    # getReviewList/save/update/delete/claim/... ← change API logic here
    ├── context/DocumentsContext.jsx  # shared review-queue state + workflow actions
    ├── hooks/useDocuments.js   # consume DocumentsContext safely
    ├── constants/sampleDocuments.js  # mock dataset (stands in for the API until it's connected)
    ├── config/env.js           # the ONLY place that reads import.meta.env
    ├── utils/                  # reserved for shared helpers
    └── styles/                 # reserved for shared styles
```

---

## Design decisions (why it's built this way)

- **Pixel-perfect first.** The three screens (`ReviewQueue`, `ComplianceReview`, `HistoryScreen`)
  are copied **verbatim** from the wireframe into `components/review/`. They are already
  prop-driven and self-contained, so they were reused unchanged. The wireframe used inline style
  objects; those are preserved exactly (moved to `layoutStyles.js` for the shell) to avoid any
  visual drift.
- **Routing instead of screen state.** The wireframe swapped screens with a `currentScreen`
  state variable. That's replaced with **React Router** (`routes/AppRoutes.jsx`) and a shared
  layout (`components/layout/AppLayout.jsx`).
- **Context for shared state.** The document list and its workflow actions (claim/unclaim/
  approve/reject/assign) live in `DocumentsContext` so every route sees the same data without
  prop-drilling. State transitions match the wireframe exactly.
- **Service layer isolates the API.** Components/context never call Axios directly — they call
  `reviewService`. That service currently returns the mock dataset (`USE_MOCK = true`) but each
  function already contains the real Axios call.

---

## Connecting the real MSSQL API (the important part)

Everything is wired so **future developers change only two files**:

1. **`src/services/endpoints.js`** — set the correct API paths.
2. **`src/services/reviewService.js`** — set `const USE_MOCK = false;` at the top. Each function
   then uses the real Axios call already written inside it.

And set the base URL in **`.env`**:

```
VITE_API_BASE_URL=https://your-server/api
```

No component, page, context, or route needs to change. Restart `npm run dev` after editing `.env`.

### Where things live for common changes
| I want to… | Edit only… |
|------------|-----------|
| Change the API base URL | `.env` (`VITE_API_BASE_URL`) |
| Change an endpoint path | `src/services/endpoints.js` |
| Change request/response logic | `src/services/reviewService.js` |
| Add auth token handling | `src/services/api.js` (request interceptor already attaches `Bearer` from `localStorage.authToken`) |

---

## How to add a new page

1. Create `src/pages/MyPage/MyPage.jsx` (export a named component).
2. Add a route in `src/routes/AppRoutes.jsx`:
   ```jsx
   <Route path="/my-page" element={<MyPage />} />
   ```
3. (Optional) add a sidebar entry in `src/components/layout/Sidebar.jsx`.

## How to add a new service

1. Add the path to `src/services/endpoints.js`.
2. Create `src/services/myService.js` and import the shared `api` instance:
   ```js
   import api from './api.js';
   import { API_ENDPOINTS } from './endpoints.js';
   export const getThings = async () => (await api.get(API_ENDPOINTS.things)).data;
   ```
3. Call it from a page/context/hook — never from a component with raw Axios.

---

## Best practices for future developers

- **Never hardcode URLs** — always go through `.env` + `config/env.js`.
- **Never import `axios` directly** — import the shared instance from `services/api.js`.
- **Keep components small** (~250 lines). Split large screens into subcomponents under
  `components/`.
- **Functional components + hooks only.** Use `useState`/`useEffect`; reach for `useContext`
  only for genuinely shared state.
- **Use the common components** (`Loader`, `ErrorMessage`, `NoData`, `Toast`) for consistent
  loading/error/empty states.
- **DRY / SOLID / KISS** — reuse, don't duplicate; one responsibility per file.

---

## Notes

- The original wireframe at `D:\OdsPro-ReviewScreen\COI_Review_Screen-main` is **not modified** —
  this is a brand-new project.
- The sample dataset in `constants/sampleDocuments.js` exists only so the UI is fully interactive
  before the API is connected. Delete it once the live API returns data.
