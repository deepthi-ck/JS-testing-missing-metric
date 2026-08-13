# Tool coverage

Primary tool names are taken from the **JavaScript Primary** column of `Testable_Strategy_Metrics_Mapping_v0.2.xlsx`. Versions come from `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx`. Tool names are not invented.

| Primary tool (Excel) | Matrix Node versions | How this repo exercises it | Command / config |
|---|---|---|---|
| Lizard | Node.js 12–26 (tool rows vary) | `taskScoringService.backlogRisk` linear scoring | Testable lizard on `src/` |
| eslint-plugin-sonarjs | 12–26 | Cognitive complexity gate 15 | `npm run lint` |
| jscpd | 12–26 | Distinct controllers/services | Testable jscpd on `src/` |
| eslint | 12–26 | `.eslintrc.js` recommended + complexity | `npm run lint` |
| eslint-plugin-security | 12–26 | hashed passwords, sanitizer, no eval | `plugin:security/recommended` |
| npm ls | 22, 24 | `package.json` / lockfile graph | `npm ls` |
| npm audit + npm ls | 22 | lockfile + audit surface | `npm audit` |
| nyc + mocha | 12–26 | Mocha unit/integration/security/functional/performance | `npm test` |
| nyc v17.1.x | 16, 18, 20 | `.nycrc.json` | `nyc` via `npm test` |
| ESLint (eslint-scope) + nyc | 12–26 | defs/uses in services + coverage | `npm run lint` + `npm test` |
| StrykerJS + Mocha | 12–26 | scoring assertions | optional `npx stryker` |
| diff-cover | 12–26 | `coverage/lcov.info` | CI coverage artifact |
| pydriller | process | `scripts/git_churn.py` | `python scripts/git_churn.py` |

Excel lists **N/A** for a small number of JavaScript Primary cells (custom rule validation, some dependency/coverage rows). Related eslint / npm / CI evidence is still present; those cells are not replaced with invented tools.

## Confidence Engine tools (not White Box L5 replacements)

| Tool | Category | Evidence |
|---|---|---|
| Lizard | Algorithmic Complexity | CC ≤ 15, nest &lt; 3 in `taskScoringService.js` |
| Query / N+1 rules | Database Query Analysis | `listByProjectIds` then in-memory loop |
| Allocation / stream rules | Memory Management | `boundedProcessor.streamRows` |
| Lock / shared-state | Concurrency Analysis | `Mutex` + `WorkQueue` |
| npm graph | Bundle Size / Dependency Graph | no unused runtime imports |
| GitHub Actions | Build Performance | `.github/workflows/ci.yml` |
| Checkov / tfsec / kics | IaC | `infrastructure/terraform/main.tf` |
| Gitleaks | Secrets | empty `.env.example` |
