# A Typed React Client & Strict tsconfig

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/a-typed-react-client-strict-tsconfig

Build the **React client** on top of your typed API layer. Components receive `Note` and `NewNote` — the same types the server validates — so props, forms and data fetching stay in sync with the contract.

Turn on a **strict tsconfig** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) and fix every error rather than silencing it. No `any`, no non-null assertions to hide real problems.

**Submission checklist:**

- [ ] Shared Zod schemas and inferred types used by client and server
- [ ] A typed API layer that validates every request and response
- [ ] Notes CRUD in a React client with typed props, state and data fetching
- [ ] Strict tsconfig (`strict`, `noUncheckedIndexedAccess`) with zero errors
- [ ] A README explaining where each type is defined and why
- [ ] Public repo and a live URL

## Example

```ts
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true
  }
}

// client/NoteCard.tsx
import type { Note } from "../shared/notes";

export function NoteCard({ note, onOpen }: { note: Note; onOpen: (id: Note["id"]) => void }) {
  return <button onClick={() => onOpen(note.id)}>{note.title}</button>;
}
```

Output:

```
tsc --noEmit → 0 errors. Live URL + public repo ready to submit.
```
