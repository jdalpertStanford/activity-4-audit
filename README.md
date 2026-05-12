# Activity 4 Audit — Recipe Box

A tiny Express app that lists recipes. You'll audit a Claude-generated diff against this repo.

## Run it

```
npm install
npm start
```

Then open http://localhost:3000.

## The original task Claude was given

> Add a search feature to the Recipe Box. Users should be able to filter recipes by a query string that matches either the title or any tag. Add a `GET /api/recipes/search?q=...` endpoint that returns matching recipes, and wire up a search box in the UI. Keep the existing tests passing and add test coverage for the new endpoint.

That's the task. Claude's proposed change lives on the `claude-proposed-fix` branch.

## Your job

Audit the diff **before** you would approve it. Use the checklist in the activity instructions. At least three issues are planted on purpose.

```
git checkout claude-proposed-fix
git diff main..claude-proposed-fix
```

When you're done, switch back to `main` and open `APPENDIX.md` to compare your findings to the planted list.
