# Brief & Architecture Decisions

A free React lesson from CoderGallery: https://codergallery.com/learn/react/brief-architecture-decisions

Read the capstone brief above carefully. Then, before writing code, write **3–5 Architecture Decision Records** in your repo under `docs/adr/`. Each ADR is one page:

1. **Context** — what problem are we solving?
2. **Decision** — what did we pick?
3. **Alternatives** — what else did we consider?
4. **Consequences** — what are we trading off?

Expected ADRs for this capstone:

- Server state: React Query vs SWR vs custom hooks
- Auth: email/password vs OAuth-only vs both
- Storage: backend (Supabase / Firebase) vs local-first (IndexedDB)
- Styling: Tailwind vs CSS modules vs styled-components
- Testing: which flows get e2e, which stay unit

**Why ADRs?** Senior engineers don't just code — they decide. ADRs are the proof of that thinking.

## Example

```jsx
// docs/adr/0001-server-state.md
# 1. Server state library

## Context
The app reads and writes notes from a remote DB. We need caching, optimistic updates, and devtools.

## Decision
React Query.

## Alternatives
SWR — simpler API but weaker mutation story.
Manual fetch + useReducer — too much boilerplate.

## Consequences
+ Best-in-class DX, devtools, mutation support
- Adds ~13kb gzip to bundle
- Team must learn its mental model
```

Output:

```
3–5 ADRs committed to docs/adr/ before any feature code.
```
