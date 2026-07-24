# Telegram Mini App — Starter

This branch provides a minimal Preact + Vite + TypeScript starter scaffold for a Telegram Mini App. It includes:

- Telegram WebApp wiring (basic init) in src/main.tsx
- Persistent bottom navigation
- Home screen with stacked cards
- Floating action button with quick actions
- Lightweight styling and design tokens

Quick start

1. Clone the repo and checkout the branch:

   git checkout -b feature/telegram-miniapp-starter

2. Install dependencies:

   npm install

3. Run dev server:

   npm run dev

Notes

- The Telegram WebApp SDK is optional for local development. When running inside Telegram, window.Telegram.WebApp will be available and the app will call WebApp.ready().
- This scaffold keeps the initial bundle minimal and lazy-loads heavy modules later. Extend components incrementally.
