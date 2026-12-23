# Forms Handling

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/forms-handling

Forms are how users interact with your app — login forms, search bars, checkout pages. Handling them properly is crucial! 📋

**Getting form values:**
- `input.value` — text, number, email inputs
- `checkbox.checked` — boolean for checkboxes
- `select.value` — selected option value
- `new FormData(form)` — all values at once!

**Validation:**
- HTML5 attributes: `required`, `minlength`, `pattern`, `type="email"`
- JavaScript validation: custom checks before submission
- Real-time validation: check on `input` or `blur` events

**Best practices:**
- Always use `e.preventDefault()` on form submit
- Validate both client-side AND server-side
- Show clear error messages
- Disable submit button while processing

## Example

```js
// Complete form handling example
const form = document.querySelector("#signupForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Get values using FormData (cleanest way!)
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  console.log("Form data:", data);
  
  // Manual validation
  const errors = [];
  
  if (!data.username || data.username.length < 3) {
    errors.push("Username must be at least 3 characters");
  }
  
  if (!data.email || !data.email.includes("@")) {
    errors.push("Please enter a valid email");
  }
  
  if (!data.password || data.password.length < 8) {
    errors.push("Password must be at least 8 characters");
  }
  
  if (errors.length > 0) {
    console.log("❌ Errors:", errors);
    return;
  }
  
  console.log("✅ Form is valid! Submitting...");
});

// Real-time validation on input
const emailInput = document.querySelector("#email");
emailInput.addEventListener("blur", (e) => {
  const email = e.target.value;
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  if (!isValid && email) {
    e.target.style.borderColor = "red";
    console.log("Invalid email format");
  } else {
    e.target.style.borderColor = "green";
  }
});

// Dynamic form — show/hide fields
const roleSelect = document.querySelector("#role");
roleSelect.addEventListener("change", (e) => {
  const companyField = document.querySelector("#companyField");
  companyField.style.display = e.target.value === "business" ? "block" : "none";
});

console.log("Form handlers ready! 📋");
```

Output:

```
Form handlers ready! 📋
```
