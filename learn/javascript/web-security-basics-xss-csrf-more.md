# Web Security Basics: XSS, CSRF & More

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/web-security-basics-xss-csrf-more

Security isn't optional — it's a responsibility. One vulnerability can expose all your users' data. Let's learn the attacks and how to prevent them! 🛡️

**XSS (Cross-Site Scripting)** — Injecting malicious JavaScript into a page.
- **Stored XSS** — malicious script saved in database, served to all users
- **Reflected XSS** — malicious script in URL/form, reflected back
- **DOM XSS** — malicious script manipulates the DOM directly

**Prevention:**
- Never use `innerHTML` with user input
- Use `textContent` instead
- Sanitize/escape HTML entities
- Use Content Security Policy (CSP) headers

**CSRF (Cross-Site Request Forgery)** — Tricking users into making unwanted requests.

**Other threats:**
- **Clickjacking** — invisible iframe tricks
- **Open Redirects** — redirecting to malicious sites
- **SQL Injection** — (server-side, but good to know)

**Golden rule:** Never trust user input. Ever. Validate and sanitize everything! 🔒

## Example

```js
// === XSS Prevention ===

// ❌ DANGEROUS: innerHTML with user input
function dangerousRender(userInput) {
  // document.getElementById("output").innerHTML = userInput;
  // If userInput = "<script>stealCookies()</script>" → XSS! 💀
  console.log("❌ NEVER do: innerHTML =", userInput);
}
dangerousRender('<img onerror="alert(1)" src="x">');

// ✅ SAFE: textContent (renders as plain text)
function safeRender(userInput) {
  // document.getElementById("output").textContent = userInput;
  console.log("✅ Safe: textContent =", userInput);
}
safeRender('<script>alert("hacked")</script>');
// Displays as text, doesn't execute!

// HTML Sanitization function
function sanitizeHTML(str) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return str.replace(/[&<>"']/g, (char) => map[char]);
}

const malicious = '<script>alert("xss")</script>';
console.log("\nSanitized:", sanitizeHTML(malicious));
// &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

// === Input Validation ===
function validateInput(input) {
  const errors = [];

  // Check for script tags
  if (/<script/i.test(input)) errors.push("Script tags not allowed");

  // Check for event handlers
  if (/on\w+=/i.test(input)) errors.push("Event handlers not allowed");

  // Check length
  if (input.length > 500) errors.push("Input too long");

  return { valid: errors.length === 0, errors };
}

console.log("\nValidation:", validateInput('<img onerror="hack()">'));
console.log("Validation:", validateInput("Hello, I am Alex!"));

// === Secure Practices ===
// 1. Use HTTPOnly cookies (can't be accessed by JS)
// 2. Use HTTPS always
// 3. Validate on BOTH client AND server
// 4. Use Content Security Policy headers
// 5. Never store sensitive data in localStorage

// CSP Header example (set by server):
// Content-Security-Policy: default-src 'self'; script-src 'self'

console.log("\n🛡️ Security checklist:");
console.log("  ✅ Sanitize all user input");
console.log("  ✅ Use textContent over innerHTML");
console.log("  ✅ Validate on client AND server");
console.log("  ✅ Use HTTPS");
console.log("  ✅ Set CSP headers");
```

Output:

```
❌ NEVER do: innerHTML = <img onerror="alert(1)" src="x">
✅ Safe: textContent = <script>alert("hacked")</script>

Sanitized: &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;

Validation: { valid: false, errors: ["Event handlers not allowed"] }
Validation: { valid: true, errors: [] }

🛡️ Security checklist:
  ✅ Sanitize all user input
  ✅ Use textContent over innerHTML
  ✅ Validate on client AND server
  ✅ Use HTTPS
  ✅ Set CSP headers
```
