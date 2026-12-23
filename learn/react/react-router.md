# React Router

A free React lesson from CoderGallery: https://codergallery.com/learn/react/react-router

**React Router** maps URLs to components — building blocks of a single-page app (SPA).

**Core pieces:**
- `<BrowserRouter>` wraps your app
- `<Routes>` / `<Route path element>` define mappings
- `<Link to>` navigates without a full reload
- `useNavigate()` for programmatic navigation
- `useParams()` reads URL parameters

## Example

```jsx
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

function Home()  { return <h1>Home</h1>; }
function User()  { const { id } = useParams(); return <h1>User #{id}</h1>; }

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> · <Link to="/users/42">User 42</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<User />} />
      </Routes>
    </BrowserRouter>
  );
}
```

Output:

```
Two pages with client-side navigation (no full reload)
```
