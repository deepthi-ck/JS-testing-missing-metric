# JS-testing-missing-metric

Task / project management service (Node.js, native `http`, CommonJS, in-memory store, Mocha, ESLint) built to validate Testable’s **JavaScript** language support, the white-box metrics (103 minus Access Control Verification, Supply Chain Security, Regulatory Alignment, and Exploit Surface Identification) in `Testable_Strategy_Metrics_Mapping_v0.2.xlsx`, the nine JavaScript / Node.js rows in `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx`, and Confidence Engine categories after a genuine Testable run.

GitHub: [https://github.com/deepthi-ck/JS-testing-missing-metric](https://github.com/deepthi-ck/JS-testing-missing-metric)

Repository and application identity: **JS-testing-missing-metric**. Application code is unchanged from JS-Testing except for this metric-catalog omission.

This is a real application (users, projects, tasks, HTTP Basic, RBAC, reporting helpers, background notification queue). It is not a folder of metric-name stubs. Confidence Scores are **not** hard-coded. PASS/FAIL is decided only by Testable after you connect this repository.

## Architecture

```
JS-testing-missing-metric/
├── package.json / package-lock.json / .nvmrc
├── src/
│   ├── app.js / server.js
│   ├── config/          port + in-memory store
│   ├── controllers/     REST adapters
│   ├── services/        project, task, scoring, notifications, reporting
│   ├── repositories/    listByProjectIds (no N+1)
│   ├── models/ middleware/ validators/ security/ utils/ integrations/
│   ├── performance/     algorithms, database aggregation, memory, concurrency
│   └── compat/          JS V12–V26 Node evidence (isolated syntax)
├── tests/               unit / integration / functional / security / performance
├── frontend/            tiny used UI surface for bundle analysis
├── infrastructure/      Terraform (CIS-oriented AWS), Docker, Kubernetes
├── scripts/             build, test, validate, git churn
└── docs/                metric, tool, version, security, execution coverage
```

Layering: API (`app.js`) → controllers → services → repositories → models/store. No circular packages.

## JavaScript / Node.js versions

| Testable version | Matrix Node.js | Evidence |
|---|---|---|
| JS V12 | Node.js 12 | `src/compat/node12.js` + Node-12-safe `src/` |
| JS V14 | Node.js 14 | `src/compat/node14.js`, `src/compat/node14-optional.js` |
| JS V16 | Node.js 16 | `src/compat/node16.js` |
| JS V18 | Node.js 18 | `src/compat/node18.js`, CI |
| JS V20 | Node.js 20 | `.nvmrc`, CI (primary) |
| JS V21 | Node.js 21 | `src/compat/node21.js` |
| JS V22 | Node.js 22 | `src/compat/node22.js`, CI |
| JS V24 | Node.js 24 | `src/compat/node24.js` |
| JS V26 | Node.js 26 | `src/compat/node26.js` |

Details: [docs/version-compatibility.md](docs/version-compatibility.md)

Primary source stays Node 12-parseable so older Lizard/eslint runs do not fail the whole tree. Mocha 10 and ESLint 8 run on CI Node 18/20/22.

## Installation

Requires Node.js 18+ for `npm test` (primary local runtime is 20).

```bash
npm ci
```

If `package-lock.json` is already present, prefer `npm ci`. First-time developers can use `npm install`.

## Build

```bash
npm run build
```

Writes `frontend/build/manifest.json`.

## Test

```bash
npm test
npm run lint
npm run validate
```

Suites: unit, integration, functional, security, performance.

## Run the application

```bash
npm start
```

- Health: http://127.0.0.1:3000/health
- API: `/api/projects`, `/api/projects/{id}/tasks`, `/api/admin/notifications`

Demo password is never committed. Optional local seed uses:

```bash
set JS_TESTING_DEMO_PASSWORD=
```

Leave it empty unless you are running a private local demo. `.env` is gitignored.

## 99 metrics and tools

- Metrics: [docs/metric-coverage.md](docs/metric-coverage.md)
- Tools: [docs/tool-coverage.md](docs/tool-coverage.md)

White Box JavaScript primary tools from Excel (verbatim): Lizard, eslint-plugin-sonarjs, jscpd, eslint, eslint-plugin-security, npm ls, npm audit + npm ls, nyc + mocha, nyc, ESLint (eslint-scope) + nyc, StrykerJS + Mocha, diff-cover, pydriller.

## Performance coverage

| Subcategory | Evidence |
|---|---|
| Algorithmic Complexity | Linear scoring in `taskScoringService` (CC ≤ 15, nest &lt; 3) |
| Database Query Analysis | `listByProjectIds` then in-memory aggregation (no query-in-loop) |
| Memory Management | `boundedProcessor` streams/caps collections |
| Concurrency Analysis | `Mutex` around `WorkQueue` shared state |

## Dependency Analysis

| Subcategory | Evidence |
|---|---|
| Bundle Size Analysis | No unused runtime packages; tiny `frontend/` that is actually used |
| Build Performance | GitHub Actions `npm ci` + test + lint |
| Dependency Graph Analysis | Controllers → services → repositories; no cycles |

## Security coverage

See [docs/security-coverage.md](docs/security-coverage.md).

- **IaC Security:** Terraform CIS-oriented AWS (KMS rotation, VPC flow logs, HTTPS-only `0.0.0.0/0`, private S3, encrypted S3/RDS/EBS)
- **SOC 2 Access Control:** HTTP Basic, hashed passwords, ADMIN/MANAGER/MEMBER
- **SOC 2 Change Management:** CODEOWNERS, PR template, Dependabot, CI
- **Secret & Credential Scanning:** empty `.env.example`; no live secrets

## Confidence Engine coverage

See [docs/confidence-engine-coverage.md](docs/confidence-engine-coverage.md).

## Testable connection and execution

See [docs/testable-execution.md](docs/testable-execution.md).

1. Connect [https://github.com/deepthi-ck/JS-testing-missing-metric](https://github.com/deepthi-ck/JS-testing-missing-metric) in Testable.
2. Select JavaScript and run the pipeline.
3. Inspect [https://staging-frontend.testable.cloud/confidence-engine](https://staging-frontend.testable.cloud/confidence-engine).

Results must come from source → tools → evidence → Testable database → Confidence Engine. This repo does not insert database records or hard-code scores.

## Confidence Score objective

The objective is a genuine passing Confidence Score after Testable execution. Screenshot numbers are not a target and are not copied.

## Known limitations

- Mocha 10 / ESLint 8 are not claimed to execute on Node 12; application source still parses on Node 12.
- Node 24 and 26 are represented by matrix-aligned compat modules; GitHub-hosted runners may not ship those runtimes yet.
- In-memory store is used so the app runs without a cloud database; query behaviour is still real (prefetch by IDs, then in-memory loop).
- **Repository created and designed for the required Testable coverage. Final PASS/FAIL status requires actual Testable pipeline execution.**
