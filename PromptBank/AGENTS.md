# Repository Guidelines

## Project Structure & Module Organization
- `main.html` drives the single-page interface; update ARIA labels and the skip link whenever you adjust markup.
- `scripts.js` handles chip filters, search, and the modal; keep modules small and never mutate the global `PROMPTS` array.
- `data.js` holds the curated `PROMPTS` dataset; keep category keys consistent and retain shared fields (`title`, `desc`, `tags`, etc.).
- `style.css` centralizes theming with CSS custom properties; extend utilities instead of duplicating selectors or hard-coding colors.
- `src/` stores brand assets and color references; coordinate filename changes with the references in `main.html`.

## Build, Test, and Development Commands
- `python3 -m http.server 5173` — quick static server from the repository root for local browsing.
- `node --check data.js` — syntax check after editing the prompt bank; fails fast on unclosed template literals.
- `npx prettier --check "main.html" "scripts.js" "style.css" "data.js"` — keeps formatting consistent before committing.

## Coding Style & Naming Conventions
- Use 2-space indentation, semicolons, and double quotes to align with the existing codebase.
- Keep functions and variables in `camelCase`; reserve SCREAMING_SNAKE_CASE for shared constants like `PROMPTS`.
- In CSS, extend the current token-style custom properties and utility classes instead of introducing hard-coded values.
- Keep prompt descriptions concise and wrap template literals around 100 characters for readability.

## Testing Guidelines
- After each change, refresh the local server in Chrome and Firefox (or Edge) and verify chip filters, search, shuffle, modal interactions, and keyboard focus traps.
- Run Lighthouse (Chrome DevTools) for Accessibility and Best Practices scores ≥ 95; resolve regressions before merging.
- Check the browser console for warnings, especially around missing assets or `fetch` failures when adjusting file paths.

## Commit & Pull Request Guidelines
- Follow the existing imperative-style commit subjects (e.g., `Refactor card modal focus trap`) and keep them ≤ 72 characters without a trailing period.
- Reference related issues or Trello cards in the commit body; summarize manual QA steps in pull request descriptions.
- Include before/after screenshots or short clips when UI or styling changes; note any accessibility or performance impacts discovered during testing.

## Content Editing Tips
- When adding prompts, mirror the existing object structure, keep attachment names human-readable, and confirm category labels match the four supported filters.
- Validate that every prompt opens cleanly in ChatGPT by spot-testing the “Send to ChatGPT” button after data updates.
