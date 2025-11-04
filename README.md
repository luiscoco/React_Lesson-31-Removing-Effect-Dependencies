# React Effect Dependencies Playground (React 19 + Vite)

A small, ready-to-run playground showcasing best practices from
**"Removing Effect Dependencies"**:

- Dependency list should match what the effect reads
- Prove a value is not a dependency (stabilize it)
- Change the code to change the deps (split effects, move to events)
- Updater functions to avoid reading state
- Refs to read the latest value without subscribing to changes

## Quick start

```bash
npm install
npm run dev
# open the URL printed by Vite (usually http://localhost:5173)
```

## What to explore

- **Fetch by Dependency** – Fetches a user when `userId` changes, with proper cleanup.
- **Title Updater** – Title reflects `user.name` and `count`, both listed as deps.
- **Stable Config** – Constant API base defined outside the component.
- **Updater Function** – Interval increments using the updater form.
- **Latest Value via Ref** – Play audio while reading the latest volume from a ref.
- **Split Effects** – Unrelated effects separated to minimize deps.
