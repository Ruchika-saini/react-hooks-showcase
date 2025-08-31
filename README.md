# React Hooks Showcase

A downloadable React (Vite) project demonstrating multiple patterns of **useState** and **useEffect** across several components and custom hooks.

## What’s inside
- `Counter` – basic `useState`, updater form, batched updates
- `IntervalCounter` – `useEffect` with intervals + cleanup (via `useInterval` custom hook)
- `DebouncedSearch` – debounce with `useEffect`, cleanup per change
- `FetchDemo` – data fetch pattern with `AbortController` and loading state (mocked)
- `LocalStorageTodo` – persist state to `localStorage` with a custom `useLocalStorage`
- `WindowSize` – event listener setup/cleanup
- `EffectCleanup` – demonstrate cleanup on unmount
- `ParentChild` – dependent effect when props change

## Run locally
```bash
npm i
npm run dev
# open the URL Vite shows (usually http://localhost:5173)
```

## Push to GitHub
```bash
git init -b main
git add -A
git commit -m "React hooks showcase: initial commit"
git remote add origin https://github.com/<YOUR_USER>/<YOUR_REPO>.git
git push -u origin main
```

If the remote already has a README, do:
```bash
git fetch origin
git pull --rebase origin main
git push -u origin main
```

## Notes
- Requires Node 18+ recommended.
- Uses Vite for fast dev/preview.
- No external API calls (all local/mocked) so it runs offline.
