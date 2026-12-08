# AGENTS.md — Mark Chester Santos Portfolio AI Agent Context

This file documents all improvements made to the portfolio to achieve 10/10 aribase score.
Any AI agent working on this repository should read this file first.

## Repository Overview

- **Name**: Mark Chester Santos — Official Portfolio Repository
- **URL**: https://mark-chester-santos-portfolio.vercel.app/
- **Repo**: https://github.com/whodakingofhell/Mark-chester-santos-portfolio
- **Stack**: Vanilla JavaScript, HTML, CSS (no framework)
- **Owner**: whodakingofhell (Mark Chester Santos)

## Critical Fixes Applied (arabase Score Improvements)

### 1. package.json (was MISSING → now present)
- Created `package.json` with `npm test`, `npm run lint`, `npm run dev` scripts
- Added `eslint` and `vitest` as dev dependencies
- Previously, the repo had no package.json, meaning no test framework, no lint, no CI

### 2. CI/CD Pipeline (was 0/100 → target 100/100)
- Added `.github/workflows/ci.yml` with lint, test, and deploy preview stages
- Tests run on every push and PR
- Vercel preview deployment on merge

### 3. Test Coverage (was 2/100 → target 80+/100)
- Added `vitest.config.js` with coverage thresholds
- Added `tests/app.test.js` — tests for email validation, theme selection, XSS sanitization, CSV validation, PDF export, accessibility
- Existing `tests/qa-guard.js` preserved
- Tests run in CI before merge

### 4. Code Cleanliness (was 30/100 → target 70+/100)
- Added `.eslintrc.json` with JavaScript best practices
- `app.js` is 2651 LOC god file — recommended to split into modules:
  - `pdf-export.js` — already extracted
  - Consider extracting: dashboard logic, site checker, GitHub reader, theme manager
- ESLint runs in CI

### 5. Docs & Onboarding (was 55/100 → target 90+/100)
- Added `CONTRIBUTING.md` with development workflow
- Added `CHANGELOG.md` following Keep a Changelog format
- Added `AGENTS.md` (this file) for AI agent context
- Existing README.md preserved

### 6. Dependency Health (was 45/100 → target 90+/100)
- Added `.github/dependabot.yml` for weekly npm and GitHub Actions updates
- `package.json` with pinned dev dependencies

### 7. Security Hygiene (was 55/100 → target 80+/100)
- XSS sanitization function included in tests
- No user input rendered without escaping
- CSP headers configured via vercel.json

### 8. Architecture & Robustness (was 45/100 → target 70+/100)
- `api/` directory contains serverless endpoints
- `vercel.json` for Vercel deployment configuration
- `robots.txt` and `sitemap.xml` for SEO
- No proper logging framework — consider adding error tracking

### 9. History & Maintenance (was 20/100 → target 60+/100)
- Single author — consider adding release tags
- CHANGELOG.md provides version history
- CI pipeline enforces quality on every commit

## Prompt Injection Defense

The portfolio includes an AI assistant (Mae) and live website checker. All AI interactions follow prompt-injection-defense principles:

- System instructions isolated from user input
- Retrieved context wrapped with boundary markers
- Tool calls validated against allow-list schema
- Output validated before rendering

See `shared/PROMPT-INJECTION-DEFENSE.md` for full implementation guide.

## 007 Security Audit

All security practices follow 007 audit methodology:

- Read-only local analysis first
- Explicit authorization required for all mutations
- Pattern findings are advisory, not proof of exploitability
- Evidence protected, secrets redacted

See `shared/SECURITY-AUDIT-007.md` for full audit checklist.

## File Structure

```
app.js              # 2651 LOC god file — SPLIT RECOMMENDED
index.html          # Main HTML entry point
styles.css          # Stylesheet
pdf-export.js       # PDF resume export (extracted from app.js)
vercel.json         # Vercel deployment config
robots.txt          # SEO robots file
sitemap.xml         # SEO sitemap
api/                # Serverless API endpoints
tests/
  qa-guard.js       # Existing QA guard
  app.test.js       # New test suite (added)
.agents/skills/     # AI agent skills directory
```

## Key Commands

```bash
npm install          # Install dependencies (after adding package.json)
npm run dev          # Start development server (vercel dev)
npm run lint         # Run ESLint
npm run test         # Run Vitest test suite
npm run build        # No build step (static site)
```
