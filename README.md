# goGreen

Production-ready modernization of a static cleaning-services website with professional engineering tooling.

## Features

- Modern multi-page static site (`index.html`, `home.html`, `login.html`)
- Glassmorphism-inspired landing page design with richer marketing content
- Consistent shared navbar across all pages
- Clear account access flow with separate Sign In and Create Account sections
- Client-side registration validation with real-time field feedback
- Linting for HTML, CSS, and JavaScript
- Automated formatting with Prettier
- Unit tests with coverage thresholds
- Deterministic build output in `dist/`
- CI workflow for quality and security checks

## Page Overview

- `index.html` - primary landing page with hero, stats, features, process, testimonials, FAQ, and CTA
- `home.html` - company overview, services summary, and contact section
- `login.html` - account access page for both sign-in and account creation

## Tech Stack

- HTML5, CSS3, modern JavaScript (ES modules)
- Node.js tooling (`npm`)
- ESLint, Stylelint, HTMLHint, Prettier
- Vitest (`@vitest/coverage-v8`)
- GitHub Actions

## Prerequisites

- Node.js 20+
- npm 10+

## Installation

```bash
npm install
```

## Environment Setup

Copy `.env.example` to `.env` if you want to override runtime settings:

```bash
cp .env.example .env
```

Available variables:

- `PORT`: local development port for `npm start` (default: `4173`)

## Usage

Run local static server:

```bash
npm start
```

Open: `http://localhost:4173`

To preview production output:

```bash
npm run build
```

Then open files from `dist/` or serve `dist/` with your preferred static server.

## Scripts

- `npm run lint` - run HTML/CSS/JS linters
- `npm run format` - format project files
- `npm run format:check` - verify formatting
- `npm test` - run test suite
- `npm run test:coverage` - run tests with coverage
- `npm run build` - create production files in `dist/`
- `npm run clean` - remove generated artifacts

## Architecture Overview

See `docs/architecture-overview.md`.

## Security Review

See `docs/security-review.md`.

## Contributing

See `CONTRIBUTING.md`.

## Changelog

See `CHANGELOG.md`.
