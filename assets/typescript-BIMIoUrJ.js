var e=`typescript`,t=`TypeScript`,n=`JavaScript with types`,r=`Catch bugs early and write safer JavaScript with static types and generics.`,i=`ts`,a=`#3178C6`,o=[{id:`t1`,title:`TypeScript Basics`,summary:`Why types matter, the primitive types, object shapes and unions — the vocabulary every later module builds on.`,lessons:[{id:`t1l1`,slug:`why-typescript`,title:`Why TypeScript?`,content:`**TypeScript** is JavaScript with **types**. It's a superset — every valid JS file is valid TS — and it compiles back to plain JS.

**Why it's everywhere:**
- 🛡️ Catches bugs **before** you run the code
- 📖 Self-documenting code (your IDE knows the shapes)
- 🚀 Better autocomplete and refactoring
- 🤝 Required at most modern engineering teams

Created by Microsoft (Anders Hejlsberg, also creator of C#) in 2012. Today: React, Vue, Angular, Node — all work great with TS.`,code:`// JS — silent bug
function add(a, b) { return a + b; }
add("3", 5); // "35" 😱

// TS — caught at compile time
function addTS(a: number, b: number): number {
  return a + b;
}
addTS("3", 5); // ❌ Error: string not assignable to number`,output:`TypeScript flags the bug before the code runs`,play:{lang:`typescript`,code:`// JS — silent bug
function add(a, b) { return a + b; }
add("3", 5); // "35" 😱

// TS — caught at compile time
function addTS(a: number, b: number): number {
  return a + b;
}
addTS("3", 5); // ❌ Error: string not assignable to number`},quiz:[{question:`TypeScript is:`,options:[`A new language unrelated to JS`,`A superset of JavaScript`,`A CSS preprocessor`,`A database`],answer:1,explanation:`TS adds optional static types to JS — every JS program is also valid TS (with implicit any).`},{question:`TypeScript catches errors:`,options:[`At runtime only`,`At compile time`,`Never`,`After deployment`],answer:1,explanation:`Type errors surface during compilation, before code runs.`},{question:`Who originally created TypeScript?`,options:[`Google`,`Microsoft`,`Meta`,`Mozilla`],answer:1,explanation:`Microsoft, led by Anders Hejlsberg.`}]},{id:`t1l2`,slug:`primitive-types-inference`,title:`Primitive Types & Inference`,content:"**Primitives:** `string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`.\n\n**Inference:** TS guesses types automatically — usually you don't write them on local variables.\n\n**Annotations:** Explicit on **function parameters**, **return types** of public APIs, and ambiguous cases.\n\nAvoid `any` — it disables type checking. Prefer `unknown` when the type is truly unknown.",code:`// Inferred — TS knows these
let name = "Alex";        // string
let age = 30;             // number
let active = true;        // boolean

// Annotated
let id: string = "abc-123";
let scores: number[] = [10, 20, 30];

// Functions
function greet(name: string, formal: boolean = false): string {
  return formal ? \`Good day, \${name}\` : \`Hi, \${name}\`;
}`,output:`greet("Alex") → "Hi, Alex"; greet("Alex", true) → "Good day, Alex"`,play:{lang:`typescript`,code:`// Inferred — TS knows these
let name = "Alex";        // string
let age = 30;             // number
let active = true;        // boolean

// Annotated
let id: string = "abc-123";
let scores: number[] = [10, 20, 30];

// Functions
function greet(name: string, formal: boolean = false): string {
  return formal ? \`Good day, \${name}\` : \`Hi, \${name}\`;
}`},quiz:[{question:`What's wrong with using 'any'?`,options:[`Slower runtime`,`Disables type checking`,`Not allowed`,`Larger bundle`],answer:1,explanation:`any opts out of type safety — defeats the purpose of TS.`},{question:"Type of `let x = 5`?",options:[`any`,`number`,`5`,`Number`],answer:1,explanation:`TS infers the widened type 'number' for let declarations.`},{question:`Better than 'any' for unknown input:`,options:[`void`,`never`,`unknown`,`null`],answer:2,explanation:`'unknown' forces you to narrow the type before using it.`}]},{id:`t1l3`,slug:`arrays-tuples-objects`,title:`Arrays, Tuples & Objects`,content:"**Arrays:** `number[]` or `Array<number>`.\n**Tuples:** fixed-length, fixed-type — `[string, number]`.\n**Objects:** describe shape inline or via type alias.\n\n**Optional** properties use `?`. **Readonly** prevents mutation.",code:`// Object shape
type User = {
  id: string;
  name: string;
  email?: string;            // optional
  readonly createdAt: Date;  // immutable
};

const u: User = {
  id: "1",
  name: "Sam",
  createdAt: new Date(),
};

// Tuple
const point: [number, number] = [3, 4];

// Array of users
const users: User[] = [u];`,output:`Strongly typed user object, point tuple, and user array`,play:{lang:`typescript`,code:`// Object shape
type User = {
  id: string;
  name: string;
  email?: string;            // optional
  readonly createdAt: Date;  // immutable
};

const u: User = {
  id: "1",
  name: "Sam",
  createdAt: new Date(),
};

// Tuple
const point: [number, number] = [3, 4];

// Array of users
const users: User[] = [u];`},quiz:[{question:`Tuple [string, number] has length:`,options:[`Any`,`Exactly 2`,`At least 2`,`Unknown`],answer:1,explanation:`Tuples have fixed length and per-position types.`},{question:`Mark a property optional with:`,options:[`!`,`?`,`*`,`??`],answer:1,explanation:`email?: string makes 'email' optional.`},{question:`readonly prevents:`,options:[`Reading`,`Reassignment of the property`,`Compilation`,`Inheritance`],answer:1,explanation:`readonly properties can be read but not reassigned.`}]},{id:`t1l4`,slug:`union-literal-types`,title:`Union & Literal Types`,content:'**Union (`|`)** — value is one of several types.\n**Literal types** — narrow a string/number to specific values.\n\nCombine for ergonomic enums-without-enum:\n\n```\ntype Status = "idle" | "loading" | "success" | "error";\n```\n\nNarrow unions inside code with `typeof`, `in`, `instanceof`, or equality checks. TS understands these (**type narrowing**).',code:`type Status = "idle" | "loading" | "success" | "error";

function render(s: Status) {
  switch (s) {
    case "idle":    return "Click to start";
    case "loading": return "Working…";
    case "success": return "Done!";
    case "error":   return "Try again";
  }
}

// Type narrowing
function len(x: string | number): number {
  if (typeof x === "string") return x.length; // x is string here
  return x.toString().length;                  // x is number here
}`,output:`Status switch returns the right label; len handles both types safely`,play:{lang:`typescript`,code:`type Status = "idle" | "loading" | "success" | "error";

function render(s: Status) {
  switch (s) {
    case "idle":    return "Click to start";
    case "loading": return "Working…";
    case "success": return "Done!";
    case "error":   return "Try again";
  }
}

// Type narrowing
function len(x: string | number): number {
  if (typeof x === "string") return x.length; // x is string here
  return x.toString().length;                  // x is number here
}`},quiz:[{question:`Union 'A | B' means the value is:`,options:[`Both A and B`,`Either A or B`,`Neither`,`An array`],answer:1,explanation:`Union types accept any of the listed types.`},{question:`Literal type "loading" only allows:`,options:[`Any string`,`The exact string "loading"`,`Number 0`,`Boolean true`],answer:1,explanation:`Literal types pin the value to a specific constant.`},{question:"Type narrowing inside an `if (typeof x === 'string')`:",options:[`TS forgets the type`,`TS knows x is string in that branch`,`Runtime only`,`Throws an error`],answer:1,explanation:`TS uses control-flow analysis to narrow union types.`}]}]},{id:`t2`,title:`Functions, Interfaces & Types`,summary:`Typing functions, choosing between interfaces and type aliases, writing generics, and freezing values with const assertions.`,lessons:[{id:`t2l1`,slug:`functions-overloads`,title:`Functions & Overloads`,content:"Annotate **parameters** and **return types** for clarity. Use `void` when nothing is returned, `never` for functions that always throw.\n\n**Optional** params with `?`, **defaults** with `=`, **rest** with `...args: T[]`.\n\n**Function types** can be aliased and reused.",code:`type Mapper<T, U> = (item: T) => U;

function map<T, U>(arr: T[], fn: Mapper<T, U>): U[] {
  const out: U[] = [];
  for (const item of arr) out.push(fn(item));
  return out;
}

const lengths = map(["a", "bb", "ccc"], s => s.length); // number[]

function fail(msg: string): never { throw new Error(msg); }`,output:`lengths === [1, 2, 3]; fail throws`,play:{lang:`typescript`,code:`type Mapper<T, U> = (item: T) => U;

function map<T, U>(arr: T[], fn: Mapper<T, U>): U[] {
  const out: U[] = [];
  for (const item of arr) out.push(fn(item));
  return out;
}

const lengths = map(["a", "bb", "ccc"], s => s.length); // number[]

function fail(msg: string): never { throw new Error(msg); }`},quiz:[{question:`Return type 'void' means:`,options:[`Returns null`,`No meaningful return value`,`Throws always`,`Returns 0`],answer:1,explanation:`void signals the caller shouldn't use the return value.`},{question:`'never' is for functions that:`,options:[`Return undefined`,`Always throw or never finish`,`Return a number`,`Return arrays`],answer:1,explanation:`never represents values that never occur (e.g. throw, infinite loop).`},{question:`Generic <T, U> in map:`,options:[`Random labels`,`Type parameters that flow through the function`,`Reserved keywords`,`Imported types`],answer:1,explanation:`Generics let functions work with any types while preserving safety.`}]},{id:`t2l2`,slug:`interfaces-vs-type-aliases`,title:`Interfaces vs Type Aliases`,content:"Both describe shapes. Differences:\n\n- **interface** — extendable via `extends`, supports declaration merging. Best for **public object shapes / class contracts**.\n- **type** — can express unions, intersections, mapped/conditional types. More powerful overall.\n\n**Rule of thumb:** use `type` by default; use `interface` when you specifically need extension or merging.",code:`interface Animal { name: string; }
interface Dog extends Animal { breed: string; }

const d: Dog = { name: "Rex", breed: "Lab" };

type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function unwrap<T>(r: Result<T>): T {
  if (!r.ok) throw new Error(r.error);
  return r.value;
}`,output:`Dog satisfies Animal; Result is a discriminated union you can narrow`,play:{lang:`typescript`,code:`interface Animal { name: string; }
interface Dog extends Animal { breed: string; }

const d: Dog = { name: "Rex", breed: "Lab" };

type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

function unwrap<T>(r: Result<T>): T {
  if (!r.ok) throw new Error(r.error);
  return r.value;
}`},quiz:[{question:`Which can express a union directly?`,options:[`interface`,`type`,`both`,`neither`],answer:1,explanation:`Type aliases support unions; interfaces don't.`},{question:`Declaration merging works with:`,options:[`type`,`interface`,`both`,`neither`],answer:1,explanation:"Multiple `interface Foo` declarations merge automatically."},{question:`Discriminated union uses a:`,options:[`Random property`,`Common literal-typed tag (e.g. ok: true/false)`,`Generic`,`Class`],answer:1,explanation:`A literal-typed discriminator lets TS narrow each variant.`}]},{id:`t2l3`,slug:`generics-in-depth`,title:`Generics in Depth`,content:"Generics let code work with **any type** while preserving type information.\n\n**Constraints** (`T extends U`) restrict what `T` can be.\n**Defaults** give a fallback type.\n\nGenerics power libraries like React (`useState<T>`), arrays (`Array<T>`), promises (`Promise<T>`).",code:`function pluck<T, K extends keyof T>(obj: T, keys: K[]): T[K][] {
  return keys.map(k => obj[k]);
}

const user = { id: 1, name: "Sam", age: 30 };
const vals = pluck(user, ["name", "age"]); // (string | number)[]

class Box<T = string> {
  constructor(public value: T) {}
}

const b1 = new Box("hi");      // Box<string>
const b2 = new Box<number>(42); // Box<number>`,output:`pluck returns the typed values for the given keys`,play:{lang:`typescript`,code:`function pluck<T, K extends keyof T>(obj: T, keys: K[]): T[K][] {
  return keys.map(k => obj[k]);
}

const user = { id: 1, name: "Sam", age: 30 };
const vals = pluck(user, ["name", "age"]); // (string | number)[]

class Box<T = string> {
  constructor(public value: T) {}
}

const b1 = new Box("hi");      // Box<string>
const b2 = new Box<number>(42); // Box<number>`},quiz:[{question:`What does 'K extends keyof T' constrain?`,options:[`K to be a number`,`K to be a property name of T`,`K to be a string`,`K to extend Object`],answer:1,explanation:`keyof T is the union of T's property names; K must be one of them.`},{question:`Default generic <T = string>:`,options:[`Forces T to string`,`Used when no type argument is provided`,`Throws an error`,`Same as any`],answer:1,explanation:`If the caller omits T, it defaults to string.`},{question:`Generics provide:`,options:[`Faster runtime`,`Type-safe reusability`,`CSS scoping`,`Async support`],answer:1,explanation:`They let one piece of code work with many types safely.`}]},{id:`t2l4`,slug:`enums-const-assertions`,title:`Enums & const assertions`,content:"**Enums** group related constants. `const enum` inlines them at compile time. Modern TS code often **prefers union literals** or `as const` objects for safety and tree-shaking.\n\n**`as const`** — narrows an object/array to readonly literal types.",code:`// Classic enum
enum Role { Admin = "admin", User = "user", Guest = "guest" }

// Modern alternative
const ROLES = ["admin", "user", "guest"] as const;
type Role2 = typeof ROLES[number]; // "admin" | "user" | "guest"

// Const object
const HTTP = { OK: 200, NOT_FOUND: 404 } as const;
type HttpCode = typeof HTTP[keyof typeof HTTP]; // 200 | 404`,output:`Role2 and HttpCode are precise literal unions, no enum required`,play:{lang:`typescript`,code:`// Classic enum
enum Role { Admin = "admin", User = "user", Guest = "guest" }

// Modern alternative
const ROLES = ["admin", "user", "guest"] as const;
type Role2 = typeof ROLES[number]; // "admin" | "user" | "guest"

// Const object
const HTTP = { OK: 200, NOT_FOUND: 404 } as const;
type HttpCode = typeof HTTP[keyof typeof HTTP]; // 200 | 404`},quiz:[{question:`What does 'as const' do?`,options:[`Makes a runtime constant`,`Narrows literals to readonly literal types`,`Imports a module`,`Defines an enum`],answer:1,explanation:`It freezes the value's type to its literal form.`},{question:`Modern TS often replaces enums with:`,options:[`Classes`,"Union literals or `as const` objects",`Globals`,`Symbols`],answer:1,explanation:`Lighter, tree-shakable, and zero runtime cost.`},{question:`typeof ROLES[number] yields:`,options:[`readonly array`,`Union of element types`,`any`,`string[]`],answer:1,explanation:`Indexing a tuple type by 'number' gives the union of its elements.`}]}]},{id:`t3`,title:`Advanced Types`,summary:`Transform and narrow types: utility types, mapped and conditional types, type guards, and modules with declarations.`,lessons:[{id:`t3l1`,slug:`utility-types`,title:`Utility Types`,content:"TS ships with built-in helpers that transform types:\n\n- `Partial<T>` — all props optional\n- `Required<T>` — all props required\n- `Readonly<T>` — frozen\n- `Pick<T, K>` — keep only K\n- `Omit<T, K>` — drop K\n- `Record<K, V>` — object with K → V\n- `ReturnType<F>` / `Parameters<F>` — extract from a function",code:`type User = { id: string; name: string; email: string; admin: boolean };

type UserUpdate = Partial<User>;          // all optional
type PublicUser = Omit<User, "email">;    // no email
type UserId    = Pick<User, "id">;        // { id: string }
type UsersById = Record<string, User>;    // { [id]: User }

function getUser(): User { return { id: "1", name: "X", email: "", admin: false }; }
type R = ReturnType<typeof getUser>; // User`,output:`All derived types stay in sync if User changes`,play:{lang:`typescript`,code:`type User = { id: string; name: string; email: string; admin: boolean };

type UserUpdate = Partial<User>;          // all optional
type PublicUser = Omit<User, "email">;    // no email
type UserId    = Pick<User, "id">;        // { id: string }
type UsersById = Record<string, User>;    // { [id]: User }

function getUser(): User { return { id: "1", name: "X", email: "", admin: false }; }
type R = ReturnType<typeof getUser>; // User`},quiz:[{question:`Partial<T> makes properties:`,options:[`readonly`,`optional`,`required`,`private`],answer:1,explanation:`Every property of T becomes optional.`},{question:`Omit<User,'email'>:`,options:[`Adds email`,`Removes email property`,`Renames email`,`Errors out`],answer:1,explanation:`Omit drops the listed keys.`},{question:`ReturnType<typeof fn> extracts:`,options:[`Parameter types`,`The function's return type`,`The function name`,`any`],answer:1,explanation:`Useful when typing wrappers around existing functions.`}]},{id:`t3l2`,slug:`mapped-conditional-types`,title:`Mapped & Conditional Types`,content:"**Mapped types** transform each property: `{ [K in keyof T]: ... }`.\n**Conditional types** branch on a type relation: `T extends U ? X : Y`.\n\nThese power most utility types under the hood.",code:`// Mapped — make all properties nullable
type Nullable<T> = { [K in keyof T]: T[K] | null };

// Conditional — extract array element type
type ElementOf<T> = T extends (infer E)[] ? E : never;

type N = Nullable<{ a: number; b: string }>; // { a: number | null; b: string | null }
type E = ElementOf<string[]>;                 // string`,output:`Type transformations evaluated entirely at compile time`,play:{lang:`typescript`,code:`// Mapped — make all properties nullable
type Nullable<T> = { [K in keyof T]: T[K] | null };

// Conditional — extract array element type
type ElementOf<T> = T extends (infer E)[] ? E : never;

type N = Nullable<{ a: number; b: string }>; // { a: number | null; b: string | null }
type E = ElementOf<string[]>;                 // string`},quiz:[{question:`Mapped types iterate over:`,options:[`Values`,`Keys of a type`,`Files`,`Modules`],answer:1,explanation:`[K in keyof T] iterates each property name.`},{question:`'infer E' in a conditional type:`,options:[`Logs E`,`Captures a type for use in the branch`,`Throws`,`Imports E`],answer:1,explanation:`infer introduces a new type variable inside extends.`},{question:`Conditional types use the syntax:`,options:[`if/else`,`T extends U ? X : Y`,`switch`,`match`],answer:1,explanation:`Ternary-style at the type level.`}]},{id:`t3l3`,slug:`type-guards-narrowing`,title:`Type Guards & Narrowing`,content:'**Type guards** are runtime checks TS understands:\n- `typeof x === "string"`\n- `x instanceof Error`\n- `"key" in obj`\n\n**User-defined type guards** use the predicate `x is T`:\n\n```\nfunction isCat(a: Animal): a is Cat { return "meow" in a; }\n```\n\n**Discriminated unions** are the cleanest way to model many states.',code:`type Cat = { kind: "cat"; meow: () => void };
type Dog = { kind: "dog"; bark: () => void };
type Pet = Cat | Dog;

function speak(p: Pet) {
  // Discriminant narrows automatically
  if (p.kind === "cat") p.meow();
  else p.bark();
}

function isError(x: unknown): x is Error {
  return x instanceof Error;
}`,output:`speak calls the right method; isError narrows unknown safely`,play:{lang:`typescript`,code:`type Cat = { kind: "cat"; meow: () => void };
type Dog = { kind: "dog"; bark: () => void };
type Pet = Cat | Dog;

function speak(p: Pet) {
  // Discriminant narrows automatically
  if (p.kind === "cat") p.meow();
  else p.bark();
}

function isError(x: unknown): x is Error {
  return x instanceof Error;
}`},quiz:[{question:`Predicate 'x is T' tells TS:`,options:[`Nothing`,`If true, x can be treated as T`,`Throws if false`,`Always true`],answer:1,explanation:`It's a user-defined narrowing signal for the type checker.`},{question:`Discriminated unions need a:`,options:[`Generic`,`Common literal-typed property`,`Class`,`Decorator`],answer:1,explanation:`Like 'kind: "cat"' to differentiate variants.`},{question:`'in' operator narrows by:`,options:[`Property presence`,`Value equality`,`Class instance`,`Length`],answer:0,explanation:`'name' in obj narrows obj to types having that property.`}]},{id:`t3l4`,slug:`modules-declarations`,title:`Modules & Declarations`,content:'Each TS file is a **module** if it has `import`/`export`. Use **named exports** for predictable refactoring.\n\n**Path aliases** (in `tsconfig.json`) keep imports clean:\n\n```json\n{ "compilerOptions": { "paths": { "@/*": ["src/*"] } } }\n```\n\n**.d.ts** files declare types for non-TS code (e.g. legacy JS libs).',code:`// src/lib/math.ts
export function add(a: number, b: number) { return a + b; }
export type Point = { x: number; y: number };

// src/main.ts
import { add, type Point } from "@/lib/math";

const p: Point = { x: 1, y: 2 };
console.log(add(p.x, p.y)); // 3`,output:`Clean imports via the @/ alias; type-only import keeps bundle small`,play:null,quiz:[{question:`What's a .d.ts file?`,options:[`Compiled output`,`Type-only declarations`,`Documentation`,`Test file`],answer:1,explanation:`Declaration files describe shapes without runtime code.`},{question:`Named vs default exports — which is preferred?`,options:[`default — easier`,`named — safer for refactoring`,`no difference`,`neither`],answer:1,explanation:`Named exports preserve names across renames and tree-shake well.`},{question:`Path alias '@/*' is configured in:`,options:[`package.json`,`tsconfig.json`,`.env`,`vite.config`],answer:1,explanation:`compilerOptions.paths in tsconfig (also mirrored in your bundler).`}]}]},{id:`t4`,title:`TypeScript in Practice`,summary:`Apply TypeScript to real projects: React components, runtime validation with Zod, strict tsconfig and migrating JavaScript.`,lessons:[{id:`t4l1`,slug:`typescript-with-react`,title:`TypeScript with React`,content:"**Typing components and hooks** is where most teams use TS day-to-day.\n\n- Props: a `type` (or interface) describing the object\n- `useState<T>` infers from initial value, or annotate when it can't\n- Event handlers: `React.MouseEvent<HTMLButtonElement>`, etc.\n- Children: `React.ReactNode`",code:`import { useState } from "react";

type ButtonProps = {
  label: string;
  variant?: "primary" | "ghost";
  onClick: () => void;
  children?: React.ReactNode;
};

function Button({ label, variant = "primary", onClick, children }: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      className={\`btn-\${variant}\`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {hovered ? "👋" : null} {label}{children}
    </button>
  );
}`,output:`A typed Button — TS catches missing props, wrong variants, etc.`,play:null,quiz:[{question:`Type for arbitrary children:`,options:[`string`,`React.ReactNode`,`JSX.Element`,`any`],answer:1,explanation:`ReactNode covers strings, numbers, elements, arrays, null.`},{question:`useState(0) infers:`,options:[`any`,`number`,`0`,`Number`],answer:1,explanation:`Inference widens 0 to number.`},{question:`Restricting variant to "primary" | "ghost" prevents:`,options:[`Re-renders`,`Typos and invalid values at compile time`,`Imports`,`Hooks`],answer:1,explanation:`Literal unions enforce the allowed values.`}]},{id:`t4l2`,slug:`validating-external-data-with-zod`,title:`Validating External Data with Zod`,content:"Types disappear at runtime. Network responses, user input, and `localStorage` data need **runtime validation**. **Zod** lets you define a schema and infer the TS type from it — single source of truth.",code:`import { z } from "zod";

const UserSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().min(0).optional(),
});

type User = z.infer<typeof UserSchema>;

async function loadUser(): Promise<User> {
  const res = await fetch("/api/user").then(r => r.json());
  return UserSchema.parse(res); // throws if invalid
}`,output:`Runtime-validated data with a matching compile-time type`,play:null,quiz:[{question:`Why validate external data at runtime?`,options:[`TS types exist at runtime`,`TS types are erased — only validation catches bad data`,`Faster fetch`,`Required by ESLint`],answer:1,explanation:`TypeScript types vanish after compile; runtime checks remain.`},{question:`z.infer<typeof Schema>:`,options:[`Runs the schema`,`Derives the matching TS type`,`Logs`,`Converts to JSON`],answer:1,explanation:`Keeps schema and type perfectly in sync.`},{question:`Schema.parse(input) on bad data:`,options:[`Returns null`,`Throws a ZodError`,`Returns input unchanged`,`Logs a warning`],answer:1,explanation:`Use safeParse for a non-throwing version.`}]},{id:`t4l3`,slug:`tsconfig-strictness`,title:`tsconfig & Strictness`,content:"Your **`tsconfig.json`** controls how strict TypeScript is. Always enable `strict: true`.\n\n**Notable flags:**\n- `strict` — turns on all strict checks (recommended)\n- `noUncheckedIndexedAccess` — `arr[0]` becomes `T | undefined`\n- `exactOptionalPropertyTypes` — distinguishes missing vs explicit-undefined\n- `noImplicitAny` — bans untyped params\n\nStricter = fewer runtime bugs.",code:`// tsconfig.json (recommended baseline)
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "jsx": "react-jsx"
  }
}`,output:`Strict TS configuration that catches the most common bugs`,play:null,quiz:[{question:`'strict: true' enables:`,options:[`One flag`,`A bundle of strict checks`,`Decorators`,`Experimental syntax`],answer:1,explanation:`It enables several strictness flags at once.`},{question:`noUncheckedIndexedAccess makes arr[i]:`,options:[`faster`,`T | undefined`,`T`,`never`],answer:1,explanation:`Forces you to handle the possibly-undefined case.`},{question:`Best practice for new projects:`,options:[`Disable strict`,`Enable strict`,`Use any everywhere`,`Skip tsconfig`],answer:1,explanation:`Strict mode catches many bugs early.`}]},{id:`t4l4`,slug:`migrating-js-ts`,title:`Migrating JS → TS`,content:"**Pragmatic migration plan:**\n1. Add `tsconfig.json` with `allowJs: true` and `strict: false`\n2. Rename a file from `.js` → `.ts` / `.tsx`\n3. Fix the most painful errors; use `// @ts-expect-error` sparingly\n4. Tighten `tsconfig` over time\n\n**Avoid the trap:** don't sprinkle `any` to silence errors — use `unknown` and narrow.\n\n**Interview talking points:**\n- *Why did you choose TS?* → safety, autocomplete, refactor confidence\n- *What did strict mode catch?* → real bugs you can describe\n- *Trade-offs?* → build time, learning curve, occasional library type gaps",code:`// Before (JS)
function format(user) {
  return user.name.toUpperCase();
}

// After (TS) — with proper types
type User = { id: string; name: string };

function format(user: User): string {
  return user.name.toUpperCase();
}`,output:`format is now type-safe — passing the wrong shape is a compile error`,play:{lang:`typescript`,code:`// Before (JS)
function format(user) {
  return user.name.toUpperCase();
}

// After (TS) — with proper types
type User = { id: string; name: string };

function format(user: User): string {
  return user.name.toUpperCase();
}`},quiz:[{question:`First step in JS→TS migration:`,options:[`Rewrite everything`,`allowJs + tsconfig + rename incrementally`,`Switch frameworks`,`Delete tests`],answer:1,explanation:`Incremental migration with allowJs is the proven path.`},{question:`Better than spamming 'any':`,options:[`unknown + narrowing`,`// @ts-ignore`,`Disable strict`,`Delete the file`],answer:0,explanation:`unknown forces safe handling instead of hiding bugs.`},{question:`Strong interview answer for 'why TS':`,options:[`It's trendy`,`Refactor confidence + bugs caught at compile time`,`Smaller bundles`,`Faster runtime`],answer:1,explanation:`Speak to maintainability and team velocity.`}]}]},{id:`t5`,title:`Advanced Generics & Inference`,summary:`Advanced generics and inference: constraints, infer, template literal types and the satisfies operator.`,lessons:[{id:`t5l1`,slug:`generic-constraints`,title:`Generic Constraints`,content:"Use `extends` to *constrain* a generic — guarantee the type has certain shape while keeping it specific.",code:`function pluck<T, K extends keyof T>(obj: T, keys: K[]): T[K][] {
  return keys.map(k => obj[k]);
}

const user = { id: 1, name: "Ada", age: 36 };
const values = pluck(user, ["id", "name"]); // (number | string)[]`,output:`Type-safe property picking — wrong key names error at compile time`,play:{lang:`typescript`,code:`function pluck<T, K extends keyof T>(obj: T, keys: K[]): T[K][] {
  return keys.map(k => obj[k]);
}

const user = { id: 1, name: "Ada", age: 36 };
const values = pluck(user, ["id", "name"]); // (number | string)[]`},quiz:[{question:`K extends keyof T means:`,options:[`K must be a string`,`K must be a key of T`,`K is optional`,`K is any`],answer:1,explanation:`Constrains K to actual property names.`},{question:`Why constrain generics:`,options:[`Smaller bundle`,`Keep type info while ensuring required shape`,`Faster runtime`,`Avoid generics altogether`],answer:1,explanation:`Best of both: flexible + safe.`},{question:`Without the constraint, obj[k] is:`,options:[`Typed correctly`,`An error (k could be anything)`,`Always string`,`any`],answer:1,explanation:`TS can't index without knowing K is a key.`}]},{id:`t5l2`,slug:`infer-conditional-types`,title:`infer & Conditional Types`,content:"`infer` extracts a type inside a conditional. Powers many utility types (e.g. `ReturnType`).",code:`type MyReturn<T> = T extends (...a: any[]) => infer R ? R : never;

function greet() { return "hi"; }
type G = MyReturn<typeof greet>; // string

type UnboxArr<T> = T extends (infer U)[] ? U : T;
type Item = UnboxArr<number[]>; // number`,output:`Type-level pattern matching for libraries and utilities`,play:{lang:`typescript`,code:`type MyReturn<T> = T extends (...a: any[]) => infer R ? R : never;

function greet() { return "hi"; }
type G = MyReturn<typeof greet>; // string

type UnboxArr<T> = T extends (infer U)[] ? U : T;
type Item = UnboxArr<number[]>; // number`},quiz:[{question:`infer is used inside:`,options:[`A class`,`A conditional type`,`An interface`,`A function body`],answer:1,explanation:`T extends X<infer R> ? R : ...`},{question:`Built-in utility using infer:`,options:[`Pick`,`ReturnType / Parameters`,`Partial`,`Record`],answer:1,explanation:`These extract pieces of function types.`},{question:`Conditional types are:`,options:[`Runtime checks`,`Type-level if/else evaluated by the compiler`,`Decorators`,`Plugins`],answer:1,explanation:`Pure type computation.`}]},{id:`t5l3`,slug:`template-literal-types`,title:`Template Literal Types`,content:`Compose string types with template literal syntax — great for event names, CSS units, route params.`,code:`type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type Click = EventName<"click">;   // "onClick"

type Route = \`/users/\${string}\` | "/" | "/about";
const go = (r: Route) => navigate(r);
go("/users/42"); // ✅
// go("hello");   // ❌`,output:`String literals get full type safety + autocomplete`,play:null,quiz:[{question:`Template literal types operate on:`,options:[`Numbers`,`String literal types`,`Booleans`,`Arrays`],answer:1,explanation:`Compose strings at the type level.`},{question:`Capitalize<T> is:`,options:[`Custom only`,`Built-in intrinsic string utility`,`From lodash`,`Removed in TS 5`],answer:1,explanation:`TS provides Uppercase/Lowercase/Capitalize/Uncapitalize.`},{question:`Best use case:`,options:[`Math`,`Strongly-typed event/route/CSS strings`,`JSON parsing`,`DOM events at runtime`],answer:1,explanation:`String pattern safety.`}]},{id:`t5l4`,slug:`satisfies-operator`,title:`satisfies Operator`,content:`\`satisfies\` checks a value against a type **without widening or narrowing** — you keep the most precise inferred type.

Great for config objects where you want both validation *and* literal precision.`,code:`type Color = "red" | "green" | "blue";
const palette = {
  primary: "red",
  secondary: "blue",
} satisfies Record<string, Color>;

// palette.primary is typed as "red", not just Color
palette.primary.toUpperCase(); // ✅`,output:`Validate shape AND keep the literal types — best of both worlds`,play:{lang:`typescript`,code:`type Color = "red" | "green" | "blue";
const palette = {
  primary: "red",
  secondary: "blue",
} satisfies Record<string, Color>;

// palette.primary is typed as "red", not just Color
palette.primary.toUpperCase(); // ✅`},quiz:[{question:`satisfies vs ': Type':`,options:[`Identical`,`satisfies validates without widening`,`satisfies is runtime`,`satisfies is deprecated`],answer:1,explanation:`Keeps narrower inferred type.`},{question:`Available since:`,options:[`TS 1.0`,`TS 4.9`,`TS 3`,`TS 6`],answer:1,explanation:`Added in 4.9.`},{question:`Best for:`,options:[`Class fields`,`Config objects with string-literal precision`,`Async results`,`DOM nodes`],answer:1,explanation:`Literal-preserving config validation.`}]}]},{id:`t6`,title:`Async, Errors & Branded Types`,summary:`Model async work and failure explicitly: typed promises, result types, branded types and discriminated unions.`,lessons:[{id:`t6l1`,slug:`typing-async-await-promises`,title:`Typing async/await & Promises`,content:"`async` functions return `Promise<T>`. The return type is inferred from `return` statements.\n\nUse `Awaited<T>` to unwrap nested promises.",code:`async function getUser(id: string): Promise<{ id: string; name: string }> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}

type Unwrapped = Awaited<ReturnType<typeof getUser>>; // { id; name }`,output:`Promise types flow through async/await automatically`,play:{lang:`typescript`,code:`async function getUser(id: string): Promise<{ id: string; name: string }> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Not found");
  return res.json();
}

type Unwrapped = Awaited<ReturnType<typeof getUser>>; // { id; name }`},quiz:[{question:`An async function returns:`,options:[`Whatever you return`,`A Promise wrapping the return value`,`void always`,`T | undefined`],answer:1,explanation:`Implicitly Promise<T>.`},{question:`Awaited<T> does:`,options:[`Awaits at runtime`,`Recursively unwraps Promise types`,`Same as Required`,`Cancels promises`],answer:1,explanation:`Type-level await.`},{question:`fetch() return type:`,options:[`any`,`Promise<Response>`,`Promise<JSON>`,`Promise<string>`],answer:1,explanation:`You then call .json() / .text().`}]},{id:`t6l2`,slug:`result-types-vs-throwing`,title:`Result Types vs Throwing`,content:"Throwing makes errors *invisible* in types. A **Result type** (`{ ok: true; data } | { ok: false; error }`) makes failures explicit and forces handling.",code:`type Result<T, E = Error> =
  | { ok: true; data: T }
  | { ok: false; error: E };

async function safeFetch(url: string): Promise<Result<unknown>> {
  try {
    const res = await fetch(url);
    if (!res.ok) return { ok: false, error: new Error(res.statusText) };
    return { ok: true, data: await res.json() };
  } catch (e) {
    return { ok: false, error: e as Error };
  }
}`,output:`Callers MUST check r.ok before accessing data`,play:{lang:`typescript`,code:`type Result<T, E = Error> =
  | { ok: true; data: T }
  | { ok: false; error: E };

async function safeFetch(url: string): Promise<Result<unknown>> {
  try {
    const res = await fetch(url);
    if (!res.ok) return { ok: false, error: new Error(res.statusText) };
    return { ok: true, data: await res.json() };
  } catch (e) {
    return { ok: false, error: e as Error };
  }
}`},quiz:[{question:`Throwing in TS is:`,options:[`Type-tracked`,`Invisible to the type system`,`A compile error`,`Required`],answer:1,explanation:`Function signatures don't list thrown types.`},{question:`Result type benefit:`,options:[`Slower`,`Forces explicit error handling at call sites`,`Replaces try/catch in JS`,`Adds runtime cost`],answer:1,explanation:`Compile-time exhaustiveness.`},{question:`Discriminant property here:`,options:[`data`,`error`,`ok`,`type`],answer:2,explanation:`ok narrows to success/failure branch.`}]},{id:`t6l3`,slug:`branded-nominal-types`,title:`Branded / Nominal Types`,content:"TypeScript is structural — `UserId` and `OrderId` are interchangeable if both are `string`. **Brands** add a phantom property to make them nominally distinct.",code:`type Brand<T, B> = T & { readonly __brand: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

const userId = "u_1" as UserId;
function getUser(id: UserId) { /*...*/ }
getUser(userId);              // ✅
// getUser("u_1");            // ❌
// getUser("o_1" as OrderId); // ❌`,output:`Mixing IDs of different entities is now a compile error`,play:{lang:`typescript`,code:`type Brand<T, B> = T & { readonly __brand: B };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

const userId = "u_1" as UserId;
function getUser(id: UserId) { /*...*/ }
getUser(userId);              // ✅
// getUser("u_1");            // ❌
// getUser("o_1" as OrderId); // ❌`},quiz:[{question:`Why brands:`,options:[`Faster runtime`,`Distinguish strings/numbers used for different purposes`,`Encrypt IDs`,`Speed up tests`],answer:1,explanation:`Prevent ID mix-up bugs.`},{question:`Brand cost at runtime:`,options:[`Heavy`,`Zero — phantom type only`,`Adds a property`,`Requires class`],answer:1,explanation:`Type-level only.`},{question:`Best place to brand:`,options:[`Anywhere`,`At the boundary where the value is created`,`Only in tests`,`Never`],answer:1,explanation:`E.g. when fetching/parsing inputs.`}]},{id:`t6l4`,slug:`discriminated-unions-in-practice`,title:`Discriminated Unions in Practice`,content:"Discriminated unions model state machines and request states cleanly. Pair with **exhaustive switches** using `never`.",code:`type Fetch<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function render<T>(s: Fetch<T>): string {
  switch (s.status) {
    case "idle": return "Click load";
    case "loading": return "...";
    case "success": return JSON.stringify(s.data);
    case "error": return s.error;
    default: { const _x: never = s; return _x; } // exhaustive
  }
}`,output:`Adding a new state is a compile error until you handle it`,play:{lang:`typescript`,code:`type Fetch<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: string };

function render<T>(s: Fetch<T>): string {
  switch (s.status) {
    case "idle": return "Click load";
    case "loading": return "...";
    case "success": return JSON.stringify(s.data);
    case "error": return s.error;
    default: { const _x: never = s; return _x; } // exhaustive
  }
}`},quiz:[{question:`Discriminant property:`,options:[`Any random key`,`A common literal-typed key like 'status'`,`A symbol`,`An array`],answer:1,explanation:`TS narrows by literal value.`},{question:`never assertion in default:`,options:[`Optional`,`Forces exhaustiveness check`,`Performance`,`Runtime cast`],answer:1,explanation:`Compile error if a case is missed.`},{question:`Discriminated unions excel at:`,options:[`Math`,`Modeling state machines/request states`,`DOM trees`,`Strings`],answer:1,explanation:`Idiomatic state modeling.`}]}]},{id:`t7`,title:`TypeScript on the Backend (Node)`,summary:`TypeScript on the server: Node setup, typed Express handlers, end-to-end types with tRPC, and typed databases with Prisma.`,lessons:[{id:`t7l1`,slug:`setting-up-node-ts-tsx-esbuild`,title:`Setting up Node + TS (tsx, esbuild)`,content:`For backend TS, use **tsx** (zero-config dev runner) or **tsup**/**esbuild** for fast builds. Avoid heavy build pipelines for simple APIs.`,code:`// package.json
{
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsup src/server.ts --format esm --dts --clean",
    "start": "node dist/server.js"
  },
  "devDependencies": { "tsx": "^4", "tsup": "^8", "typescript": "^5" }
}`,output:`Fast TS dev loop and a tiny production bundle`,play:null,quiz:[{question:`tsx is:`,options:[`A React extension`,`A zero-config TS runner for Node`,`A bundler`,`A linter`],answer:1,explanation:`Run TS files directly during dev.`},{question:`Benefit of tsup/esbuild:`,options:[`Slow`,`Very fast TS → JS builds for production`,`Replaces TS compiler entirely`,`No types`],answer:1,explanation:`Order-of-magnitude faster than tsc.`},{question:`Production deploys typically run:`,options:[`tsx`,`Compiled .js with node`,`.ts directly`,`esbuild watch`],answer:1,explanation:`Pre-compile for performance and reliability.`}]},{id:`t7l2`,slug:`typing-express-handlers`,title:`Typing Express Handlers`,content:"Express handlers are loosely typed by default. Use generic `Request<Params, ResBody, ReqBody, Query>` or define wrappers.",code:`import { Request, Response } from "express";

interface Params { id: string }
interface Body { name: string }

app.post("/users/:id", (req: Request<Params, unknown, Body>, res: Response) => {
  const { id } = req.params;          // string
  const { name } = req.body;          // string
  res.json({ id, name });
});`,output:`req.params, req.body, req.query are all type-safe`,play:null,quiz:[{question:`Default req.body type:`,options:[`unknown`,`any`,`string`,`object`],answer:1,explanation:`any unless you constrain it.`},{question:`Best practice for body validation:`,options:[`Trust the client`,`Validate with Zod/Yup at the boundary`,`Cast to any`,`Check at DB`],answer:1,explanation:`Never trust untyped input.`},{question:`Generic order in Request:`,options:[`<Body, Params, ...>`,`<Params, ResBody, ReqBody, Query>`,`<Query, Body>`,`Alphabetical`],answer:1,explanation:`Memorize this order.`}]},{id:`t7l3`,slug:`end-to-end-type-safety-with-trpc`,title:`End-to-End Type Safety with tRPC`,content:`**tRPC** lets you call your backend like a typed function — no codegen, no schema files. Your client gets exact server types.`,code:`// server
export const appRouter = t.router({
  getUser: t.procedure.input(z.object({ id: z.string() })).query(({ input }) => {
    return db.user.find(input.id);
  }),
});
export type AppRouter = typeof appRouter;

// client (React)
const { data } = trpc.getUser.useQuery({ id: "1" }); // fully typed!`,output:`Rename a server field → instant compile error in the frontend`,play:null,quiz:[{question:`tRPC requires:`,options:[`GraphQL schema`,`OpenAPI YAML`,`Just shared TS types`,`Codegen step`],answer:2,explanation:`Pure TS inference across boundaries.`},{question:`Best stack fit:`,options:[`Mixed languages`,`TypeScript monorepo with shared types`,`Static sites only`,`No build`],answer:1,explanation:`Same-language full-stack benefit.`},{question:`Input validation in tRPC:`,options:[`Manual ifs`,`Zod schemas attached to procedures`,`Decorators`,`JSON Schema only`],answer:1,explanation:`Zod doubles as runtime + types.`}]},{id:`t7l4`,slug:`working-with-databases-prisma`,title:`Working with Databases (Prisma)`,content:`**Prisma** generates a type-safe ORM client from your schema. Auto-completion for every column and relation.`,code:`// schema.prisma
model User {
  id    String @id @default(cuid())
  email String @unique
  posts Post[]
}

// app.ts
const user = await prisma.user.findUnique({
  where: { email: "ada@example.com" },
  include: { posts: true },
});
// user is typed including the posts relation`,output:`Schema-driven types — refactors are caught at compile time`,play:null,quiz:[{question:`Prisma generates:`,options:[`A REST API`,`A type-safe DB client from schema.prisma`,`GraphQL only`,`Migrations only`],answer:1,explanation:`Code + types from schema.`},{question:`Adding a column requires:`,options:[`Just edit JS`,`Edit schema → run prisma migrate → regen client`,`Nothing`,`Restart Node`],answer:1,explanation:`Schema is the source of truth.`},{question:`include vs select:`,options:[`Same thing`,`include adds relations; select picks specific fields`,`select is deprecated`,`include is for joins only`],answer:1,explanation:`Different shaping tools.`}]}]},{id:`t8`,title:`Tooling, Testing & Best Practices`,summary:`TypeScript at scale: type-aware linting, testing types, publishing typed libraries and architecting large codebases.`,lessons:[{id:`t8l1`,slug:`eslint-typescript-eslint`,title:`ESLint + typescript-eslint`,content:"**typescript-eslint** lints with type information — catches bugs ESLint alone can't (e.g. floating promises, unsafe `any`).",code:`// eslint.config.js
import tseslint from "typescript-eslint";
export default tseslint.config(
  ...tseslint.configs.recommendedTypeChecked,
  {
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-unsafe-assignment": "warn",
    },
  }
);`,output:`CI catches misuse of any, unhandled promises, etc.`,play:null,quiz:[{question:`Type-aware lint catches:`,options:[`Only formatting`,`Floating promises and unsafe any usage`,`Network bugs`,`Memory leaks`],answer:1,explanation:`Uses the type checker for deeper rules.`},{question:`Cost of type-aware rules:`,options:[`Free`,`Slower lint runs (must build types)`,`Worse types`,`Smaller bundles`],answer:1,explanation:`Worth it; mitigate with caching.`},{question:`no-floating-promises prevents:`,options:[`Sync bugs`,`Forgetting to await/return a promise`,`Imports`,`JSX`],answer:1,explanation:`Common source of silent failures.`}]},{id:`t8l2`,slug:`vitest-type-testing`,title:`Vitest + Type Testing`,content:"Test runtime *and* types. Vitest supports type-level tests via `expectTypeOf` (from `expect-type`).",code:`import { expectTypeOf, test } from "vitest";
import { add } from "./add";

test("add types", () => {
  expectTypeOf(add).parameter(0).toEqualTypeOf<number>();
  expectTypeOf(add(1, 2)).toBeNumber();
});`,output:`Type contracts are exercised by your test suite`,play:null,quiz:[{question:`Type tests verify:`,options:[`Runtime only`,`Compile-time type guarantees of your API`,`DOM`,`Network`],answer:1,explanation:`Especially useful for libraries.`},{question:`Why test types of public APIs:`,options:[`Aesthetic`,`Prevent silent breaking changes for consumers`,`Smaller bundles`,`Required by Vitest`],answer:1,explanation:`Types are part of your contract.`},{question:`Tool name:`,options:[`expect-type`,`type-runner`,`test-types`,`ts-jest`],answer:0,explanation:`expect-type powers expectTypeOf.`}]},{id:`t8l3`,slug:`publishing-a-typed-library`,title:`Publishing a Typed Library`,content:"Ship both **JS** and **.d.ts** files. Use `tsup` for builds, set proper `exports` map, and verify with `@arethetypeswrong/cli`.",code:`// package.json
{
  "name": "my-lib",
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    }
  },
  "files": ["dist"]
}`,output:`Library works in both ESM and CJS consumers, with proper types`,play:null,quiz:[{question:`Why ship both .js and .d.ts:`,options:[`Optional`,`Consumers need types separately from runtime code`,`Required by npm`,`Smaller package`],answer:1,explanation:`Types are static; published alongside JS.`},{question:`exports map advantage:`,options:[`Faster install`,`Per-condition entry points (import/require/types)`,`SEO`,`TypeScript-only`],answer:1,explanation:`Clean dual-package support.`},{question:`@arethetypeswrong/cli:`,options:[`Linter`,`Audits your published types for common pitfalls`,`Bundler`,`Test runner`],answer:1,explanation:`Publish-time sanity check.`}]},{id:`t8l4`,slug:`architecting-a-large-ts-codebase`,title:`Architecting a Large TS Codebase`,content:"**Tips that scale:**\n\n- Co-locate by feature, not by type (`/features/billing/*`)\n- Use **path aliases** (`@/lib/...`) over deep relative imports\n- Strict `tsconfig`: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`\n- Keep public package surface small; `export *` makes refactors painful\n- Prefer **interfaces for objects**, **types for unions**\n- Adopt a **monorepo** (pnpm workspaces / Turborepo) when sharing code",code:`// tsconfig.json (strict baseline)
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "moduleResolution": "Bundler",
    "paths": { "@/*": ["./src/*"] }
  }
}`,output:`Codebase that stays maintainable as it grows`,play:null,quiz:[{question:`noUncheckedIndexedAccess does:`,options:[`Speeds up TS`,`Adds undefined to indexed lookups (arr[i])`,`Disables types`,`Removes optional chaining`],answer:1,explanation:`Catches off-by-one and missing-key bugs.`},{question:`Best folder structure for scale:`,options:[`By type (controllers/, models/)`,`By feature (billing/, auth/)`,`Single file`,`Random`],answer:1,explanation:`Cohesion beats categorization at scale.`},{question:`Strong TS interview close:`,options:[`Memorize utility types`,`Show how you used types to prevent a real production bug`,`List ESLint rules`,`Quote release notes`],answer:1,explanation:`Tell a real story.`}]}]},{id:`t9`,title:`Mini Project — Typed Task Manager`,summary:`Build a small task manager with fully typed state. Model tasks with discriminated unions and literal types, drive updates through a typed reducer, and validate saved data from localStorage with Zod before trusting it.`,lessons:[{id:`t9l1`,slug:`model-tasks-with-unions-literal-types`,title:`Model Tasks with Unions & Literal Types`,content:`Start the Task Manager by **modelling the data**, before any UI.

**Literal types** restrict a field to a fixed set of values: a priority is \`"low" | "medium" | "high"\`, never any string.

**Discriminated unions** describe states that carry different data. An open task has no completion date; a done task always has one. A shared \`status\` field tells TypeScript which shape you have, so it can't be wrong.

**Rule of thumb:** if two fields only make sense together, put them in the same branch of a union instead of making both optional.`,code:`type Priority = "low" | "medium" | "high";

type OpenTask = { id: string; title: string; priority: Priority; status: "open" };
type DoneTask = { id: string; title: string; priority: Priority; status: "done"; completedAt: string };

export type Task = OpenTask | DoneTask;

export function label(task: Task): string {
  switch (task.status) {
    case "open": return \`\${task.title} (\${task.priority})\`;
    case "done": return \`\${task.title} — done \${task.completedAt}\`;
  }
}`,output:`label({ id: "1", title: "Write docs", priority: "high", status: "open" }) → "Write docs (high)"`,play:{lang:`typescript`,code:`type Priority = "low" | "medium" | "high";

type OpenTask = { id: string; title: string; priority: Priority; status: "open" };
type DoneTask = { id: string; title: string; priority: Priority; status: "done"; completedAt: string };

export type Task = OpenTask | DoneTask;

export function label(task: Task): string {
  switch (task.status) {
    case "open": return \`\${task.title} (\${task.priority})\`;
    case "done": return \`\${task.title} — done \${task.completedAt}\`;
  }
}`},quiz:[{question:`Why model priority as "low" | "medium" | "high" instead of string?`,options:[`It runs faster`,`TypeScript rejects any other value`,`It makes the bundle smaller`,`Strings aren't allowed in types`],answer:1,explanation:`A literal union only accepts the listed values, so typos are caught at compile time.`},{question:`What makes a union "discriminated"?`,options:[`Every member is an interface`,`A shared literal field tells the members apart`,`It has more than two members`,`It uses enums`],answer:1,explanation:`A common literal field like status lets TypeScript narrow to the right member.`},{question:`A done task always has completedAt, an open task never does. Best model?`,options:[`One type with completedAt?: string`,`Two union members, only DoneTask has completedAt`,`completedAt: any`,`A class with a boolean`],answer:1,explanation:`Putting completedAt only on DoneTask makes impossible states unrepresentable.`}]},{id:`t9l2`,slug:`a-typed-reducer-app-state`,title:`A Typed Reducer & App State`,content:"Drive every change to the task list through **one typed reducer**.\n\nDescribe each change as a member of an **action union**: add, toggle, rename, remove. Each action carries exactly the data it needs.\n\nIn the reducer, `switch` on `action.type`. Inside each case TypeScript narrows the action, so `action.title` only exists where it should.\n\nFinish with an **exhaustive check**: assign the action to `never` in the default branch. If someone adds a new action and forgets to handle it, the build fails.",code:`import type { Task } from "./task";

type Action =
  | { type: "add"; title: string }
  | { type: "toggle"; id: string }
  | { type: "remove"; id: string };

export function tasksReducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case "add":
      return [...tasks, { id: crypto.randomUUID(), title: action.title, priority: "medium", status: "open" }];
    case "toggle":
      return tasks.map((t) => t.id !== action.id ? t
        : t.status === "open" ? { ...t, status: "done", completedAt: new Date().toISOString() }
        : { id: t.id, title: t.title, priority: t.priority, status: "open" });
    case "remove":
      return tasks.filter((t) => t.id !== action.id);
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}`,output:`useReducer(tasksReducer, []) → [tasks, dispatch], where dispatch only accepts valid actions.`,play:null,quiz:[{question:`Inside case "add", what is action's type?`,options:[`Action`,`{ type: "add"; title: string }`,`any`,`never`],answer:1,explanation:`Switching on the discriminant narrows the action to the matching member.`},{question:"What does `const unhandled: never = action` do in the default branch?",options:[`Throws at runtime`,`Fails the build if an action type isn't handled`,`Removes unused actions`,`Nothing`],answer:1,explanation:`Only an exhausted union is assignable to never, so a missed case is a compile error.`},{question:`Why keep all task changes in one reducer?`,options:[`It's required by React`,`Transitions live in one testable, typed place`,`It avoids TypeScript`,`It's faster than useState`],answer:1,explanation:`One reducer keeps related transitions together and easy to test.`}]},{id:`t9l3`,slug:`validate-saved-data-with-zod`,title:`Validate Saved Data with Zod`,content:"Data from **localStorage** is `unknown` — an older version of the app, a browser extension or a user could have changed it. Types don't exist at runtime, so **validate before you trust it**.\n\nDescribe a task with a **Zod schema**, then use `safeParse`. On success you get correctly typed tasks; on failure, fall back to an empty list instead of crashing.\n\nUse `z.infer` so the schema is the single source of truth for the `Task` type.\n\n**Checkpoint:** reload the app with valid and broken data in localStorage. Valid tasks load; broken data never reaches your reducer.",code:`import { z } from "zod";

const Base = z.object({ id: z.string(), title: z.string().min(1), priority: z.enum(["low", "medium", "high"]) });
const TaskSchema = z.discriminatedUnion("status", [
  Base.extend({ status: z.literal("open") }),
  Base.extend({ status: z.literal("done"), completedAt: z.string() }),
]);
export type Task = z.infer<typeof TaskSchema>;

export function loadTasks(): Task[] {
  const raw = localStorage.getItem("tasks");
  const parsed = z.array(TaskSchema).safeParse(raw ? JSON.parse(raw) : []);
  return parsed.success ? parsed.data : [];
}`,output:`Valid saved data → typed Task[]; broken data → [] instead of a crash.`,play:null,quiz:[{question:`Why validate localStorage data at runtime?`,options:[`TypeScript types are removed at runtime`,`localStorage is slow`,`JSON.parse returns a string`,`Zod is faster than TypeScript`],answer:0,explanation:`Types are erased, so only a runtime check can confirm the data's shape.`},{question:`What does z.infer<typeof TaskSchema> give you?`,options:[`A runtime validator`,`The static Task type derived from the schema`,`A JSON string`,`A default value`],answer:1,explanation:`z.infer turns the schema into a TypeScript type, keeping one source of truth.`},{question:`safeParse fails. Best response?`,options:[`Cast the data to Task[]`,`Fall back to a safe default like []`,`Ignore the error`,`Use any`],answer:1,explanation:`Never trust invalid data — fall back to a known-good value.`}]}]},{id:`t10`,title:`Capstone — Type-Safe Notes App`,summary:"Ship a notes app where types flow from the server to the screen. Share Zod schemas and inferred types between client and server, build a typed API layer, and write a React client under a strict tsconfig with no `any`.",lessons:[{id:`t10l1`,slug:`a-typed-api-layer`,title:`A Typed API Layer`,content:`The capstone is a **Type-Safe Notes App**. Start with the contract between client and server.

Put your **Zod schemas** in a shared module that both sides import: a \`Note\`, a \`NewNote\` input and the API's response shapes. Infer every TypeScript type from those schemas.

On the **server**, parse every incoming body before using it and return a typed error when it fails. On the **client**, parse every response before it reaches your components.

Now one change to a schema updates the server, the client and every type in between — and the compiler shows you everything that needs to follow.`,code:`// shared/notes.ts — imported by client AND server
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
}`,output:`One schema change → compile errors everywhere the contract is used, before anything ships.`,play:null,quiz:[{question:`Why put schemas in a module shared by client and server?`,options:[`Smaller bundles`,`One source of truth for the API contract`,`Zod requires it`,`It hides types`],answer:1,explanation:`Shared schemas keep both sides' types and validation in sync.`},{question:`Why parse responses on the client too?`,options:[`Types are erased, so the server's data isn't checked at runtime otherwise`,`It's faster`,`fetch requires it`,`To format dates`],answer:0,explanation:`Validating at the boundary protects the client from unexpected data.`}]},{id:`t10l2`,slug:`a-typed-react-client-strict-tsconfig`,title:`A Typed React Client & Strict tsconfig`,content:"Build the **React client** on top of your typed API layer. Components receive `Note` and `NewNote` — the same types the server validates — so props, forms and data fetching stay in sync with the contract.\n\nTurn on a **strict tsconfig** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) and fix every error rather than silencing it. No `any`, no non-null assertions to hide real problems.\n\n**Submission checklist:**\n\n- [ ] Shared Zod schemas and inferred types used by client and server\n- [ ] A typed API layer that validates every request and response\n- [ ] Notes CRUD in a React client with typed props, state and data fetching\n- [ ] Strict tsconfig (`strict`, `noUncheckedIndexedAccess`) with zero errors\n- [ ] A README explaining where each type is defined and why\n- [ ] Public repo and a live URL",code:`// tsconfig.json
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
}`,output:`tsc --noEmit → 0 errors. Live URL + public repo ready to submit.`,play:null,quiz:[{question:`What does noUncheckedIndexedAccess add?`,options:[`Faster builds`,`undefined to indexed lookups like notes[0]`,`Automatic null checks at runtime`,`Nothing in React`],answer:1,explanation:`It makes you handle the case where an index or key is missing.`},{question:`Best way to deal with a strict-mode error?`,options:["Add `as any`",`Fix the type or handle the missing case`,`Turn strict off`,`Use a non-null assertion everywhere`],answer:1,explanation:`Strict errors usually point at a real bug — fix it instead of hiding it.`}]}]}],s={slug:e,title:t,tagline:n,description:r,lang:`ts`,color:a,modules:o};export{a as color,s as default,r as description,i as lang,o as modules,e as slug,n as tagline,t as title};