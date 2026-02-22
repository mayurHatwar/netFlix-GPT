# Netflix-GPT

> A lightweight Vite + React frontend scaffold for a Netflix-style UI with Firebase auth and Redux state management. This repo contains the UI, Firebase setup helpers, and deployment configuration for hosting the built app.

## Features

- Browse a Netflix-like UI with React components.
- Firebase authentication integration (see `src/utils/firebase.js`).
- Redux toolkit for user state (`src/utils/userSlice.js`, `src/utils/appStore.js`).
- Built with Vite, Tailwind-friendly setup, and React Router.

## Tech Stack

- React 19
- Vite
- Firebase (Auth)
- Redux Toolkit
- TailwindCSS (configured in dependencies)

## Quick Start

Prerequisites: Node.js 18+ and npm (or yarn/pnpm).

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Firebase / Deployment

- The Firebase hosting config is in `firebase.json` and uses `dist` as the public output directory.
- To deploy to Firebase Hosting:

```bash
# 1) Build the project
npm run build
# 2) Deploy (requires Firebase CLI)
firebase deploy --only hosting
```

- `src/utils/firebase.js` currently contains a sample Firebase configuration. Replace the config there with your own Firebase project settings or refactor to use environment variables (recommended) such as `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, etc.

## Project Structure (high level)

- `src/` — application source
  - `component/` — React components: `Header.jsx`, `Body.jsx`, `Browse.jsx`, `Login.jsx`
  - `utils/` — `firebase.js`, `appStore.js`, `userSlice.js`, `validate.js`, and constants

## Notes & Recommendations

- Keep secrets out of version control. Move any Firebase keys into environment variables when sharing the repo.
- If you plan to add OpenAI/GPT features, store API keys securely (server or functions) and do not commit them to the repo.

## Contributing

Feel free to open issues or pull requests. For small fixes, fork the repo, create a branch, and submit a PR.

## License

This project has no license specified. Add a `LICENSE` file if you want to grant usage rights.
