# AT Framework Portal

Standalone technical portal for the **AT Framework** automation testing
platform — a modern product site plus engineering documentation, so a
stakeholder can understand the framework's positioning, architecture,
testing capabilities and real execution evidence within a few minutes.

This is an **independent project**. It is not part of the
[risk-ops-at](https://github.com/hzleung/risk-ops-at) Java automation
framework repository; it only links out to that project's published
Allure reports:

- Main report (8/8): https://hzleung.github.io/risk-ops-at/
- Failure evidence demo (7/8): https://hzleung.github.io/risk-ops-at/failure-demo/

Keeping them separate means the Java framework repo, its `gh-pages`
report publishing and its release rhythm are untouched by portal changes,
and the portal can be redeployed, renamed or moved to internal hosting
without touching test code.

## Pages

- `/` — Overview: positioning, capabilities, architecture preview,
  execution evidence, technology stack, roadmap preview
- `/architecture` — module architecture and responsibilities
- `/capabilities` — business logic, UI, API and database testing
- `/reports` — POC execution evidence and Allure report links
- `/roadmap` — capability evolution plan

## Requirements

- Node.js 20.19+ (Node 20 LTS recommended)
- npm 10+

## Run locally

```bash
npm ci
npm start
```

Open `http://localhost:4300`.

## Production build

```bash
npm run build
```

Build output: `dist/at-framework-portal/browser/`.
The build script bakes in `--base-href /at-framework-portal/`, matching
this repository's GitHub Pages sub-path. **If the repository is renamed,
update the `build` script in `package.json` to the new name.**

## Deploy to GitHub Pages

Deployment is automated by `.github/workflows/deploy-portal.yml`:
every push to `main` builds the portal, adds a `404.html` SPA fallback
(so deep links like `/architecture` work), and deploys to GitHub Pages.

One-time setup:

1. Create the GitHub repository `at-framework-portal` and push this
   project to its `main` branch.
2. In the repository, open **Settings → Pages** and set
   **Build and deployment → Source** to **GitHub Actions**.
3. The site goes live at
   `https://hzleung.github.io/at-framework-portal/` after the first
   workflow run completes.

## Content accuracy

The functional execution snapshot is POC evidence from a demo system with
fake data: 8 scenarios passed, 0 failed, and 25.2 seconds total duration,
recorded by the generated Allure report on 23 Dec 2026. The performance
snapshot is dated 24 Dec 2026: local K6 mixed testing recorded 3,602
requests, p95 1.61 ms for list and 1.19 ms for create, with 0% failed
requests; Lighthouse scored 82 on the local dashboard and 89 on the hosted
dashboard. These measurements come from different demo environments and
are not production capacity claims. Database testing was demonstrated
against an isolated PostgreSQL Testcontainers database; no production
banking database was accessed. Jenkins CI is a prepared template, not yet
run on a real Jenkins. Roadmap items are future directions, not implemented
capabilities. The Overview and Reports pages read their displayed snapshot
metrics from `src/app/data/poc-evidence.ts`.
