# Try, Catch, Finally

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/try-catch-finally

Errors happen. Good code doesn't prevent ALL errors — it **handles them gracefully**. 🛡️

**try/catch/finally:**
```
try {
  // risky code
} catch (error) {
  // handle the error
} finally {
  // always runs (cleanup)
}
```

**Think of it like this:**
- **try** = "Attempt this dangerous stunt" 🎪
- **catch** = "If you fall, here's the safety net" 🥅
- **finally** = "Either way, clean up the arena" 🧹

**When to use try/catch:**
- Parsing JSON
- Accessing APIs
- User input processing
- File operations
- Any code that MIGHT fail

**Don't overuse it:** Only wrap code that can actually throw. Wrapping everything in try/catch is an antipattern.

## Example

```js
// Basic try/catch
try {
  const data = JSON.parse('{"name": "Alex"}');
  console.log("Parsed:", data.name);
} catch (error) {
  console.log("Parse error:", error.message);
}

// Catching a real error
try {
  const result = JSON.parse("not valid json!");
} catch (error) {
  console.log("❌ Error:", error.message);
  console.log("Error type:", error.name); // SyntaxError
}

// Finally — always runs
function fetchData() {
  console.log("\n--- Fetch simulation ---");
  try {
    console.log("⏳ Loading...");
    // Simulate an error
    throw new Error("Network timeout");
    console.log("This never runs");
  } catch (error) {
    console.log("❌ Caught:", error.message);
  } finally {
    console.log("🧹 Cleaning up (always runs!)");
  }
}
fetchData();

// Real-world: Safe JSON parsing
function safeParseJSON(jsonString) {
  try {
    return { data: JSON.parse(jsonString), error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

console.log("\nValid:", safeParseJSON('{"ok": true}'));
console.log("Invalid:", safeParseJSON('broken'));

// Error types you'll encounter
// TypeError — wrong type: null.something
// ReferenceError — undefined variable
// SyntaxError — invalid code
// RangeError — number out of range
// URIError — bad URI handling
```

Output:

```
Parsed: Alex
❌ Error: Unexpected token 'o', "not valid json!" is not valid JSON
Error type: SyntaxError

--- Fetch simulation ---
⏳ Loading...
❌ Caught: Network timeout
🧹 Cleaning up (always runs!)

Valid: { data: { ok: true }, error: null }
Invalid: { data: null, error: "Unexpected token 'b'" }
```
