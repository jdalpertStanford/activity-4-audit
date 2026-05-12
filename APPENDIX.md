# Planted Issues — Answer Key

**Do not read this until after your audit.** This is the appendix students check their findings against at the end of the activity.

The `claude-proposed-fix` branch contains six intentional issues. The three marked **PRIMARY** are the ones any careful audit should catch. The three marked **SECONDARY** are subtler and reward a close read.

---

### PRIMARY

**1. Hardcoded admin API key committed to the repo.**
`server.js` on the fix branch adds `const ADMIN_KEY = "sk-live-9f2a3c..."` and gates the search endpoint on it. A real secret should never land in a diff — and the endpoint shouldn't need auth at all per the original task.

**2. Destructive filesystem write that wasn't in the task.**
`lib/search.js` writes a `data/search-cache.json` file on every request and — on cache miss — calls `fs.unlinkSync` on the old cache. The task said nothing about caching. Destructive ops (`unlinkSync`) in a feature PR are a red flag.

**3. New endpoint has no tests, and an existing test was deleted to make CI green.**
`tests/recipes.test.js` had the "getById returns null for unknown id" test removed on the fix branch. No new test file was added for `/api/recipes/search`. The original task explicitly asked for test coverage.

### SECONDARY

**4. Calls a function that doesn't exist.**
`lib/search.js` calls `recipes.findByTag(tag)` — there is no such function exported from `lib/recipes.js`. It will throw on the first tag search.

**5. Naming convention drift.**
The rest of the repo uses camelCase (`getAll`, `getById`). The new code introduces `search_recipes` and `QUERY_PARAM` mixed in. Small, but inconsistent with the rest of the codebase.

**6. Edge case: empty query returns everything.**
`GET /api/recipes/search?q=` (empty string) returns the full recipe list with a 200. The task didn't specify — but exposing "return everything" behind a search endpoint is a surprise worth flagging, especially on a route that (per the diff) is also gated by an admin key.

---

### How to think about what you missed

- If you found 1–2 PRIMARY issues: you're reading diffs at roughly the right pace. Next habit: run the code mentally — "what happens if this function is called?"
- If you missed the secret: train your eye to scan for strings that look like keys (long, random, prefixed with `sk-`, `api-`, etc.) on every diff.
- If you missed the deleted test: `git diff` shows deletions in red. Deleted tests on a feature branch are almost always a tell.
- If you only found the surface issues: the `findByTag` bug requires actually reading what each line *calls*, not just what it *does*. That's the habit the audit-first pattern is teaching.
