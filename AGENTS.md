# Architecture

- Resolve the application backend-client import to `runtimeClient.ts` in Vite and Vitest; it uses connection-managed environment values without an old-project fallback, leaving generated files untouched.
- Use the shared runtime client for anonymous form access as well as authenticated access so both use the same connected backend.