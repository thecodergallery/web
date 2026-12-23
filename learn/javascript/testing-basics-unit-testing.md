# Testing Basics: Unit Testing

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/testing-basics-unit-testing

**Testing** is writing code to check that your other code works correctly. It's like a safety net — it catches bugs before your users do! 🧪

**Types of tests:**
- **Unit tests** — test individual functions/components in isolation
- **Integration tests** — test multiple parts working together
- **End-to-end (E2E)** — test the full user flow in a browser

**Unit testing principles:**
- Test ONE thing per test
- Tests should be independent (order doesn't matter)
- Use descriptive test names: "should return X when given Y"
- Follow **AAA pattern**: Arrange, Act, Assert

**Popular JS testing tools:**
- **Vitest** — fast, Vite-native (what we use here!)
- **Jest** — most popular, by Facebook
- **Mocha** — flexible, been around forever

**What to test:**
- Pure functions (easiest!)
- Edge cases (empty inputs, nulls, huge numbers)
- Error handling
- Business logic

## Example

```js
// === Writing Tests (Vitest/Jest syntax) ===

// The function we're testing
function calculateDiscount(price, type) {
  if (price < 0) throw new Error("Price cannot be negative");
  if (type === "VIP") return price * 0.8;     // 20% off
  if (type === "Member") return price * 0.9;  // 10% off
  if (type === "Student") return price * 0.85; // 15% off
  return price; // No discount
}

// Tests! (describe → group, it/test → individual test)
// describe("calculateDiscount", () => {
//
//   it("should apply 20% discount for VIP", () => {
//     expect(calculateDiscount(100, "VIP")).toBe(80);
//   });
//
//   it("should apply 10% discount for Member", () => {
//     expect(calculateDiscount(100, "Member")).toBe(90);
//   });
//
//   it("should return full price for unknown type", () => {
//     expect(calculateDiscount(100, "Unknown")).toBe(100);
//   });
//
//   it("should throw for negative prices", () => {
//     expect(() => calculateDiscount(-10, "VIP")).toThrow();
//   });
//
//   it("should handle zero price", () => {
//     expect(calculateDiscount(0, "VIP")).toBe(0);
//   });
// });

// Let's run these manually to demonstrate!
console.log("=== Manual Test Suite ===\n");

function assertEqual(actual, expected, testName) {
  const passed = actual === expected;
  console.log(`${passed ? "✅" : "❌"} ${testName}`);
  if (!passed) console.log(`   Expected: ${expected}, Got: ${actual}`);
  return passed;
}

function assertThrows(fn, testName) {
  try {
    fn();
    console.log(`❌ ${testName} (no error thrown)`);
    return false;
  } catch {
    console.log(`✅ ${testName}`);
    return true;
  }
}

// Run tests
let passed = 0;
let total = 0;

total++; if (assertEqual(calculateDiscount(100, "VIP"), 80, "VIP gets 20% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Member"), 90, "Member gets 10% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Student"), 85, "Student gets 15% off")) passed++;
total++; if (assertEqual(calculateDiscount(100, "Guest"), 100, "Guest gets no discount")) passed++;
total++; if (assertEqual(calculateDiscount(0, "VIP"), 0, "Zero price stays zero")) passed++;
total++; if (assertThrows(() => calculateDiscount(-10, "VIP"), "Negative price throws error")) passed++;

console.log(`\n📊 Results: ${passed}/${total} tests passed`);
console.log(passed === total ? "🎉 All tests pass!" : "⚠️ Some tests failed!");

// Testing best practices
console.log("\n💡 Testing tips:");
console.log("  • Test behavior, not implementation");
console.log("  • Write tests BEFORE fixing bugs");
console.log("  • Keep tests fast and independent");
console.log("  • Aim for 80%+ code coverage");
```

Output:

```
=== Manual Test Suite ===

✅ VIP gets 20% off
✅ Member gets 10% off
✅ Student gets 15% off
✅ Guest gets no discount
✅ Zero price stays zero
✅ Negative price throws error

📊 Results: 6/6 tests passed
🎉 All tests pass!

💡 Testing tips:
  • Test behavior, not implementation
  • Write tests BEFORE fixing bugs
  • Keep tests fast and independent
  • Aim for 80%+ code coverage
```
