# Plan: Hello World Counter

A single-page Vite + React app that displays a "Hello World" heading and a counter that auto-increments every second.

## User Flows

1. User opens the app in a browser.
2. They see a "Hello World" heading and a counter starting at 0.
3. The counter increments by 1 every second automatically, with no user interaction required.

## Data Model

No database or external services. State is in-memory React state only.

## Key Technical Decisions

- **State**: `useState` + `useEffect` with `setInterval` for the auto-incrementing counter.
- **Cleanup**: `useEffect` returns a cleanup function that clears the interval on unmount.
- **No routing, no auth, no persistence** — single component is sufficient.

## Implementation Tasks

### Phase 1: Scaffold

- Confirm Vite + React scaffold exists (or initialize with `npm create vite@latest` using the `react` template).
- Verify `package.json` has `dev`, `build`, and `preview` scripts.

### Phase 2: UI Component

- Edit `src/App.tsx` (or `src/App.jsx`):
  - Add an `<h1>Hello World</h1>` heading.
  - Add a `count` state variable initialized to `0`.
  - Add a `useEffect` that starts a `setInterval` incrementing `count` every 1000 ms and clears it on cleanup.
  - Render `<p>Count: {count}</p>` (or equivalent display).
- Remove boilerplate (default Vite logo, CSS counters, etc.).

### Phase 3: Styling (minimal)

- Keep default Vite CSS or apply minimal centering so the heading and counter are readable.
- No custom design system required.

### Phase 4: Build & Verify

- Run `npm install` to ensure dependencies are present.
- Run `npm run build` — must exit 0 with no errors.
- Run `npm run dev` and visually confirm the counter ticks in the browser.

### Phase 5: Tests (optional / lightweight)

- If a test runner is present, add one smoke test: render `App`, fast-forward timers with `vi.useFakeTimers`, assert count increments.
- Skip if no test infrastructure exists in the scaffold.

### Phase 6: README

- Update `README.md` with: what the app does, how to run it (`npm install && npm run dev`), and how to build it (`npm run build`).

### Phase 7: Deploy

- No special deploy config needed beyond the standard Vite `dist/` output.
- Confirm `vite.config.ts` has no conflicting `base` path unless deploying to a sub-path.
