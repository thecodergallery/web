# A Typed API Layer

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/a-typed-api-layer

The capstone is a **Type-Safe Notes App**. Start with the contract between client and server.

Put your **Zod schemas** in a shared module that both sides import: a `Note`, a `NewNote` input and the API's response shapes. Infer every TypeScript type from those schemas.

On the **server**, parse every incoming body before using it and return a typed error when it fails. On the **client**, parse every response before it reaches your components.

Now one change to a schema updates the server, the client and every type in between — and the compiler shows you everything that needs to follow.

## Example

```ts
// shared/notes.ts — imported by client AND server
import { z } from "zod";

export const NoteSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(120),
  body: z.string(),
  updatedAt: z.string().datetime(),
});
export const NewNoteSchema = NoteSchema.pick({ title: true, body: true });

export type Note = z.infer<typeof NoteSchema>;
export type NewNote = z.infer<typeof NewNoteSchema>;

// client/api.ts
export async function createNote(input: NewNote): Promise<Note> {
  const res = await fetch("/api/notes", { method: "POST", body: JSON.stringify(NewNoteSchema.parse(input)) });
  return NoteSchema.parse(await res.json());
}
```

Output:

```
One schema change → compile errors everywhere the contract is used, before anything ships.
```
