# Gamified Learning Platform — Setup Instructions

## Prerequisites

- **Node.js** 18+ and **npm** (or yarn/pnpm)

## Step-by-step setup

### 1. Install dependencies

From the project root (`Play2Learn`):

```bash
npm install
```

### 2. Run the app (frontend + backend)

**Terminal 1 — API server:**

```bash
npm run server
```

Or with auto-restart: `npm run server:dev`. API runs at `http://localhost:3001`.

**Terminal 2 — Frontend:**

```bash
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`). The frontend proxies `/api` to the backend.

### 3. Build for production

```bash
npm run build
```

Output will be in the `dist/` folder.

### 4. Preview production build (optional)

```bash
npm run preview
```

---

## Folder structure

```
Play2Learn/
├── public/                 # Static assets
│   └── favicon.svg
├── src/
│   ├── components/         # Reusable UI (Navbar, Layout, etc.)
│   ├── pages/              # Route-level page components
│   ├── data/               # Mock JSON/JS data (subjects, topics, quiz)
│   ├── utils/              # Helpers (localStorage, validation)
│   ├── App.jsx             # Routes and app shell
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── vite.config.js
└── SETUP.md                # This file
```

## Tech stack

- **React 18** (functional components)
- **Vite** (build tool)
- **React Router v6** (navigation)
- **Plain CSS** (light theme, no Tailwind in initial setup)

- **Backend:** Express in `server/` — auth (register/login) with JWT; run with `npm run server`.
- Other data (subjects, quizzes) still from mock files and localStorage.
