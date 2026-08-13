# Testable execution

```text
GitHub Repository
        ↓
https://github.com/deepthi-ck/JS-testing-missing-metric
        ↓
Connect Repository in Testable
        ↓
Select JavaScript Repository
        ↓
Execute Pipeline
        ↓
JavaScript Source Discovery (package.json / src/**/*.js)
        ↓
Applicable Tools (Lizard, eslint-plugin-sonarjs, jscpd, eslint,
eslint-plugin-security, npm ls, npm audit + npm ls, nyc + mocha,
nyc, ESLint eslint-scope + nyc, StrykerJS + Mocha, diff-cover,
pydriller, Checkov, Gitleaks)
        ↓
99 Metric Analysis (White Box mapping; 4 SAST metrics omitted)
        ↓
Performance Analysis
        ↓
Dependency Analysis
        ↓
Security Analysis
        ↓
Compliance Analysis
        ↓
Evidence Generation
        ↓
Database Processing (Testable pipeline — not this repo)
        ↓
Confidence Object
        ↓
Confidence Engine
        ↓
https://staging-frontend.testable.cloud/confidence-engine
        ↓
Confidence Scores
```

## Files expected to trigger tools and metrics

| File | Tools / metrics |
|---|---|
| `package.json`, `package-lock.json` | npm ls, npm audit, bundle/dependency graph |
| `src/services/taskScoringService.js` | Lizard, eslint complexity, StrykerJS |
| `src/repositories/taskRepository.js`, `src/services/projectService.js` | Database query / N+1 analysis |
| `src/performance/memory/boundedProcessor.js` | Memory management |
| `src/performance/concurrency/mutex.js`, `workQueue.js` | Concurrency analysis |
| `src/security/*`, `src/middleware/authentication.js` | Access control, eslint-plugin-security |
| `tests/**/*.test.js` | nyc + mocha, diff-cover |
| `.eslintrc.js` | eslint, eslint-plugin-sonarjs, eslint-scope |
| `infrastructure/terraform/main.tf` | Checkov / tfsec / kics (CIS, firewall, storage) |
| `.github/workflows/ci.yml` | Build performance, change management |
| Git history | pydriller / `scripts/git_churn.py` |
| Whole tree | Gitleaks |

This repository does not hard-code Confidence Scores or write to the Testable database.

Until a genuine Testable run is inspected at the Confidence Engine URL, treat coverage as **designed**, not as a verified PASS.
