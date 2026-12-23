# ESLint + typescript-eslint

A free TypeScript lesson from CoderGallery: https://codergallery.com/learn/typescript/eslint-typescript-eslint

**typescript-eslint** lints with type information — catches bugs ESLint alone can't (e.g. floating promises, unsafe `any`).

## Example

```ts
// eslint.config.js
import tseslint from "typescript-eslint";
export default tseslint.config(
  ...tseslint.configs.recommendedTypeChecked,
  {
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-unsafe-assignment": "warn",
    },
  }
);
```

Output:

```
CI catches misuse of any, unhandled promises, etc.
```
