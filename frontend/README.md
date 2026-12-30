# Leafnote — Notes App Frontend

A responsive React + Vite notes application using a forest-green theme. The frontend connects to the Leafnote API in the sibling `backend/` folder by default.

## Requirements

- Node.js 18+
- npm

## Run locally

```bash
npm install
copy .env.example .env
npm run dev
```

Open the local URL printed by Vite.

Create an account through the Sign Up screen after starting the backend and MongoDB.

## Frontend features

- Login and signup forms with validation
- Protected routes and logout
- Dashboard with search, sorting, grid/list view
- Create, edit and delete notes
- Rich text editor (basic browser formatting commands)
- Profile editing and settings screen
- Responsive sidebar and mobile layouts

Configure `VITE_API_BASE_URL` in `.env` (default `http://localhost:5000/api`). See the root `README.md` for complete backend setup. If you explicitly want the original browser demo data, set `VITE_USE_MOCKS=true`; this is off by default.
