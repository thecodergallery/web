# End-to-End Tests with Playwright

A free React lesson from CoderGallery: https://codergallery.com/learn/react/end-to-end-tests-with-playwright

Unit tests check pieces; **E2E tests** check the whole app in a real browser. **Playwright** runs Chromium/Firefox/WebKit, ships with auto-wait, parallelism, and trace viewer.

## Example

```jsx
import { test, expect } from "@playwright/test";

test("user can sign up", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Password").fill("supersecret");
  await page.getByRole("button", { name: /create account/i }).click();
  await expect(page).toHaveURL("/dashboard");
});
```

Output:

```
Real browser confirms the full flow works end-to-end
```
