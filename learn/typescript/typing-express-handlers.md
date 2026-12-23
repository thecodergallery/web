# Typing Express Handlers

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/typing-express-handlers

Express handlers are loosely typed by default. Use generic `Request<Params, ResBody, ReqBody, Query>` or define wrappers.

## Example

```ts
import { Request, Response } from "express";

interface Params { id: string }
interface Body { name: string }

app.post("/users/:id", (req: Request<Params, unknown, Body>, res: Response) => {
  const { id } = req.params;          // string
  const { name } = req.body;          // string
  res.json({ id, name });
});
```

Output:

```
req.params, req.body, req.query are all type-safe
```
