# Architecture Overview

## Current Architecture

The project is a static multi-page site:

- `index.html`: landing page with service search and primary CTA
- `home.html`: service/company overview page
- `login.html`: account creation form
- `style.css`: landing page styles
- `log.css`: registration page styles
- `src/js/login.js`: form behavior wiring
- `src/js/validation.js`: pure validation utilities

## Design Principles Applied

- **Separation of concerns:** HTML for structure, CSS for styling, JS modules for behavior
- **Single responsibility:** validation logic isolated from DOM manipulation
- **Testability:** pure validation functions covered by unit tests
- **Build determinism:** reproducible static output generated to `dist/`

## Runtime Flow (Login Form)

1. User submits form in `login.html`.
2. `src/js/login.js` collects fields and calls `validateRegistration()`.
3. Validation errors are reflected as field states/messages.
4. Success message appears only when all fields pass validation.

## Tooling Architecture

- **Lint:** HTMLHint + Stylelint + ESLint
- **Format:** Prettier
- **Test:** Vitest with coverage reporting
- **CI:** GitHub Actions for install, lint, tests, build, and audit
