var e=`react`,t=`React`,n=`Modern UI development`,r=`Build fast, component-based user interfaces with hooks, state, and routing.`,i=`jsx`,a=`#61DAFB`,o=[{id:`r1`,title:`React Foundations`,summary:`Orient learners to the component model and the mental shift from manual DOM scripting.`,lessons:[{id:`r1l1`,slug:`what-is-react`,title:`What is React?`,content:`**React** is a JavaScript library for building user interfaces — created by Facebook (now Meta) in 2013 and used today by Netflix, Airbnb, Uber, and millions of apps.

**Why React exists:**
- Traditional DOM updates are slow and messy
- React lets you describe *what* the UI should look like — it figures out *how* to update it
- Reusable **components** replace copy-pasted HTML

**Core ideas:**
- 🧩 **Components** — small, reusable UI pieces
- 📦 **Props** — data passed into a component
- 🧠 **State** — data the component owns
- ⚡ **Virtual DOM** — fast, in-memory tree React diffs to update only what changed

**Why interviewers care:** React is the #1 frontend framework on job postings.`,code:`// Your first React component
function Welcome() {
  return <h1>Hello, React!</h1>;
}

// Use it like an HTML tag
// <Welcome />`,output:`Renders: <h1>Hello, React!</h1>`,play:{lang:`react`,code:`// Your first React component
function Welcome() {
  return <h1>Hello, React!</h1>;
}

// Use it like an HTML tag
// <Welcome />

export default Welcome;
`},quiz:[{question:`Who created React?`,options:[`Google`,`Meta (Facebook)`,`Microsoft`,`Twitter`],answer:1,explanation:`React was open-sourced by Facebook (now Meta) in 2013.`},{question:`What does React use to efficiently update the UI?`,options:[`jQuery`,`Virtual DOM`,`Web Workers`,`iframes`],answer:1,explanation:`React diffs a Virtual DOM in memory and applies only the minimal real-DOM changes.`},{question:`What is a component?`,options:[`A CSS file`,`A reusable UI piece`,`A database table`,`A browser tab`],answer:1,explanation:`Components are reusable, self-contained pieces of UI.`}]},{id:`r1l2`,slug:`jsx-html-in-javascript`,title:`JSX — HTML in JavaScript`,content:"**JSX** lets you write HTML-like syntax inside JavaScript. It's not a string and it's not HTML — it's syntactic sugar for `React.createElement()`.\n\n**Rules:**\n- Must return a single root element (use `<>...</>` fragment if needed)\n- Use `className` instead of `class`\n- Use `{ }` to embed JS expressions\n- All tags must close: `<img />`, `<br />`\n\n**Mental model:** JSX → `React.createElement` → Virtual DOM node → real DOM.",code:`function Greeting({ name }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : "Hello";
  return (
    <div className="greeting">
      <h1>{greeting}, {name}!</h1>
      <p>You have {3 + 2} new messages.</p>
    </div>
  );
}`,output:`<div class="greeting"><h1>Good morning, Alex!</h1><p>You have 5 new messages.</p></div>`,play:null,quiz:[{question:`Which attribute replaces 'class' in JSX?`,options:[`class`,`className`,`cssClass`,`styleName`],answer:1,explanation:`'class' is reserved in JS, so JSX uses className.`},{question:`How do you embed a JS expression in JSX?`,options:["${expr}",`{{expr}}`,`{expr}`,`<%expr%>`],answer:2,explanation:`Single curly braces { } embed any JS expression.`},{question:`JSX compiles to:`,options:[`HTML strings`,`React.createElement calls`,`innerHTML`,`DOM nodes directly`],answer:1,explanation:`Build tools transform JSX into React.createElement(...) calls.`}]},{id:`r1l3`,slug:`components-props`,title:`Components & Props`,content:`**Components** are functions that return JSX. **Props** are the inputs (read-only).

**Rules:**
- Component names must start with a **capital letter**
- Props flow **down** (parent → child) — never mutate them
- Destructure props for clean code

Think of components as JS functions and props as their arguments.`,code:`function Button({ label, onClick, variant = "primary" }) {
  return (
    <button className={\`btn btn-\${variant}\`} onClick={onClick}>
      {label}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button label="Save" onClick={() => alert("Saved!")} />
      <Button label="Cancel" variant="ghost" />
    </div>
  );
}`,output:`Two buttons: a primary "Save" and a ghost "Cancel"`,play:{lang:`react`,code:`function Button({ label, onClick, variant = "primary" }) {
  return (
    <button className={\`btn btn-\${variant}\`} onClick={onClick}>
      {label}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button label="Save" onClick={() => alert("Saved!")} />
      <Button label="Cancel" variant="ghost" />
    </div>
  );
}

export default App;
`},quiz:[{question:`Props are:`,options:[`Mutable`,`Read-only inputs`,`Global variables`,`CSS rules`],answer:1,explanation:`Props are immutable inputs from the parent.`},{question:`Component names must start with:`,options:[`lowercase`,`a number`,`uppercase`,`underscore`],answer:2,explanation:`Capitalized names tell React it's a component, not an HTML tag.`},{question:`How do props flow?`,options:[`Child to parent`,`Sideways`,`Parent to child`,`Both directions`],answer:2,explanation:`Data flows down via props; events flow up via callbacks.`}]},{id:`r1l4`,slug:`state-with-usestate`,title:`State with useState`,content:`**State** is data a component owns and can change over time. The \`useState\` hook returns a value and a setter.

\`\`\`
const [count, setCount] = useState(0);
\`\`\`

**Key rules:**
- Calling the setter triggers a **re-render**
- State updates are **asynchronous** — use the functional form when the next state depends on the previous
- Never mutate state directly — always pass a new value

State is what makes React **interactive**.`,code:`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`,output:`A counter that increments on click and resets to 0`,play:{lang:`react`,code:`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;
`},quiz:[{question:`What does useState return?`,options:[`A single value`,`A [value, setter] pair`,`A promise`,`An object`],answer:1,explanation:`useState returns a tuple: [currentValue, updaterFunction].`},{question:`Why use the functional form setCount(c => c + 1)?`,options:[`It's faster`,`Updates are batched/async — guarantees latest value`,`It's required`,`It avoids re-renders`],answer:1,explanation:`When the new state depends on the old, the functional form prevents stale-state bugs.`},{question:`What happens when you call a state setter?`,options:[`Nothing`,`The component re-renders`,`The page reloads`,`The state mutates in place`],answer:1,explanation:`Setting state schedules a re-render with the new value.`}]}]},{id:`r2`,title:`Effects, Events & Lists`,summary:`The day-to-day React loop: events, conditional rendering, lists, effects, and data fetching.`,lessons:[{id:`r2l1`,slug:`handling-events`,title:`Handling Events`,content:"React events look like HTML events but are **camelCased** and take a function (not a string).\n\n**Examples:** `onClick`, `onChange`, `onSubmit`, `onMouseEnter`.\n\n**Form inputs** in React are usually **controlled** — the value is driven by state.",code:`import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(\`Hello, \${name}!\`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <button type="submit">Greet</button>
    </form>
  );
}`,output:`A form. Typing updates state; submitting alerts "Hello, <name>!"`,play:{lang:`react`,code:`import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert(\`Hello, \${name}!\`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
      />
      <button type="submit">Greet</button>
    </form>
  );
}

export default NameForm;
`},quiz:[{question:`How are React event names written?`,options:[`lowercase`,`camelCase`,`kebab-case`,`PascalCase`],answer:1,explanation:`React uses camelCase: onClick, onChange, onSubmit.`},{question:`A controlled input:`,options:[`Uses uncontrolled refs`,`Has its value driven by state`,`Cannot be edited`,`Is read-only`],answer:1,explanation:`Controlled inputs derive their value from state and update via onChange.`},{question:`How do you stop a form's default refresh?`,options:[`return false`,`e.preventDefault()`,`e.stop()`,`form.cancel()`],answer:1,explanation:`Call e.preventDefault() inside the submit handler.`}]},{id:`r2l2`,slug:`conditional-rendering-lists`,title:`Conditional Rendering & Lists`,content:"Use plain JS to choose what to render: ternaries, `&&`, early returns.\n\n**Lists:** use `.map()` to turn arrays into elements. Each child needs a stable, unique `key` prop so React can efficiently diff updates.\n\n**Avoid** using array index as key when items can reorder.",code:`function TodoList({ todos }) {
  if (todos.length === 0) return <p>No todos yet 🎉</p>;

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.done ? "✅" : "⬜"} {todo.text}
        </li>
      ))}
    </ul>
  );
}`,output:`A list of todos with checkboxes, or a "No todos yet" message when empty`,play:null,quiz:[{question:`Why do list items need a 'key'?`,options:[`For CSS styling`,`So React can identify items across renders`,`To sort them`,`It's optional`],answer:1,explanation:`Keys help React match items between renders for efficient updates.`},{question:`Best key choice:`,options:[`Array index`,`Math.random()`,`Stable unique id`,`Item text`],answer:2,explanation:`Stable, unique IDs prevent bugs when items reorder or change.`},{question:`How do you render conditionally?`,options:[`if/else inside JSX`,`Ternary or && in JSX`,`<switch> tag`,`v-if directive`],answer:1,explanation:`JSX expects expressions — use ternary or &&.`}]},{id:`r2l3`,slug:`useeffect-side-effects`,title:`useEffect — Side Effects`,content:`**useEffect** runs code *after* render — for fetching data, subscribing to events, timers, etc.

\`\`\`
useEffect(() => { /* effect */ return () => { /* cleanup */ }; }, [deps]);
\`\`\`

**Dependency array:**
- \`[]\` → run once on mount
- \`[x, y]\` → run when x or y changes
- omitted → run after **every** render (rarely correct)

Return a function to clean up (unsubscribe, clear timer).`,code:`import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // cleanup
  }, []);

  return <p>{time.toLocaleTimeString()}</p>;
}`,output:`A live-updating clock showing the current time, ticking every second`,play:{lang:`react`,code:`import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // cleanup
  }, []);

  return <p>{time.toLocaleTimeString()}</p>;
}

export default Clock;
`},quiz:[{question:`When does an effect with [] deps run?`,options:[`Every render`,`Once after mount`,`Never`,`Only on unmount`],answer:1,explanation:`An empty dependency array runs the effect once after the first render.`},{question:`What is the cleanup function for?`,options:[`Logging`,`Undoing the effect (unsubscribe, clear timers)`,`Re-rendering`,`Validating props`],answer:1,explanation:`Cleanup runs before the next effect or on unmount.`},{question:`Where should you put a fetch call?`,options:[`Top level of component`,`Inside useEffect`,`In the render JSX`,`In a CSS file`],answer:1,explanation:`Side effects (like fetch) belong in useEffect.`}]},{id:`r2l4`,slug:`fetching-data`,title:`Fetching Data`,content:`Real apps load data from an API. Combine \`useState\` + \`useEffect\` + \`fetch\`.

**Always handle:**
- ⏳ loading state
- ❌ error state
- 🚫 stale responses (use cleanup or AbortController)

For production apps, libraries like **TanStack Query** or **SWR** handle caching, retries, and deduplication for you.`,code:`import { useState, useEffect } from "react";

function User({ id }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch(\`/api/users/\${id}\`)
      .then(r => r.json())
      .then(data => { if (!cancelled) setUser(data); })
      .catch(err => { if (!cancelled) setError(err.message); });
    return () => { cancelled = true; };
  }, [id]);

  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>Loading…</p>;
  return <h2>{user.name}</h2>;
}`,output:`Shows "Loading…", then the user's name, or an error message`,play:null,quiz:[{question:`Why use a cancelled flag?`,options:[`For animations`,`To ignore stale responses after unmount/id change`,`To speed up fetch`,`It's a React rule`],answer:1,explanation:`Prevents setting state on an unmounted component or with stale data.`},{question:`What does TanStack Query give you?`,options:[`A CSS framework`,`Caching, retries, deduplication for data fetching`,`Routing`,`Forms`],answer:1,explanation:`It's a data-fetching/caching library for React.`},{question:`Where should you put fetch logic?`,options:[`Render body`,`useEffect`,`Constructor`,`CSS file`],answer:1,explanation:`Side effects go in useEffect.`}]}]},{id:`r3`,title:`Hooks & State Management`,summary:`The hook system deepens — rules, primitives, custom hooks, and shared state via context.`,lessons:[{id:`r3l1`,slug:`rules-of-hooks`,title:`Rules of Hooks`,content:`Hooks unlock React features in functional components. Two rules:

1. **Only call hooks at the top level** — never inside loops, conditions, or nested functions
2. **Only call hooks from React functions** — components or custom hooks

React identifies hooks by **call order**. Breaking the rules causes confusing bugs.

ESLint plugin \`eslint-plugin-react-hooks\` enforces both.`,code:`// ❌ Wrong — conditional hook
function Bad({ user }) {
  if (user) {
    const [name, setName] = useState(user.name); // breaks order!
  }
  return null;
}

// ✅ Right — hook at top level
function Good({ user }) {
  const [name, setName] = useState(user?.name ?? "");
  return <p>{name}</p>;
}`,output:`Good renders the user's name; Bad would crash on re-render`,play:null,quiz:[{question:`Where can hooks be called?`,options:[`Anywhere`,`Top level of components/custom hooks`,`Inside loops`,`Inside if statements`],answer:1,explanation:`Hooks must be called in the same order every render.`},{question:`How does React track which state belongs to which call?`,options:[`By name`,`By call order`,`By type`,`By file`],answer:1,explanation:`React relies on the consistent order of hook calls each render.`},{question:`Which lint plugin enforces hook rules?`,options:[`eslint-plugin-react-hooks`,`prettier`,`stylelint`,`tslint`],answer:0,explanation:`react-hooks plugin catches violations automatically.`}]},{id:`r3l2`,slug:`useref-usememo`,title:`useRef & useMemo`,content:`**useRef** — a mutable container that survives renders without triggering re-renders. Used for DOM access and storing values like timer IDs.

**useMemo** — memoizes an expensive computation; re-runs only when deps change.

**useCallback** — same idea for functions.

Use memoization sparingly — premature optimization adds complexity.`,code:`import { useRef, useMemo, useState } from "react";

function Search({ items }) {
  const inputRef = useRef(null);
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () => items.filter(i => i.toLowerCase().includes(q.toLowerCase())),
    [items, q]
  );

  return (
    <div>
      <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
      <ul>{filtered.map(i => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}`,output:`A search input filtering a list; the Focus button focuses the input via ref`,play:null,quiz:[{question:`useRef changes do NOT:`,options:[`Persist across renders`,`Trigger re-renders`,`Allow DOM access`,`Hold mutable values`],answer:1,explanation:`Mutating ref.current does not cause a re-render.`},{question:`useMemo is for:`,options:[`DOM refs`,`Memoizing expensive calculations`,`Side effects`,`Routing`],answer:1,explanation:`It caches a computed value between renders.`},{question:`When should you memoize?`,options:[`Always`,`When you've measured a real perf problem`,`Never`,`On every render`],answer:1,explanation:`Premature memoization adds noise without benefit.`}]},{id:`r3l3`,slug:`custom-hooks`,title:`Custom Hooks`,content:`**Custom hooks** are JS functions that start with \`use\` and call other hooks. They let you extract and reuse stateful logic across components.

If two components share logic, extract it into a hook — much cleaner than duplicating effects.`,code:`import { useState, useEffect } from "react";

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initial;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Usage
function Settings() {
  const [theme, setTheme] = useLocalStorage("theme", "dark");
  return <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme}</button>;
}`,output:`A theme toggle that persists across page reloads`,play:null,quiz:[{question:`Custom hook names must start with:`,options:[`my`,`hook`,`use`,`with`],answer:2,explanation:`The 'use' prefix lets React/lint recognize them as hooks.`},{question:`What can a custom hook do?`,options:[`Only return JSX`,`Call other hooks and reuse logic`,`Replace components`,`Modify the DOM directly`],answer:1,explanation:`Custom hooks compose other hooks for reusable logic.`},{question:`Custom hooks help avoid:`,options:[`JSX`,`Logic duplication across components`,`Props`,`TypeScript`],answer:1,explanation:`They DRY up shared stateful behavior.`}]},{id:`r3l4`,slug:`context-api`,title:`Context API`,content:`**Context** lets you pass data through the tree without prop-drilling — great for theme, auth user, locale.

**Steps:**
1. \`createContext(default)\`
2. Wrap subtree in \`<MyContext.Provider value={...}>\`
3. Read with \`useContext(MyContext)\`

**Caution:** every consumer re-renders when the value changes. For complex global state, use **Zustand**, **Redux Toolkit**, or **Jotai**.`,code:`import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() { return <ThemedButton />; }

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Click</button>;
}`,output:`A button styled by the theme value, no props passed through Toolbar`,play:{lang:`react`,code:`import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("dark");
  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() { return <ThemedButton />; }

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Click</button>;
}

export default App;
`},quiz:[{question:`Context solves which problem?`,options:[`Slow renders`,`Prop drilling`,`CSS scoping`,`Routing`],answer:1,explanation:`It avoids passing props through many intermediate components.`},{question:`Which hook reads context?`,options:[`useState`,`useEffect`,`useContext`,`useRef`],answer:2,explanation:`useContext returns the current context value.`},{question:`Context is best for:`,options:[`High-frequency updates`,`Low-frequency global data (theme, auth)`,`Local form state`,`Animations`],answer:1,explanation:`Frequent updates cause many re-renders; use a state library instead.`}]}]},{id:`r4`,title:`Routing, Forms & Real Apps`,summary:`Apply the core to a real app: routing, forms, optimization, and production builds.`,lessons:[{id:`r4l1`,slug:`react-router`,title:`React Router`,content:"**React Router** maps URLs to components — building blocks of a single-page app (SPA).\n\n**Core pieces:**\n- `<BrowserRouter>` wraps your app\n- `<Routes>` / `<Route path element>` define mappings\n- `<Link to>` navigates without a full reload\n- `useNavigate()` for programmatic navigation\n- `useParams()` reads URL parameters",code:`import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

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
}`,output:`Two pages with client-side navigation (no full reload)`,play:null,quiz:[{question:`What does <Link> do that <a> doesn't?`,options:[`Styles links`,`Navigates without a full page reload`,`Opens new tabs`,`Sends form data`],answer:1,explanation:`<Link> uses the History API for client-side navigation.`},{question:`How do you read URL params?`,options:[`useState`,`useParams`,`useRef`,`useNavigate`],answer:1,explanation:`useParams returns an object of dynamic segments.`},{question:`useNavigate is for:`,options:[`Reading URL`,`Programmatic navigation`,`Forms`,`Effects`],answer:1,explanation:`It returns a navigate(path) function.`}]},{id:`r4l2`,slug:`forms-with-react-hook-form`,title:`Forms with React Hook Form`,content:`Manually managing many inputs gets verbose. **React Hook Form** + **Zod** is the modern standard:
- Minimal re-renders
- Built-in validation
- Type-safe schemas

For controlled UI inputs (e.g. shadcn), use the \`<Controller>\` component.`,code:`import { useForm } from "react-hook-form";

function SignupForm() {
  const { register, handleSubmit, formState: { errors } } =
    useForm({ defaultValues: { email: "", password: "" }});

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email", { required: "Required" })} />
      {errors.email && <span>{errors.email.message}</span>}
      <input type="password"
        {...register("password", { minLength: { value: 8, message: "Min 8 chars" }})} />
      <button type="submit">Sign up</button>
    </form>
  );
}`,output:`A signup form with inline validation messages`,play:null,quiz:[{question:`Why React Hook Form?`,options:[`Adds CSS`,`Performant forms with minimal re-renders`,`Provides routing`,`Replaces useState`],answer:1,explanation:`It uses uncontrolled refs to minimize re-renders.`},{question:`What pairs well with RHF for schemas?`,options:[`Zod / Yup`,`Lodash`,`Axios`,`Redux`],answer:0,explanation:`Zod and Yup provide typed validation schemas.`},{question:`register() does what?`,options:[`Imports modules`,`Wires an input into the form state`,`Submits the form`,`Validates async`],answer:1,explanation:`It registers an input with the form's internal state.`}]},{id:`r4l3`,slug:`performance-keys-memo-lazy`,title:`Performance: keys, memo, lazy`,content:"**Common wins:**\n- Stable, unique `key` props prevent unnecessary re-renders\n- `React.memo(Component)` skips renders when props are shallow-equal\n- `useCallback` / `useMemo` keep referential equality for memoized children\n- `React.lazy` + `<Suspense>` code-split routes\n\n**Measure first** with React DevTools Profiler before optimizing.",code:`import { lazy, Suspense, memo, useCallback, useState } from "react";

const Heavy = lazy(() => import("./Heavy"));

const Row = memo(function Row({ item, onClick }) {
  return <li onClick={onClick}>{item}</li>;
});

function List({ items }) {
  const [selected, setSelected] = useState(null);
  const handleClick = useCallback((id) => setSelected(id), []);
  return (
    <>
      <ul>{items.map(i => <Row key={i.id} item={i.label} onClick={() => handleClick(i.id)} />)}</ul>
      <Suspense fallback={<p>Loading…</p>}><Heavy /></Suspense>
    </>
  );
}`,output:`A list and a lazily-loaded heavy component, with memoized rows`,play:null,quiz:[{question:`What does React.memo do?`,options:[`Caches API calls`,`Skips re-renders when props are shallow-equal`,`Speeds up state`,`Replaces useEffect`],answer:1,explanation:`memo bails out of rendering if props haven't changed.`},{question:`React.lazy enables:`,options:[`Animations`,`Code splitting via dynamic import`,`Routing`,`State persistence`],answer:1,explanation:`Splits code into chunks loaded on demand.`},{question:`Best first step before optimizing:`,options:[`Add useMemo everywhere`,`Profile with DevTools`,`Switch frameworks`,`Remove all hooks`],answer:1,explanation:`Measure first; optimize the real bottleneck.`}]},{id:`r4l4`,slug:`building-shipping-a-react-app`,title:`Building & Shipping a React App`,content:`**Project structure (Vite-style):**

\`\`\`
src/
├── components/   reusable UI
├── pages/        route components
├── hooks/        custom hooks
├── lib/          utilities
└── App.tsx       routes
\`\`\`

**Workflow:**
1. \`npm create vite@latest\`
2. Build features as small components
3. \`npm run build\` → static files in \`dist/\`
4. Deploy to Vercel, Netlify, or Cloudflare Pages

**Interview talking points** for your portfolio project:
- Why React? (component model, ecosystem)
- How you handled state (local vs context vs library)
- How you fetched data (loading/error states, caching)
- Performance trade-offs you considered`,code:`// vite.config.ts (default)
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});

// package.json scripts
// "dev": "vite"
// "build": "vite build"
// "preview": "vite preview"`,output:`npm run build → optimized static bundle ready to deploy`,play:null,quiz:[{question:`Vite is:`,options:[`A CSS framework`,`A fast build tool / dev server`,`A database`,`A linter`],answer:1,explanation:`Vite provides a lightning-fast dev server and optimized production builds.`},{question:`Where do production files land?`,options:[`build/`,`dist/`,`out/`,`public/`],answer:1,explanation:`Vite outputs to dist/ by default.`},{question:`Good interview talking point about your React project:`,options:[`You used many libraries`,`How you managed state and trade-offs`,`How big the repo is`,`How many commits you made`],answer:1,explanation:`Interviewers care about your reasoning and trade-offs, not size.`}]}]},{id:`r5`,title:`Advanced Hooks`,summary:`Advanced hooks for predictable state, fine-grained memoization, and resilient UIs.`,lessons:[{id:`r5l1`,slug:`usereducer-predictable-state`,title:`useReducer — Predictable State`,content:`**useReducer** is useful when state has multiple sub-values or transitions are complex. It's the same idea as Redux, but local to a component.

Returns \`[state, dispatch]\`. You describe transitions in a pure reducer function.

**Use it when:** state shape is non-trivial, next state depends on previous state, or actions come from many places.`,code:`type State = { count: number };
type Action = { type: "inc" } | { type: "dec" } | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "inc": return { count: state.count + 1 };
    case "dec": return { count: state.count - 1 };
    case "reset": return { count: 0 };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
<button onClick={() => dispatch({ type: "inc" })}>+</button>`,output:`Predictable state transitions with a single dispatch function`,play:null,quiz:[{question:`useReducer is best when:`,options:[`State is a single boolean`,`State transitions are complex / multi-step`,`You need DOM refs`,`You fetch data`],answer:1,explanation:`Reducers shine for non-trivial state logic.`},{question:`Reducers must be:`,options:[`async`,`pure functions`,`class methods`,`memoized`],answer:1,explanation:`Pure: same input → same output, no side effects.`},{question:`useReducer returns:`,options:[`[state, setState]`,`[state, dispatch]`,`state only`,`dispatch only`],answer:1,explanation:`Dispatch sends actions to the reducer.`}]},{id:`r5l2`,slug:`usecallback-usememo-deep-dive`,title:`useCallback & useMemo (deep dive)`,content:`**useMemo** caches a *value*. **useCallback** caches a *function*. Both depend on a deps array.

**Don't memoize everything** — it has its own cost. Reach for it when:
- You pass callbacks/objects into memoized children (\`React.memo\`)
- You compute something genuinely expensive
- You're in a tight render loop`,code:`// Expensive calc — only re-run if items change
const total = useMemo(
  () => items.reduce((s, i) => s + i.price, 0),
  [items]
);

// Stable function reference for a memoized child
const handleSelect = useCallback((id: string) => {
  setSelected(id);
}, []);`,output:`Memoization stabilizes references to avoid wasted re-renders`,play:null,quiz:[{question:`useCallback caches:`,options:[`A value`,`A function reference`,`A DOM node`,`A network request`],answer:1,explanation:`Same identity across renders unless deps change.`},{question:`Premature memoization is:`,options:[`Always good`,`Often more cost than benefit`,`Required by hooks`,`Free`],answer:1,explanation:`Profile first; memoize where it actually helps.`},{question:`useMemo runs:`,options:[`Once`,`On every render`,`When deps change`,`Asynchronously`],answer:2,explanation:`Recomputes only when a dependency changes.`}]},{id:`r5l3`,slug:`uselayouteffect-useimperativehandle`,title:`useLayoutEffect & useImperativeHandle`,content:`**useLayoutEffect** fires synchronously after DOM mutations but **before** paint. Use it for measurements that affect layout (e.g. positioning a tooltip).

**useImperativeHandle** lets a child expose a custom API to a parent via \`ref\` — use sparingly, prefer props.`,code:`const Input = forwardRef((_props, ref) => {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({
    focus: () => inner.current?.focus(),
    clear: () => { if (inner.current) inner.current.value = ""; },
  }));
  return <input ref={inner} />;
});`,output:`Parent can call ref.current.focus() / .clear()`,play:null,quiz:[{question:`useLayoutEffect runs:`,options:[`After paint`,`Before paint, after DOM updates`,`Asynchronously`,`Only on mount`],answer:1,explanation:`Use it when you must measure/mutate before the user sees a flicker.`},{question:`useImperativeHandle should be:`,options:[`The default API`,`Used sparingly`,`Avoided always`,`Used for all refs`],answer:1,explanation:`Prefer declarative props; escape hatch only.`},{question:`Risk of useLayoutEffect:`,options:[`Network calls`,`Blocking paint = perceived jank if heavy`,`Memory leaks`,`Type errors`],answer:1,explanation:`It runs synchronously; keep work tiny.`}]},{id:`r5l4`,slug:`suspense-error-boundaries`,title:`Suspense & Error Boundaries`,content:`**Suspense** lets components "wait" for something (lazy code, data) and render a fallback while waiting.

**Error Boundaries** catch render errors in a subtree and show a fallback UI — they're the React equivalent of try/catch around rendering.`,code:`<ErrorBoundary fallback={<p>Something broke.</p>}>
  <Suspense fallback={<Spinner />}>
    <LazyDashboard />
  </Suspense>
</ErrorBoundary>

// Lazy-loaded chunk
const LazyDashboard = lazy(() => import("./Dashboard"));`,output:`Spinner shows while chunk loads; errors degrade gracefully`,play:null,quiz:[{question:`Suspense fallback shows when:`,options:[`The page is idle`,`A child is suspending (lazy/data)`,`There's an error`,`Always`],answer:1,explanation:`It renders the fallback until the child resolves.`},{question:`Error boundaries catch:`,options:[`Promise rejections`,`Render-time errors in their subtree`,`Network 500s`,`Type errors`],answer:1,explanation:`Class boundaries (or libraries) wrap rendering.`},{question:`Lazy loading helps:`,options:[`SEO only`,`Reduce initial JS bundle size`,`Fix bugs`,`Style components`],answer:1,explanation:`Code splitting defers non-critical chunks.`}]}]},{id:`r6`,title:`State Management at Scale`,summary:`Pick the right state tool for the job — Context, Zustand, Redux Toolkit, server state.`,lessons:[{id:`r6l1`,slug:`choosing-the-right-state-tool`,title:`Choosing the Right State Tool`,content:`Not every app needs Redux. Pick by **scope**:

- **Local UI state** → \`useState\`/\`useReducer\`
- **Shared across a few components** → lift state up or Context
- **Server data (cached, refetched)** → React Query / SWR
- **Complex global client state** → Zustand / Redux Toolkit / Jotai

Keep server state separate from UI state — that's the #1 architecture win.`,code:`// Bad: storing fetched data in Redux + manual refetch logic
// Good: server state in React Query, UI state in Zustand

const { data } = useQuery({ queryKey: ["users"], queryFn: fetchUsers });
const sidebarOpen = useUiStore((s) => s.sidebarOpen);`,output:`Cleaner code, fewer bugs, less boilerplate`,play:null,quiz:[{question:`Best tool for cached server data:`,options:[`Redux`,`React Query / SWR`,`useState`,`localStorage`],answer:1,explanation:`Built for caching, retries, invalidation.`},{question:`First reach for shared state:`,options:[`Redux`,`Lift state up or Context`,`GraphQL`,`Cookies`],answer:1,explanation:`Don't add a library before you need one.`},{question:`#1 architecture win:`,options:[`Use TypeScript`,`Separate server vs UI state`,`More tests`,`Smaller components`],answer:1,explanation:`Mixing them creates cache + sync bugs.`}]},{id:`r6l2`,slug:`zustand-tiny-global-store`,title:`Zustand — Tiny Global Store`,content:`**Zustand** is a minimal state library: a hook + a setter. No providers, no actions, no boilerplate.`,code:`import { create } from "zustand";

type Store = { count: number; inc: () => void };
export const useCounter = create<Store>((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
}));

// Component
const count = useCounter((s) => s.count);
const inc = useCounter((s) => s.inc);`,output:`Global state with selectors — re-renders only on selected slice changes`,play:null,quiz:[{question:`Zustand requires a Provider:`,options:[`Yes`,`No`,`Only in SSR`,`Only with TS`],answer:1,explanation:`It works as a plain hook.`},{question:`Selector functions:`,options:[`Are optional but reduce re-renders`,`Are required`,`Slow things down`,`Replace useState`],answer:0,explanation:`Subscribe only to the slice you read.`},{question:`Best fit for Zustand:`,options:[`Server cache`,`Global client UI state`,`Form validation`,`Routing`],answer:1,explanation:`Lightweight global UI state.`}]},{id:`r6l3`,slug:`redux-toolkit-modern-redux`,title:`Redux Toolkit — Modern Redux`,content:`**Redux Toolkit (RTK)** is the official, modern way to write Redux — slices, immer-powered reducers, and **RTK Query** for data fetching.

Use it when you have a large team needing strict patterns, time-travel debugging, or complex domain logic.`,code:`import { createSlice, configureStore } from "@reduxjs/toolkit";

const counter = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    inc: (s) => { s.value += 1; }, // immer makes this safe
  },
});

export const store = configureStore({ reducer: { counter: counter.reducer } });
export const { inc } = counter.actions;`,output:`Type-safe slices, devtools-ready store, minimal boilerplate`,play:null,quiz:[{question:`RTK reducers can mutate state because:`,options:[`JS allows it`,`Immer produces a new immutable state under the hood`,`It's a bug`,`Redux changed`],answer:1,explanation:`Immer makes 'mutating' code safe.`},{question:`When to choose Redux:`,options:[`Always`,`Large app with strict patterns / devtools needs`,`Tiny apps`,`Static sites`],answer:1,explanation:`Pick by team & domain complexity.`},{question:`RTK Query is for:`,options:[`Routing`,`Cached data fetching like React Query`,`Forms`,`Animation`],answer:1,explanation:`Data layer built into RTK.`}]},{id:`r6l4`,slug:`context-pitfalls`,title:`Context Pitfalls`,content:`Context is great for *low-frequency* values (theme, current user). It's a **bad** general-purpose store: every consumer re-renders when the value changes.

**Tips:**
- Split contexts by concern (AuthContext, ThemeContext)
- Memoize the value object
- For frequently-changing state, use Zustand/Redux instead`,code:`// 🚫 Single mega-context: every change re-renders everything
// ✅ Split + memoize
const value = useMemo(() => ({ user, login, logout }), [user]);
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;`,output:`Targeted re-renders, no unintended cascades`,play:null,quiz:[{question:`Context downside:`,options:[`No types`,`All consumers re-render on value change`,`Requires Redux`,`Only works in classes`],answer:1,explanation:`It's not a granular subscription system.`},{question:`Best use of Context:`,options:[`Form state`,`Theme, current user, locale`,`Data fetching cache`,`Animations`],answer:1,explanation:`Low-frequency, app-wide values.`},{question:`Why memoize the value object:`,options:[`TypeScript needs it`,`Avoid re-renders from new object identity each render`,`Improves SEO`,`Required by React`],answer:1,explanation:`New objects = new identity = consumer re-renders.`}]}]},{id:`r7`,title:`Data Fetching with React Query`,summary:`Server state, properly: caching, mutations, pagination, and devtools.`,lessons:[{id:`r7l1`,slug:`why-react-query`,title:`Why React Query?`,content:"Manually managing `loading`, `error`, `data`, retries, caching, and refetching is hard. **React Query (TanStack Query)** solves it as a *server-state* library.\n\n**Benefits:** automatic caching, background refetch, request dedupe, devtools, optimistic updates.",code:`import { useQuery } from "@tanstack/react-query";

const { data, isLoading, error } = useQuery({
  queryKey: ["users"],
  queryFn: () => fetch("/api/users").then(r => r.json()),
});`,output:`data populates after fetch; cached for instant next view`,play:null,quiz:[{question:`React Query is for:`,options:[`Routing`,`Server-state caching/sync`,`Forms`,`Styling`],answer:1,explanation:`Manages cached server state.`},{question:`queryKey purpose:`,options:[`Decoration`,`Cache identifier for the query`,`Auth token`,`Component name`],answer:1,explanation:`Same key = shared cache entry.`},{question:`Background refetch happens on:`,options:[`Window focus, by default`,`Never`,`Page reload only`,`Click`],answer:0,explanation:`RQ refetches stale data when the tab regains focus.`}]},{id:`r7l2`,slug:`mutations-cache-invalidation`,title:`Mutations & Cache Invalidation`,content:`**Mutations** create/update/delete data. After success, invalidate or update the related query so the UI reflects fresh data.`,code:`const qc = useQueryClient();
const createUser = useMutation({
  mutationFn: (u) => fetch("/api/users", { method: "POST", body: JSON.stringify(u) }),
  onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
});

createUser.mutate({ name: "Ada" });`,output:`User added → list query refetches → UI updates`,play:null,quiz:[{question:`After a mutation, you typically:`,options:[`Reload the page`,`Invalidate or update the related query`,`Mutate twice`,`Clear localStorage`],answer:1,explanation:`Invalidation triggers a fresh fetch.`},{question:`useMutation returns:`,options:[`data immediately`,`mutate function + status flags`,`A promise only`,`Nothing`],answer:1,explanation:`Call mutate() to trigger.`},{question:`Optimistic updates:`,options:[`Update cache before server confirms, then rollback on error`,`Only work on GET`,`Are deprecated`,`Are automatic`],answer:0,explanation:`Snappy UX with safe rollback.`}]},{id:`r7l3`,slug:`pagination-infinite-queries`,title:`Pagination & Infinite Queries`,content:"`useInfiniteQuery` powers infinite-scroll lists. You give it a function that returns the next page param.",code:`const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ["posts"],
  queryFn: ({ pageParam = 1 }) => fetch(\`/api/posts?page=\${pageParam}\`).then(r=>r.json()),
  getNextPageParam: (last) => last.nextPage ?? undefined,
  initialPageParam: 1,
});`,output:`data.pages is an array; call fetchNextPage() to append more`,play:null,quiz:[{question:`Infinite query stores pages as:`,options:[`A single object`,`An array in data.pages`,`Local storage`,`A Set`],answer:1,explanation:`You map over data.pages to render.`},{question:`Stop loading more when:`,options:[`getNextPageParam returns undefined`,`User clicks`,`After 10 pages`,`Never`],answer:0,explanation:`Returning undefined means 'no more pages'.`},{question:`Best UI pattern with infinite query:`,options:[`Manual buttons only`,`IntersectionObserver to auto-load on scroll`,`Polling`,`WebSockets`],answer:1,explanation:`Trigger fetchNextPage when sentinel enters view.`}]},{id:`r7l4`,slug:`stale-time-cache-time-devtools`,title:`Stale Time, Cache Time & Devtools`,content:`**staleTime** — how long data is considered fresh (no refetch). Default 0.
**gcTime** (formerly cacheTime) — how long unused data stays in memory. Default 5 min.

Install **@tanstack/react-query-devtools** for an inspector panel.`,code:`useQuery({
  queryKey: ["profile"],
  queryFn: getProfile,
  staleTime: 60_000,   // 1 min — no refetch within window
  gcTime: 5 * 60_000,  // 5 min in memory after unmount
});`,output:`Tuned cache behavior for snappier UX & fewer requests`,play:null,quiz:[{question:`staleTime: 0 means:`,options:[`Never refetch`,`Data is immediately stale → refetch on triggers`,`Disable cache`,`Wait forever`],answer:1,explanation:`RQ may refetch on focus/mount.`},{question:`gcTime affects:`,options:[`When unused data is dropped from memory`,`Network speed`,`Query priority`,`Bundle size`],answer:0,explanation:`Garbage-collect after this idle window.`},{question:`Devtools help by:`,options:[`Mocking APIs`,`Showing query states/cache for debugging`,`Compiling JSX`,`Linting`],answer:1,explanation:`Visualize cache, refetches, mutations.`}]}]},{id:`r8`,title:`Testing & Accessibility`,summary:`Production-grade quality: unit tests, API mocks, accessibility, and end-to-end coverage.`,lessons:[{id:`r8l1`,slug:`vitest-testing-library-setup`,title:`Vitest + Testing Library Setup`,content:`Modern stack: **Vitest** (Jest-compatible, Vite-fast) + **@testing-library/react** (user-centric queries) + **jsdom**.

Philosophy: test what the user sees and does, not implementation details.`,code:`// Counter.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Counter";

test("increments on click", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getByText("1")).toBeInTheDocument();
});`,output:`✓ Counter > increments on click`,play:null,quiz:[{question:`Testing Library philosophy:`,options:[`Test internals & state shape`,`Query by what users see (roles, text)`,`Use snapshots only`,`Avoid the DOM`],answer:1,explanation:`Resilient to refactors.`},{question:`Vitest is:`,options:[`A bundler`,`A Jest-compatible test runner for Vite projects`,`A type checker`,`A linter`],answer:1,explanation:`Fast TS/ESM-native test runner.`},{question:`userEvent vs fireEvent:`,options:[`Identical`,`userEvent simulates real user interactions more accurately`,`fireEvent is newer`,`userEvent is deprecated`],answer:1,explanation:`userEvent handles focus, typing, etc. realistically.`}]},{id:`r8l2`,slug:`mocking-apis-with-msw`,title:`Mocking APIs with MSW`,content:`**Mock Service Worker (MSW)** intercepts requests at the network layer — your app code stays untouched. Works in tests *and* development.`,code:`import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

export const server = setupServer(
  http.get("/api/users", () => HttpResponse.json([{ id: 1, name: "Ada" }]))
);

beforeAll(() => server.listen());
afterAll(() => server.close());`,output:`Tests get deterministic responses without hitting the network`,play:null,quiz:[{question:`MSW intercepts:`,options:[`fetch only at the function level`,`At the network layer (works for fetch/axios/etc)`,`Component renders`,`DOM events`],answer:1,explanation:`Network-level → no per-library mocks.`},{question:`Benefit over mocking fetch:`,options:[`Faster tests only`,`Works identically in tests and the browser dev mode`,`Smaller bundles`,`Required by React`],answer:1,explanation:`One source of truth for mocks.`},{question:`After tests, you should:`,options:[`Leave server running`,`server.close() to clean up`,`Delete the file`,`Restart Node`],answer:1,explanation:`Avoid leaks across test files.`}]},{id:`r8l3`,slug:`accessibility-a11y-essentials`,title:`Accessibility (a11y) Essentials`,content:`Accessibility = usable by everyone (screen readers, keyboard, low vision). Non-negotiable for production apps.

**Quick wins:**
- Use semantic HTML (\`<button>\` not \`<div onClick>\`)
- Label every form input
- Visible focus styles
- Contrast ratio ≥ 4.5:1
- \`alt\` text on meaningful images`,code:`// 🚫 Bad
<div onClick={save}>Save</div>

// ✅ Good
<button type="button" onClick={save} aria-label="Save document">
  💾 Save
</button>`,output:`Keyboard- and screen-reader friendly`,play:null,quiz:[{question:`Best replacement for <div onClick>:`,options:[`<span>`,`<button>`,`<a>`,`<p>`],answer:1,explanation:`Buttons get keyboard + ARIA semantics for free.`},{question:`Minimum text contrast (WCAG AA, normal text):`,options:[`2:1`,`3:1`,`4.5:1`,`7:1`],answer:2,explanation:`4.5:1 for normal body text.`},{question:`alt='' on a decorative icon:`,options:[`Wrong`,`Correct — tells screen readers to skip it`,`Same as no alt`,`Causes errors`],answer:1,explanation:`Empty alt = decorative.`}]},{id:`r8l4`,slug:`end-to-end-tests-with-playwright`,title:`End-to-End Tests with Playwright`,content:`Unit tests check pieces; **E2E tests** check the whole app in a real browser. **Playwright** runs Chromium/Firefox/WebKit, ships with auto-wait, parallelism, and trace viewer.`,code:`import { test, expect } from "@playwright/test";

test("user can sign up", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Password").fill("supersecret");
  await page.getByRole("button", { name: /create account/i }).click();
  await expect(page).toHaveURL("/dashboard");
});`,output:`Real browser confirms the full flow works end-to-end`,play:null,quiz:[{question:`E2E tests run in:`,options:[`jsdom`,`A real browser engine`,`Node only`,`The terminal`],answer:1,explanation:`Real browsers catch real bugs.`},{question:`Playwright auto-waits for:`,options:[`Nothing — you sleep manually`,`Elements to be visible/actionable`,`Only navigation`,`API responses only`],answer:1,explanation:`No flakey arbitrary waits.`},{question:`Best E2E coverage strategy:`,options:[`Test every detail E2E`,`Cover critical user journeys, unit-test the rest`,`Skip E2E`,`Snapshot everything`],answer:1,explanation:`E2E is slow — focus on what matters.`}]}]},{id:`r9`,title:`Performance & Patterns`,summary:`Squeeze real performance out of React apps with profiling, virtualization, and patterns.`,lessons:[{id:`r9l1`,slug:`profiling-with-react-devtools`,title:`Profiling with React DevTools`,content:`The **Profiler** tab records renders and shows what re-rendered and why. Always measure before optimizing — most "slowness" is a single offending component.`,code:`// Steps:
// 1) Install React DevTools extension
// 2) Open Profiler tab → Record → interact → Stop
// 3) Look at flamegraph; click components for "Why did this render?"`,output:`Pinpoint the actual slow render before changing code`,play:{lang:`javascript`,code:`// Steps:
// 1) Install React DevTools extension
// 2) Open Profiler tab → Record → interact → Stop
// 3) Look at flamegraph; click components for "Why did this render?"`},quiz:[{question:`First step in optimizing:`,options:[`Add memo everywhere`,`Profile to find the real bottleneck`,`Rewrite`,`Switch frameworks`],answer:1,explanation:`Measure, then optimize.`},{question:`'Why did this render?' shows:`,options:[`JS errors`,`Which prop/state/hook caused the render`,`Bundle size`,`Network latency`],answer:1,explanation:`Crucial for fixing wasted renders.`},{question:`Profiler is for:`,options:[`Production users`,`Dev-time investigation`,`SEO`,`Type-checking`],answer:1,explanation:`It instruments dev builds.`}]},{id:`r9l2`,slug:`virtualization-for-long-lists`,title:`Virtualization for Long Lists`,content:`Rendering 10,000 rows kills performance. **Virtualization** (TanStack Virtual, react-window) only renders the visible window of items.`,code:`import { useVirtualizer } from "@tanstack/react-virtual";

const rowVirt = useVirtualizer({
  count: items.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 40,
});

rowVirt.getVirtualItems().map((v) => (
  <div key={v.key} style={{ position: "absolute", top: v.start, height: v.size }}>
    {items[v.index].name}
  </div>
));`,output:`Smooth scrolling through 100k rows`,play:null,quiz:[{question:`Virtualization renders:`,options:[`All rows`,`Only visible (and a small overscan) rows`,`Half the rows`,`Random rows`],answer:1,explanation:`DOM stays small regardless of dataset size.`},{question:`Best for:`,options:[`3-row tables`,`Tens of thousands of items`,`Static text`,`Forms`],answer:1,explanation:`Big datasets benefit most.`},{question:`Trade-off:`,options:[`Slightly more setup; positions managed manually`,`Worse perf`,`Loses TS types`,`Breaks SSR`],answer:0,explanation:`Setup cost pays off massively.`}]},{id:`r9l3`,slug:`code-splitting-lazy-loading`,title:`Code Splitting & Lazy Loading`,content:"Ship less JS upfront with route- and component-level splitting using `React.lazy` + `Suspense`.\n\nVite auto-creates separate chunks for dynamic imports.",code:`const Settings = lazy(() => import("./pages/Settings"));

<Routes>
  <Route path="/settings" element={
    <Suspense fallback={<Spinner />}><Settings /></Suspense>
  } />
</Routes>`,output:`Initial bundle shrinks; settings code loads only when visited`,play:null,quiz:[{question:`React.lazy expects:`,options:[`A component`,`A function returning import()`,`A string path`,`A promise resolved with JSX`],answer:1,explanation:`() => import('./X').`},{question:`Splitting reduces:`,options:[`CPU`,`Initial JS payload`,`Memory only`,`Network calls`],answer:1,explanation:`Smaller first paint.`},{question:`Lazy chunks need:`,options:[`Suspense or an error if it suspends`,`useEffect`,`Redux`,`Context`],answer:0,explanation:`Suspense renders fallback while loading.`}]},{id:`r9l4`,slug:`component-patterns-compound-render-props-slots`,title:`Component Patterns: Compound, Render Props, Slots`,content:`Reusable component design patterns:

- **Compound components:** \`<Tabs><Tabs.List/><Tabs.Panel/></Tabs>\` — share state via context.
- **Render props / children-as-function:** flexibility for callers.
- **Slots:** named children (\`header\`, \`footer\` props).

Good APIs feel like building blocks, not configuration menus.`,code:`// Compound
<Tabs defaultValue="a">
  <Tabs.List>
    <Tabs.Trigger value="a">A</Tabs.Trigger>
    <Tabs.Trigger value="b">B</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="a">Content A</Tabs.Panel>
  <Tabs.Panel value="b">Content B</Tabs.Panel>
</Tabs>`,output:`Composable, declarative API — like Radix / shadcn components`,play:null,quiz:[{question:`Compound components share state via:`,options:[`Globals`,`Context internal to the parent`,`Props drilling`,`Refs`],answer:1,explanation:`Subcomponents read shared context.`},{question:`Render props give:`,options:[`Less flexibility`,`Caller-controlled rendering of internal state`,`Auto memoization`,`SSR support`],answer:1,explanation:`Caller decides JSX.`},{question:`Slots let you:`,options:[`Style differently`,`Inject named regions of children`,`Type props`,`Skip rendering`],answer:1,explanation:`Named children = clear API surface.`}]}]},{id:`r10`,title:`Ecosystem & Beyond`,summary:`Where React is going: SSR, RSCs, animation, and the production shipping mindset.`,lessons:[{id:`r10l1`,slug:`ssr-ssg-next-js-intro`,title:`SSR, SSG & Next.js Intro`,content:`Plain React = Single-Page App (SPA). For SEO, faster first paint, or per-route data, you want **SSR** (server-rendered) or **SSG** (pre-built at build time).

**Next.js** is the leading React framework: file-based routing, RSC, image/font optimization, API routes.`,code:`// app/page.tsx (Next.js App Router)
export default async function Home() {
  const posts = await fetch("https://api.example.com/posts").then(r => r.json());
  return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}`,output:`HTML rendered on server with data already populated`,play:null,quiz:[{question:`SPA weakness:`,options:[`Bad UX`,`Worse SEO and slower first paint without SSR`,`No JS`,`No styling`],answer:1,explanation:`Empty HTML hurts crawlers + perceived speed.`},{question:`SSG means:`,options:[`Server runs on every request`,`Pages built at build time and served as static files`,`No JS`,`Client-only`],answer:1,explanation:`Great for blogs/docs.`},{question:`Next.js App Router default:`,options:[`Client components`,`Server components`,`Pages router`,`No router`],answer:1,explanation:`RSC by default; opt into 'use client'.`}]},{id:`r10l2`,slug:`react-server-components-rsc`,title:`React Server Components (RSC)`,content:'**RSC** lets components run *only on the server*: zero JS shipped for them, direct DB/API access, smaller bundles. Mark interactive components with `"use client"`.',code:`// app/users/page.tsx — server component (default)
import { db } from "@/lib/db";
export default async function Users() {
  const users = await db.user.findMany();
  return users.map(u => <div key={u.id}>{u.name}</div>);
}

// app/users/Filter.tsx — client component
"use client";
export function Filter() {
  const [q, setQ] = useState("");
  return <input value={q} onChange={e => setQ(e.target.value)} />;
}`,output:`Less client JS, secure server data fetching, instant first render`,play:null,quiz:[{question:`Server components ship:`,options:[`Their JS to the client`,`Zero JS for themselves`,`Half their JS`,`Only CSS`],answer:1,explanation:`Rendered on server; only their HTML/RSC payload sent.`},{question:`How to mark interactivity:`,options:[`'use client' directive at file top`,`useEffect`,`An attribute`,`It's automatic`],answer:0,explanation:`Opt-in to client rendering.`},{question:`Big win of RSC:`,options:[`Smaller bundles + safe server data access`,`Better animations`,`More CSS`,`Older browsers`],answer:0,explanation:`Performance + DX improvement.`}]},{id:`r10l3`,slug:`animations-with-framer-motion`,title:`Animations with Framer Motion`,content:"**Framer Motion** is the de-facto animation library. Declarative `motion.div` API, gestures, layout animations, presence transitions.",code:`import { motion, AnimatePresence } from "framer-motion";

<AnimatePresence>
  {open && (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
    >
      Toast!
    </motion.div>
  )}
</AnimatePresence>`,output:`Smooth enter/exit animation tied to React state`,play:null,quiz:[{question:`AnimatePresence is needed for:`,options:[`All animations`,`Animating elements as they unmount`,`SSR only`,`Layout shifts`],answer:1,explanation:`Without it, exit animations skip.`},{question:`Best motion design:`,options:[`Animate everything`,`Use motion to guide attention, keep it subtle/quick`,`Bounce 3 times`,`Slow fades only`],answer:1,explanation:`Restraint = polish.`},{question:`Performance note:`,options:[`Animate width/height freely`,`Prefer transform/opacity for GPU-friendly animations`,`Use setTimeout`,`Inline styles only`],answer:1,explanation:`Composited properties are cheapest.`}]},{id:`r10l4`,slug:`shipping-a-production-react-app`,title:`Shipping a Production React App`,content:`**Pre-launch checklist:**

- ✅ Type-check + lint clean (\`tsc --noEmit\`, \`eslint .\`)
- ✅ Tests passing in CI
- ✅ Lighthouse: perf, a11y, SEO ≥ 90
- ✅ Error tracking (Sentry) + analytics
- ✅ Env vars set per environment
- ✅ Bundle analyzed; lazy-load heavy routes
- ✅ HTTPS, security headers, CSP
- ✅ \`robots.txt\`, sitemap, meta tags

Great React engineers ship — not just code.`,code:`# CI snippet (GitHub Actions)
- run: npm ci
- run: npm run lint
- run: npm run test -- --run
- run: npm run build
- run: npx lhci autorun  # Lighthouse CI`,output:`Confident deploys, real user metrics, fewer surprises`,play:null,quiz:[{question:`Best signal for prod readiness:`,options:[`Lots of features`,`Lighthouse + tests + monitoring all green`,`Many commits`,`Big bundle`],answer:1,explanation:`Quality > quantity.`},{question:`Why error tracking (Sentry):`,options:[`Replaces tests`,`Catches runtime errors users actually hit`,`Optimizes bundles`,`SEO`],answer:1,explanation:`You can't fix what you don't see.`},{question:`Strong React interview close:`,options:[`List frameworks`,`Walk through a real app you shipped + trade-offs`,`Quote docs`,`Memorize APIs`],answer:1,explanation:`Real shipping experience wins.`}]}]},{id:`r11`,title:`Mini Project — Task Manager`,summary:`Build a multi-list task manager. Users create lists, add tasks with priorities and due dates, mark them complete, and reorder them. Persist state to localStorage and keep all interactions accessible.`,lessons:[{id:`r11l1`,slug:`architecture-component-tree`,title:`Architecture & Component Tree`,content:`Before touching code, design the tree.

**The four questions every component answers:**

1. What does it render?
2. What state does it own?
3. What props does it accept?
4. What events does it raise?

Draw the tree. Mark which nodes own state and which receive it as props. The rule: **lift state to the lowest common ancestor that needs it** — and no higher.

For the Task Manager:

\`\`\`
<App>
  <RouterShell>
    <BoardsPage>          // owns: lists[]
      <ListColumn>        // owns: nothing
        <TaskCard>        // owns: nothing
        <NewTaskForm>     // owns: form fields
    <BoardDetailPage>
    <SettingsPage>
\`\`\`

**Deliverable for this lesson:** commit a one-page architecture doc to your repo: tree diagram, state locations, and the routes.`,code:`// Suggested folder layout
src/
  routes/
    BoardsPage.tsx
    BoardDetailPage.tsx
    SettingsPage.tsx
  components/
    ListColumn.tsx
    TaskCard.tsx
    NewTaskForm.tsx
  hooks/
    useBoards.ts        // custom hook wrapping localStorage
  lib/
    storage.ts
    types.ts`,output:`A 1-page architecture.md committed to the repo before lesson 2.`,play:null,quiz:[{question:`Where should state live?`,options:[`At the root`,`At the lowest common ancestor that needs it`,`In every leaf`,`In context, always`],answer:1,explanation:`Lift to the lowest ancestor — no higher.`},{question:`Best first step when starting a feature:`,options:[`Open the editor`,`Sketch the component tree + state locations`,`Install libraries`,`Pick a CSS framework`],answer:1,explanation:`Design before code.`}]},{id:`r11l2`,slug:`state-persistence-reducers`,title:`State, Persistence & Reducers`,content:"Model the board state as one reducer. Actions: `ADD_TASK`, `TOGGLE_TASK`, `MOVE_TASK`, `DELETE_TASK`. Wrap it in a custom hook that hydrates from localStorage on init and writes on every change.\n\n**Why reducer here?** State transitions are interrelated — moving a task touches two lists. A reducer keeps that logic in one place and makes it testable in isolation.",code:`type Task = { id: string; title: string; done: boolean };
type List = { id: string; title: string; tasks: Task[] };

type Action =
  | { type: "ADD_TASK"; listId: string; title: string }
  | { type: "TOGGLE_TASK"; listId: string; taskId: string }
  | { type: "MOVE_TASK"; from: string; to: string; taskId: string }
  | { type: "DELETE_TASK"; listId: string; taskId: string };

function boardsReducer(state: List[], action: Action): List[] {
  switch (action.type) {
    case "ADD_TASK": /* ... */
    case "TOGGLE_TASK": /* ... */
    case "MOVE_TASK": /* ... */
    case "DELETE_TASK": /* ... */
    default: return state;
  }
}`,output:`A useBoards() hook returning [boards, dispatch] with persistence baked in.`,play:null,quiz:[{question:`Why useReducer here vs useState?`,options:[`Performance`,`Co-located, testable transition logic`,`Smaller bundle`,`Required for forms`],answer:1,explanation:`Interrelated transitions belong in a reducer.`},{question:`Where does persistence belong?`,options:[`Each component`,`Inside the custom hook wrapping useReducer`,`Inside the reducer`,`In the router`],answer:1,explanation:`Persistence is a side effect — put it in the hook.`}]},{id:`r11l3`,slug:`ship-it-accessibility-deploy`,title:`Ship It — Accessibility & Deploy`,content:`**Before deploying, run the checklist:**

- All interactive elements reachable by keyboard (Tab order is sensible)
- Visible focus rings
- Color contrast ≥ 4.5:1 for text
- Each input has a label (visually or aria-label)
- Lighthouse a11y ≥ 95
- No console errors

Deploy to Vercel/Netlify, then submit your URL.`,code:`# build + preview locally
npm run build
npm run preview

# Lighthouse via CLI
npx lighthouse http://localhost:4173 --view`,output:`Live URL with Lighthouse a11y ≥ 95.`,play:null,quiz:[{question:`Minimum text contrast ratio (WCAG AA):`,options:[`2:1`,`3:1`,`4.5:1`,`7:1`],answer:2,explanation:`WCAG AA requires 4.5:1 for normal text.`},{question:`Best a11y signal:`,options:[`Lots of ARIA`,`Keyboard reachable + visible focus + labels`,`Pretty animations`,`Dark mode`],answer:1,explanation:`Keyboard + focus + labels is the foundation.`}]}]},{id:`r12`,title:`Capstone — Production Notes App`,summary:`Ship a portfolio-quality notes app. Auth, persistent storage, optimistic mutations with React Query, route-based code splitting, dark mode, keyboard shortcuts, offline-ready, end-to-end Playwright coverage of the happy path, and a Lighthouse score ≥ 90 across all four categories. Deployed to a live URL.`,lessons:[{id:`r12l1`,slug:`brief-architecture-decisions`,title:`Brief & Architecture Decisions`,content:`Read the capstone brief above carefully. Then, before writing code, write **3–5 Architecture Decision Records** in your repo under \`docs/adr/\`. Each ADR is one page:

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

**Why ADRs?** Senior engineers don't just code — they decide. ADRs are the proof of that thinking.`,code:`// docs/adr/0001-server-state.md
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
- Team must learn its mental model`,output:`3–5 ADRs committed to docs/adr/ before any feature code.`,play:null,quiz:[{question:`What is an ADR?`,options:[`Auto-detect rule`,`Architecture Decision Record`,`Async dispatch resolver`,`Adaptive density renderer`],answer:1,explanation:`ADRs capture the *why* behind decisions.`},{question:`Why write ADRs?`,options:[`Slows you down on purpose`,`Forces explicit trade-off reasoning`,`Required by React`,`Bypasses tests`],answer:1,explanation:`They turn implicit choices into explicit ones.`}]},{id:`r12l2`,slug:`build-test-submit`,title:`Build, Test & Submit`,content:`**Submission checklist** (your capstone is graded against this):

- [ ] Live deployed URL
- [ ] Public GitHub repo with README, screenshots, and architecture notes
- [ ] Auth (email or OAuth) with a profile page
- [ ] Notes CRUD with optimistic updates and undo
- [ ] Search with debounced input and keyboard navigation
- [ ] Offline support via a service worker or PWA shell
- [ ] Playwright smoke test that signs up, creates a note, edits, deletes
- [ ] Lighthouse report screenshot in the repo

When all boxes are ticked, submit the live URL + repo link + Lighthouse screenshot from your Profile page. A reviewer will read your ADRs, click through the live URL, run your Playwright suite, and either approve or send feedback within 7 days.`,code:`# Final checks before submitting
npm ci
npm run lint
npm run test -- --run
npm run e2e         # Playwright
npm run build
npx lhci autorun    # Lighthouse all 4 categories ≥ 90`,output:`Capstone submitted, reviewed, approved → certificate unlocked.`,play:null,quiz:[{question:`What proves a capstone is done?`,options:[`A long README`,`Live URL + green tests + Lighthouse ≥ 90`,`Many commits`,`Lots of dependencies`],answer:1,explanation:`Shipping and measurable quality.`},{question:`Why is Lighthouse part of the bar?`,options:[`Looks nice`,`Objective quality signal across perf, a11y, SEO, best-practices`,`Required by Vite`,`Auto-fixes bugs`],answer:1,explanation:`It's a calibrated, repeatable quality measure.`}]}]}],s={slug:e,title:t,tagline:n,description:r,lang:`jsx`,color:a,modules:o};export{a as color,s as default,r as description,i as lang,o as modules,e as slug,n as tagline,t as title};