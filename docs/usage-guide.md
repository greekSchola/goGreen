# Usage Guide

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start local server:
   ```bash
   npm start
   ```
3. Open `http://localhost:4173`.

## Quality Checks

- Lint code:
  ```bash
  npm run lint
  ```
- Check formatting:
  ```bash
  npm run format:check
  ```
- Run tests:
  ```bash
  npm test
  ```
- Run coverage:
  ```bash
  npm run test:coverage
  ```

## Build for Distribution

```bash
npm run build
```

Artifacts are generated in `dist/`.
