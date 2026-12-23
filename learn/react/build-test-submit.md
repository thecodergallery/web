# Build, Test & Submit

A free React lesson from CoderGallery: https://codergallery.com/learn/react/build-test-submit

**Submission checklist** (your capstone is graded against this):

- [ ] Live deployed URL
- [ ] Public GitHub repo with README, screenshots, and architecture notes
- [ ] Auth (email or OAuth) with a profile page
- [ ] Notes CRUD with optimistic updates and undo
- [ ] Search with debounced input and keyboard navigation
- [ ] Offline support via a service worker or PWA shell
- [ ] Playwright smoke test that signs up, creates a note, edits, deletes
- [ ] Lighthouse report screenshot in the repo

When all boxes are ticked, submit the live URL + repo link + Lighthouse screenshot from your Profile page. A reviewer will read your ADRs, click through the live URL, run your Playwright suite, and either approve or send feedback within 7 days.

## Example

```jsx
# Final checks before submitting
npm ci
npm run lint
npm run test -- --run
npm run e2e         # Playwright
npm run build
npx lhci autorun    # Lighthouse all 4 categories ≥ 90
```

Output:

```
Capstone submitted, reviewed, approved → certificate unlocked.
```
