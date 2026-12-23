# Mocking APIs with MSW

A free React lesson from CoderGallery: https://codergallery.com/learn/react/mocking-apis-with-msw

**Mock Service Worker (MSW)** intercepts requests at the network layer — your app code stays untouched. Works in tests *and* development.

## Example

```jsx
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

export const server = setupServer(
  http.get("/api/users", () => HttpResponse.json([{ id: 1, name: "Ada" }]))
);

beforeAll(() => server.listen());
afterAll(() => server.close());
```

Output:

```
Tests get deterministic responses without hitting the network
```
