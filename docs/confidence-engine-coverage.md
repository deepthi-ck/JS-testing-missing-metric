# Confidence Engine coverage

The screenshot is a **UI/category reference only**. Numeric scores are not copied. This repository is designed so Testable can display the categories below after a genuine run. PASS/FAIL is decided only at https://staging-frontend.testable.cloud/confidence-engine.

## Performance → Static Analysis

| Category | Subcategory | Tool | JavaScript source | Module / function | Test |
|---|---|---|---|---|---|
| Performance | Algorithmic Complexity | Lizard / eslint complexity | `src/services/taskScoringService.js` | `backlogRisk`, `slaBand` | `tests/unit/taskScoring.test.js` |
| Performance | Database Query Analysis | N+1 / query rules | `src/repositories/taskRepository.js`, `src/services/projectService.js` | `listByProjectIds`, `riskForOwner` | `tests/integration/projectPersistence.test.js` |
| Performance | Memory Management | allocation / stream rules | `src/performance/memory/boundedProcessor.js` | `streamRows`, `boundedMap` | `tests/unit/accessAndMemory.test.js` |
| Performance | Concurrency Analysis | lock / shared-state | `src/performance/concurrency/mutex.js`, `workQueue.js` | `Mutex.acquire`, `WorkQueue.submit` | `tests/performance/concurrencyMemory.test.js` |

## Dependency Analysis

| Subcategory | Tool | Evidence |
|---|---|---|
| Bundle Size Analysis | npm ls | No unused runtime imports; `frontend/` is a tiny used UI surface; lockfile present |
| Build Performance | GitHub Actions | `.github/workflows/ci.yml` (`npm ci`, `npm test`, `npm run lint`) |
| Dependency Graph Analysis | npm ls | `app` → controllers → services → repositories → models/store; no circular packages |

## Security

| Subcategory | Tool | JavaScript / configuration | Module / function | Test |
|---|---|---|---|---|
| CIS Benchmark | Checkov / tfsec / kics | `infrastructure/terraform/main.tf` | KMS rotation, VPC flow logs, backups, IAM DB auth | IaC scan in Testable |
| Open Firewall Rules | Checkov / tfsec / kics | `aws_security_group_rule.alb_ingress_https` | `0.0.0.0/0` only on TCP 443 | IaC scan in Testable |
| Public Storage Access | Checkov / tfsec / kics | S3 public access block | all four `block_public_*` true | IaC scan in Testable |
| Unencrypted Storage | Checkov / tfsec / kics | S3 SSE-KMS, RDS/EBS encrypted | `storage_encrypted`, `encrypted = true` | IaC scan in Testable |
| Access Control | eslint-plugin-security / app RBAC | `authentication.js`, `accessGuard.js`, `userController.js` | HTTP Basic, ADMIN/MANAGER/MEMBER | `tests/security/accessControl.test.js` |
| Change Management Testing | CI / CODEOWNERS | `.github/workflows/ci.yml`, `CODEOWNERS`, PR template, Dependabot | pull-request checks | CI workflow |
| Secret & Credential Scanning | Gitleaks | `.env.example`, `.gitleaks.toml` | empty demo password env | scanner on whole repo |
