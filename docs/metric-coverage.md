# Metric coverage mapping

Source: `Testable_Strategy_Metrics_Mapping_v0.2.xlsx` White Box sheet, **JavaScript Primary** column (verbatim).
Versions: `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx` JavaScript / Node.js Supported Version column.

Total mapped metrics: **103**.

Scores are **not** hard-coded. PASS/FAIL comes only from Testable after a genuine execution.

## Metric 001: Execution Path Integrity

- Metric ID: `001`
- Metric Name: Execution Path Integrity
- Category: Structural Analysis / Cyclomatic Complexity / Static Analysis Metric
- Tool / Strategy: Lizard (secondary: Plato)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk / slaBand`
- Configuration if applicable: `.eslintrc.js complexity 15`
- Expected Behaviour: Independent OPEN/BLOCKED/priority paths; one loop; CC kept under 15; nesting under 3.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `Lizard` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 002: Decision Outcome Verification

- Metric ID: `002`
- Metric Name: Decision Outcome Verification
- Category: Structural Analysis / Cyclomatic Complexity / Decision Coverage
- Tool / Strategy: Lizard (secondary: Plato)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk / slaBand`
- Configuration if applicable: `.eslintrc.js complexity 15`
- Expected Behaviour: Independent OPEN/BLOCKED/priority paths; one loop; CC kept under 15; nesting under 3.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `Lizard` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 003: Logical Sub-expression Validation

- Metric ID: `003`
- Metric Name: Logical Sub-expression Validation
- Category: Structural Analysis / Cyclomatic Complexity / Condition Coverage
- Tool / Strategy: Lizard (secondary: Plato)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk / slaBand`
- Configuration if applicable: `.eslintrc.js complexity 15`
- Expected Behaviour: Independent OPEN/BLOCKED/priority paths; one loop; CC kept under 15; nesting under 3.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `Lizard` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 004: Total Logical Combinatorial Coverage

- Metric ID: `004`
- Metric Name: Total Logical Combinatorial Coverage
- Category: Structural Analysis / Cyclomatic Complexity / Logic Coverage Metric
- Tool / Strategy: Lizard (secondary: Plato)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk / slaBand`
- Configuration if applicable: `.eslintrc.js complexity 15`
- Expected Behaviour: Independent OPEN/BLOCKED/priority paths; one loop; CC kept under 15; nesting under 3.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `Lizard` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 005: Technical Debt Impact

- Metric ID: `005`
- Metric Name: Technical Debt Impact
- Category: Structural Analysis / Cyclomatic Complexity / Maintainability Analysis
- Tool / Strategy: Lizard (secondary: Plato)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk / slaBand`
- Configuration if applicable: `.eslintrc.js complexity 15`
- Expected Behaviour: Independent OPEN/BLOCKED/priority paths; one loop; CC kept under 15; nesting under 3.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `Lizard` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 006: QA Resource Allocation

- Metric ID: `006`
- Metric Name: QA Resource Allocation
- Category: Structural Analysis / Cyclomatic Complexity / Test Prioritization
- Tool / Strategy: Lizard (secondary: Plato)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk / slaBand`
- Configuration if applicable: `.eslintrc.js complexity 15`
- Expected Behaviour: Independent OPEN/BLOCKED/priority paths; one loop; CC kept under 15; nesting under 3.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `Lizard` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 007: Technical Debt Impact

- Metric ID: `007`
- Metric Name: Technical Debt Impact
- Category: Readability / Maintainability / Cognitive Complexity / Maintainability Evaluation
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 008: Unit Test Complexity

- Metric ID: `008`
- Metric Name: Unit Test Complexity
- Category: Readability / Maintainability / Cognitive Complexity / Testability Analysis
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 009: Defect Probability

- Metric ID: `009`
- Metric Name: Defect Probability
- Category: Readability / Maintainability / Cognitive Complexity / Risk Detection
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 010: Modularization Opportunity

- Metric ID: `010`
- Metric Name: Modularization Opportunity
- Category: Readability / Maintainability / Cognitive Complexity / Refactoring Guidance
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 011: Reviewer Fatigue Factor

- Metric ID: `011`
- Metric Name: Reviewer Fatigue Factor
- Category: Readability / Maintainability / Cognitive Complexity / Code Review Support
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 012: QA Resource Allocation

- Metric ID: `012`
- Metric Name: QA Resource Allocation
- Category: Readability / Maintainability / Cognitive Complexity / Testing Effort Prioritization
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 013: Human Cognitive Load

- Metric ID: `013`
- Metric Name: Human Cognitive Load
- Category: Readability / Maintainability / Cognitive Complexity / Code Understandability Analysis
- Tool / Strategy: eslint-plugin-sonarjs (secondary: sonarjs)
- JavaScript/Node.js Version: JS V12-V26 (primary Node 20)
- Source File: `src/security/accessGuard.js`
- Module: `accessGuard`
- Class/function: `canManageProject / assertCanManageProject`
- Configuration if applicable: `.eslintrc.js sonarjs/cognitive-complexity 15`
- Expected Behaviour: Role branches remain small so cognitive complexity stays under the sonarjs gate.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint-plugin-sonarjs` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 014: Multi-Point Failure Probability

- Metric ID: `014`
- Metric Name: Multi-Point Failure Probability
- Category: Code Quality Auditing / Code Duplication / Defect Propagation Risk Detection
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 015: Redundancy Localization

- Metric ID: `015`
- Metric Name: Redundancy Localization
- Category: Code Quality Auditing / Code Duplication / Refactoring Identification
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 016: Structural Cleanliness Score

- Metric ID: `016`
- Metric Name: Structural Cleanliness Score
- Category: Code Quality Auditing / Code Duplication / Code Quality Assessment
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 017: Test Suite Streamlining

- Metric ID: `017`
- Metric Name: Test Suite Streamlining
- Category: Code Quality Auditing / Code Duplication / Test Maintenance Reduction
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 018: Abstraction Potential

- Metric ID: `018`
- Metric Name: Abstraction Potential
- Category: Code Quality Auditing / Code Duplication / Refactoring Opportunity Detection
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 019: Regression Focus Mapping

- Metric ID: `019`
- Metric Name: Regression Focus Mapping
- Category: Code Quality Auditing / Code Duplication / Risk-Based Testing Prioritization
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 020: Synchronization Verification

- Metric ID: `020`
- Metric Name: Synchronization Verification
- Category: Code Quality Auditing / Code Duplication / Maintainability Testing
- Tool / Strategy: jscpd
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/controllers/projectController.js`
- Module: `ProjectController`
- Class/function: `create / get`
- Configuration if applicable: `distinct controllers/services (no cloned document builders)`
- Expected Behaviour: HTTP adapters stay unique; Testable jscpd should see low duplication.
- Test Coverage: `tests/functional/apiJourney.test.js`
- Expected Testable Evidence: tool `jscpd` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 021: Violation Density per KLOC

- Metric ID: `021`
- Metric Name: Violation Density per KLOC
- Category: Static Code Analysis / Lint / Rule Violations / Rule Detection Test
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 022: Resource Waste Identification

- Metric ID: `022`
- Metric Name: Resource Waste Identification
- Category: Static Code Analysis / Lint / Rule Violations / Unused Variable Detection
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 023: Semantic Consistency Score

- Metric ID: `023`
- Metric Name: Semantic Consistency Score
- Category: Static Code Analysis / Lint / Rule Violations / Naming Convention Validation
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 024: Syntactic Uniformity Score

- Metric ID: `024`
- Metric Name: Syntactic Uniformity Score
- Category: Static Code Analysis / Lint / Rule Violations / Code Style Rule Validation
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 025: Structural Threshold Monitoring

- Metric ID: `025`
- Metric Name: Structural Threshold Monitoring
- Category: Static Code Analysis / Lint / Rule Violations / Complexity Rule Detection
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 026: Impact Prioritization

- Metric ID: `026`
- Metric Name: Impact Prioritization
- Category: Static Code Analysis / Lint / Rule Violations / Rule Severity Classification
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 027: Aggregated Risk Assessment

- Metric ID: `027`
- Metric Name: Aggregated Risk Assessment
- Category: Static Code Analysis / Lint / Rule Violations / Multiple Violations Detection
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 028: Accuracy Tuning

- Metric ID: `028`
- Metric Name: Accuracy Tuning
- Category: Static Code Analysis / Lint / Rule Violations / False Positive Prevention
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 029: Project-Specific Enforcement

- Metric ID: `029`
- Metric Name: Project-Specific Enforcement
- Category: Static Code Analysis / Lint / Rule Violations / Custom Rule Validation
- Tool / Strategy: N/A
- JavaScript/Node.js Version: JS V12-V26
- Source File: `.eslintrc.js`
- Module: `eslint-config`
- Class/function: `project rules`
- Configuration if applicable: `.eslintrc.js / package.json / .github/workflows/ci.yml`
- Expected Behaviour: Excel lists JavaScript Primary as N/A; related eslint/npm/nyc/CI evidence still exists.
- Test Coverage: `.github/workflows/ci.yml`
- Expected Testable Evidence: tool `N/A` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 030: Environment Standardization

- Metric ID: `030`
- Metric Name: Environment Standardization
- Category: Static Code Analysis / Lint / Rule Violations / Configuration File Handling
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 031: Automated Gatekeeping

- Metric ID: `031`
- Metric Name: Automated Gatekeeping
- Category: Static Code Analysis / Lint / Rule Violations / CI/CD Integration Validation
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 032: Quality Audit Trail

- Metric ID: `032`
- Metric Name: Quality Audit Trail
- Category: Static Code Analysis / Lint / Rule Violations / Violation Reporting Validation
- Tool / Strategy: eslint
- JavaScript/Node.js Version: JS V18/V20/V22 CI; matrix also lists V12-V26
- Source File: `src/validators/taskRequestValidator.js`
- Module: `taskRequestValidator`
- Class/function: `sanitizeText / validateTitle`
- Configuration if applicable: `.eslintrc.js`
- Expected Behaviour: Lint rules (unused vars, naming, complexity, CI gate) apply to production source.
- Test Coverage: `tests/unit/accessAndMemory.test.js`
- Expected Testable Evidence: tool `eslint` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 033: Best Practice Compliance

- Metric ID: `033`
- Metric Name: Best Practice Compliance
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Secure Coding Validation
- Tool / Strategy: eslint-plugin-security (secondary: security-eslint)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 034: Entry Point Sanitization

- Metric ID: `034`
- Metric Name: Entry Point Sanitization
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Input Validation Testing
- Tool / Strategy: eslint-plugin-security (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 035: Sensitive Information Tracking

- Metric ID: `035`
- Metric Name: Sensitive Information Tracking
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Data Flow Security Analysis
- Tool / Strategy: eslint-plugin-security (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 036: Access Control Verification

- Metric ID: `036`
- Metric Name: Access Control Verification
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Authentication & Authorization Weakness Detection
- Tool / Strategy: eslint-plugin-security (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 037: Supply Chain Security

- Metric ID: `037`
- Metric Name: Supply Chain Security
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Dependency & Library Vulnerability Detection
- Tool / Strategy: eslint-plugin-security (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 038: Regulatory Alignment

- Metric ID: `038`
- Metric Name: Regulatory Alignment
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Compliance & Security Standard Validation
- Tool / Strategy: eslint-plugin-security (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 039: Exploit Surface Identification

- Metric ID: `039`
- Metric Name: Exploit Surface Identification
- Category: Security White-box Testing / Static Vulnerabilities (SAST) / Security Vulnerability Detection
- Tool / Strategy: eslint-plugin-security (secondary: security-eslint)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/security/passwordHasher.js`
- Module: `passwordHasher`
- Class/function: `hashPassword / equalsFixedTime`
- Configuration if applicable: `plugin:security/recommended`
- Expected Behaviour: SHA-256 hashes compared with crypto.timingSafeEqual; markup rejected by sanitizer.
- Test Coverage: `tests/security/accessControl.test.js`
- Expected Testable Evidence: tool `eslint-plugin-security` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 040: Hidden Relationship Mapping

- Metric ID: `040`
- Metric Name: Hidden Relationship Mapping
- Category: Security White-box Testing / Dependency Risk (SCA) / Transitive Dependency Analysis
- Tool / Strategy: npm ls
- JavaScript/Node.js Version: JS V22/V24 (matrix npm ls rows); lockfile used on all CI versions
- Source File: `package.json`
- Module: `js-testing`
- Class/function: `npm ls (dependency graph)`
- Configuration if applicable: `package.json + package-lock.json`
- Expected Behaviour: Minimal graph: eslint/mocha/nyc as devDependencies only; no unused runtime packages.
- Test Coverage: `scripts/validate.js`
- Expected Testable Evidence: tool `npm ls` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 041: Legal Risk Validation

- Metric ID: `041`
- Metric Name: Legal Risk Validation
- Category: Security White-box Testing / Dependency Risk (SCA) / License Compliance Testing
- Tool / Strategy: N/A
- JavaScript/Node.js Version: JS V12-V26
- Source File: `.eslintrc.js`
- Module: `eslint-config`
- Class/function: `project rules`
- Configuration if applicable: `.eslintrc.js / package.json / .github/workflows/ci.yml`
- Expected Behaviour: Excel lists JavaScript Primary as N/A; related eslint/npm/nyc/CI evidence still exists.
- Test Coverage: `.github/workflows/ci.yml`
- Expected Testable Evidence: tool `N/A` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 042: Trust Integrity Verification

- Metric ID: `042`
- Metric Name: Trust Integrity Verification
- Category: Security White-box Testing / Dependency Risk (SCA) / Supply Chain Security Analysis
- Tool / Strategy: npm audit + npm ls
- JavaScript/Node.js Version: JS V22 (matrix npm audit + npm ls)
- Source File: `package.json`
- Module: `js-testing`
- Class/function: `npm audit / npm ls`
- Configuration if applicable: `package-lock.json`
- Expected Behaviour: Reproducible lockfile; audit surface is only listed packages.
- Test Coverage: `scripts/validate.js`
- Expected Testable Evidence: tool `npm audit + npm ls` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 043: Community Vitality Tracking

- Metric ID: `043`
- Metric Name: Community Vitality Tracking
- Category: Security White-box Testing / Dependency Risk (SCA) / Dependency Health Monitoring
- Tool / Strategy: npm audit + npm ls
- JavaScript/Node.js Version: JS V22 (matrix npm audit + npm ls)
- Source File: `package.json`
- Module: `js-testing`
- Class/function: `npm audit / npm ls`
- Configuration if applicable: `package-lock.json`
- Expected Behaviour: Reproducible lockfile; audit surface is only listed packages.
- Test Coverage: `scripts/validate.js`
- Expected Testable Evidence: tool `npm audit + npm ls` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 044: Mitigation Effort Ranking

- Metric ID: `044`
- Metric Name: Mitigation Effort Ranking
- Category: Security White-box Testing / Dependency Risk (SCA) / Risk Prioritization
- Tool / Strategy: npm audit + npm ls
- JavaScript/Node.js Version: JS V22 (matrix npm audit + npm ls)
- Source File: `package.json`
- Module: `js-testing`
- Class/function: `npm audit / npm ls`
- Configuration if applicable: `package-lock.json`
- Expected Behaviour: Reproducible lockfile; audit surface is only listed packages.
- Test Coverage: `scripts/validate.js`
- Expected Testable Evidence: tool `npm audit + npm ls` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 045: Real-Time Alerting

- Metric ID: `045`
- Metric Name: Real-Time Alerting
- Category: Security White-box Testing / Dependency Risk (SCA) / Continuous Dependency Monitoring
- Tool / Strategy: npm audit + npm ls
- JavaScript/Node.js Version: JS V22 (matrix npm audit + npm ls)
- Source File: `package.json`
- Module: `js-testing`
- Class/function: `npm audit / npm ls`
- Configuration if applicable: `package-lock.json`
- Expected Behaviour: Reproducible lockfile; audit surface is only listed packages.
- Test Coverage: `scripts/validate.js`
- Expected Testable Evidence: tool `npm audit + npm ls` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 046: Known CVE Count

- Metric ID: `046`
- Metric Name: Known CVE Count
- Category: Security White-box Testing / Dependency Risk (SCA) / Vulnerability Dependency Detection
- Tool / Strategy: npm audit + npm ls
- JavaScript/Node.js Version: JS V22 (matrix npm audit + npm ls)
- Source File: `package.json`
- Module: `js-testing`
- Class/function: `npm audit / npm ls`
- Configuration if applicable: `package-lock.json`
- Expected Behaviour: Reproducible lockfile; audit surface is only listed packages.
- Test Coverage: `scripts/validate.js`
- Expected Testable Evidence: tool `npm audit + npm ls` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 047: Version Lag Assessment

- Metric ID: `047`
- Metric Name: Version Lag Assessment
- Category: Security White-box Testing / Dependency Risk (SCA) / Outdated Dependency Detection
- Tool / Strategy: N/A
- JavaScript/Node.js Version: JS V12-V26
- Source File: `.eslintrc.js`
- Module: `eslint-config`
- Class/function: `project rules`
- Configuration if applicable: `.eslintrc.js / package.json / .github/workflows/ci.yml`
- Expected Behaviour: Excel lists JavaScript Primary as N/A; related eslint/npm/nyc/CI evidence still exists.
- Test Coverage: `.github/workflows/ci.yml`
- Expected Testable Evidence: tool `N/A` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 048: Test Case Granularity

- Metric ID: `048`
- Metric Name: Test Case Granularity
- Category: Control Flow Testing / Statement Coverage / Unit Testing Support
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 049: Unreachable Logic Identification

- Metric ID: `049`
- Metric Name: Unreachable Logic Identification
- Category: Control Flow Testing / Statement Coverage / Dead Code Detection
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 050: Coverage Gap Analysis

- Metric ID: `050`
- Metric Name: Coverage Gap Analysis
- Category: Control Flow Testing / Statement Coverage / Test Completeness Evaluation
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 051: Surface-Level Correctness

- Metric ID: `051`
- Metric Name: Surface-Level Correctness
- Category: Control Flow Testing / Statement Coverage / Basic Logic Validation
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 052: Statement Coverage %

- Metric ID: `052`
- Metric Name: Statement Coverage %
- Category: Control Flow Testing / Statement Coverage / Code Execution Verification
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 053: Boolean Accuracy Check

- Metric ID: `053`
- Metric Name: Boolean Accuracy Check
- Category: Control Flow Testing / Branch Coverage / Conditional Logic Testing
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 054: Sequence Integrity Mapping

- Metric ID: `054`
- Metric Name: Sequence Integrity Mapping
- Category: Control Flow Testing / Branch Coverage / Control Flow Validation
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 055: Iteration Boundary Verification

- Metric ID: `055`
- Metric Name: Iteration Boundary Verification
- Category: Control Flow Testing / Branch Coverage / Loop Condition Testing
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 056: Boundary Failure Identification

- Metric ID: `056`
- Metric Name: Boundary Failure Identification
- Category: Control Flow Testing / Branch Coverage / Edge Case Detection
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 057: Branch Misdirection Discovery

- Metric ID: `057`
- Metric Name: Branch Misdirection Discovery
- Category: Control Flow Testing / Branch Coverage / Logic Error Detection
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 058: Decision Coverage Gap Analysis

- Metric ID: `058`
- Metric Name: Decision Coverage Gap Analysis
- Category: Control Flow Testing / Branch Coverage / Test Case Completeness
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 059: Branch Coverage %

- Metric ID: `059`
- Metric Name: Branch Coverage %
- Category: Control Flow Testing / Branch Coverage / Decision Outcome Verification
- Tool / Strategy: nyc + mocha
- JavaScript/Node.js Version: JS V12-V26 (CI 18/20/22)
- Source File: `tests/unit/taskScoring.test.js`
- Module: `mocha`
- Class/function: `backlogRisk / slaBand cases`
- Configuration if applicable: `.nycrc.json + package.json test script`
- Expected Behaviour: Mocha exercises success/failure/boundary paths; nyc records coverage.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `nyc + mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 060: Path Execution Tracking

- Metric ID: `060`
- Metric Name: Path Execution Tracking
- Category: Control Flow Testing / Path Coverage / Path Execution Tracking
- Tool / Strategy: nyc (secondary: N/A)
- JavaScript/Node.js Version: JS V16/V18/V20 (nyc matrix rows)
- Source File: `src/performance/memory/boundedProcessor.js`
- Module: `boundedProcessor`
- Class/function: `streamRows / boundedMap`
- Configuration if applicable: `.nycrc.json (nyc v17.1.x)`
- Expected Behaviour: Coverage instrumentation on bounded memory helpers.
- Test Coverage: `tests/performance/concurrencyMemory.test.js`
- Expected Testable Evidence: tool `nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 061: Full Logic Validation

- Metric ID: `061`
- Metric Name: Full Logic Validation
- Category: Control Flow Testing / Path Coverage / Complete Coverage Path Verification
- Tool / Strategy: nyc (secondary: N/A)
- JavaScript/Node.js Version: JS V16/V18/V20 (nyc matrix rows)
- Source File: `src/performance/memory/boundedProcessor.js`
- Module: `boundedProcessor`
- Class/function: `streamRows / boundedMap`
- Configuration if applicable: `.nycrc.json (nyc v17.1.x)`
- Expected Behaviour: Coverage instrumentation on bounded memory helpers.
- Test Coverage: `tests/performance/concurrencyMemory.test.js`
- Expected Testable Evidence: tool `nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 062: Gap Identification

- Metric ID: `062`
- Metric Name: Gap Identification
- Category: Control Flow Testing / Path Coverage / Partial Path Coverage Detection
- Tool / Strategy: nyc (secondary: N/A)
- JavaScript/Node.js Version: JS V16/V18/V20 (nyc matrix rows)
- Source File: `src/performance/memory/boundedProcessor.js`
- Module: `boundedProcessor`
- Class/function: `streamRows / boundedMap`
- Configuration if applicable: `.nycrc.json (nyc v17.1.x)`
- Expected Behaviour: Coverage instrumentation on bounded memory helpers.
- Test Coverage: `tests/performance/concurrencyMemory.test.js`
- Expected Testable Evidence: tool `nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 063: Deep Logic Probing

- Metric ID: `063`
- Metric Name: Deep Logic Probing
- Category: Control Flow Testing / Path Coverage / Nested Condition Path Testing
- Tool / Strategy: nyc (secondary: N/A)
- JavaScript/Node.js Version: JS V16/V18/V20 (nyc matrix rows)
- Source File: `src/performance/memory/boundedProcessor.js`
- Module: `boundedProcessor`
- Class/function: `streamRows / boundedMap`
- Configuration if applicable: `.nycrc.json (nyc v17.1.x)`
- Expected Behaviour: Coverage instrumentation on bounded memory helpers.
- Test Coverage: `tests/performance/concurrencyMemory.test.js`
- Expected Testable Evidence: tool `nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 064: Iterative Route Analysis

- Metric ID: `064`
- Metric Name: Iterative Route Analysis
- Category: Control Flow Testing / Path Coverage / Loop Path Detection
- Tool / Strategy: N/A (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `.eslintrc.js`
- Module: `eslint-config`
- Class/function: `project rules`
- Configuration if applicable: `.eslintrc.js / package.json / .github/workflows/ci.yml`
- Expected Behaviour: Excel lists JavaScript Primary as N/A; related eslint/npm/nyc/CI evidence still exists.
- Test Coverage: `.github/workflows/ci.yml`
- Expected Testable Evidence: tool `N/A` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 065: Ghost Code Discovery

- Metric ID: `065`
- Metric Name: Ghost Code Discovery
- Category: Control Flow Testing / Path Coverage / Unreachable Path Detection
- Tool / Strategy: N/A (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `.eslintrc.js`
- Module: `eslint-config`
- Class/function: `project rules`
- Configuration if applicable: `.eslintrc.js / package.json / .github/workflows/ci.yml`
- Expected Behaviour: Excel lists JavaScript Primary as N/A; related eslint/npm/nyc/CI evidence still exists.
- Test Coverage: `.github/workflows/ci.yml`
- Expected Testable Evidence: tool `N/A` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 066: Error Flow Verification

- Metric ID: `066`
- Metric Name: Error Flow Verification
- Category: Control Flow Testing / Path Coverage / Exception Path Handling
- Tool / Strategy: N/A (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `.eslintrc.js`
- Module: `eslint-config`
- Class/function: `project rules`
- Configuration if applicable: `.eslintrc.js / package.json / .github/workflows/ci.yml`
- Expected Behaviour: Excel lists JavaScript Primary as N/A; related eslint/npm/nyc/CI evidence still exists.
- Test Coverage: `.github/workflows/ci.yml`
- Expected Testable Evidence: tool `N/A` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 067: Cross-Component Mapping

- Metric ID: `067`
- Metric Name: Cross-Component Mapping
- Category: Control Flow Testing / Path Coverage / Multi-Function Path Tracking
- Tool / Strategy: ESLint (eslint-scope) + nyc (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 068: Automated Quality Enforcement

- Metric ID: `068`
- Metric Name: Automated Quality Enforcement
- Category: Control Flow Testing / Path Coverage / CI/CD Integration Test
- Tool / Strategy: ESLint (eslint-scope) + nyc (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 069: Path Coverage %

- Metric ID: `069`
- Metric Name: Path Coverage %
- Category: Control Flow Testing / Path Coverage / Path Detection Testing
- Tool / Strategy: ESLint (eslint-scope) + nyc (secondary: js_paths)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 070: Logic Error Sensitivity

- Metric ID: `070`
- Metric Name: Logic Error Sensitivity
- Category: Mutation Testing / Mutation Score / Fault Detection Capability
- Tool / Strategy: StrykerJS + Mocha (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 071: Test Rigor Assessment

- Metric ID: `071`
- Metric Name: Test Rigor Assessment
- Category: Mutation Testing / Mutation Score / Test Coverage Quality Validation
- Tool / Strategy: StrykerJS + Mocha (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 072: Weak Spot Localization

- Metric ID: `072`
- Metric Name: Weak Spot Localization
- Category: Mutation Testing / Mutation Score / Test Case Improvement Identification
- Tool / Strategy: StrykerJS + Mocha (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 073: Boundary Mutant Analysis

- Metric ID: `073`
- Metric Name: Boundary Mutant Analysis
- Category: Mutation Testing / Mutation Score / Edge Case Detection
- Tool / Strategy: StrykerJS + Mocha (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 074: Logic Error Sensitivity

- Metric ID: `074`
- Metric Name: Logic Error Sensitivity
- Category: Mutation Testing / Mutation Score / Fault Detection Capability
- Tool / Strategy: StrykerJS + Mocha (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 075: Test Rigor Assessment

- Metric ID: `075`
- Metric Name: Test Rigor Assessment
- Category: Mutation Testing / Mutation Score / Test Coverage Quality Validation
- Tool / Strategy: StrykerJS + Mocha (secondary: N/A)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 076: Logic Error Sensitivity

- Metric ID: `076`
- Metric Name: Logic Error Sensitivity
- Category: Mutation Testing / Mutation Score / Fault Detection Capability
- Tool / Strategy: StrykerJS + Mocha (secondary: js_mutation)
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `slaBand`
- Configuration if applicable: `optional npx stryker (not a required runtime dep)`
- Expected Behaviour: Assertions on P1-P4 bands give mutants a chance to be killed.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `StrykerJS + Mocha` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 077: Coverage Delta %

- Metric ID: `077`
- Metric Name: Coverage Delta %
- Category: Test Regression/Coverage Analysis / Coverage Delta / Regression Testing Monitoring
- Tool / Strategy: diff-cover
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk`
- Configuration if applicable: `coverage/lcov.info from nyc`
- Expected Behaviour: Covered scoring paths are the intended diff-cover surface after CI produces lcov.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `diff-cover` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 078: Discovery Power Assessment

- Metric ID: `078`
- Metric Name: Discovery Power Assessment
- Category: Test Regression/Coverage Analysis / Coverage Delta / Test Suite Effectiveness Tracking
- Tool / Strategy: diff-cover
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk`
- Configuration if applicable: `coverage/lcov.info from nyc`
- Expected Behaviour: Covered scoring paths are the intended diff-cover surface after CI produces lcov.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `diff-cover` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 079: Deployment Readiness Guard

- Metric ID: `079`
- Metric Name: Deployment Readiness Guard
- Category: Test Regression/Coverage Analysis / Coverage Delta / CI/CD Quality Gate Enforcement
- Tool / Strategy: diff-cover
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk`
- Configuration if applicable: `coverage/lcov.info from nyc`
- Expected Behaviour: Covered scoring paths are the intended diff-cover surface after CI produces lcov.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `diff-cover` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 080: Ripple Effect Mapping

- Metric ID: `080`
- Metric Name: Ripple Effect Mapping
- Category: Test Regression/Coverage Analysis / Coverage Delta / Change Impact Analysis
- Tool / Strategy: diff-cover
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk`
- Configuration if applicable: `coverage/lcov.info from nyc`
- Expected Behaviour: Covered scoring paths are the intended diff-cover surface after CI produces lcov.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `diff-cover` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 081: Fresh Logic Proofing

- Metric ID: `081`
- Metric Name: Fresh Logic Proofing
- Category: Test Regression/Coverage Analysis / Coverage Delta / New Code Testing Validation
- Tool / Strategy: diff-cover
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk`
- Configuration if applicable: `coverage/lcov.info from nyc`
- Expected Behaviour: Covered scoring paths are the intended diff-cover surface after CI produces lcov.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `diff-cover` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 082: Structural Health Benchmarking

- Metric ID: `082`
- Metric Name: Structural Health Benchmarking
- Category: Test Regression/Coverage Analysis / Coverage Delta / Quality Improvement Measurement
- Tool / Strategy: diff-cover
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/taskScoringService.js`
- Module: `taskScoringService`
- Class/function: `backlogRisk`
- Configuration if applicable: `coverage/lcov.info from nyc`
- Expected Behaviour: Covered scoring paths are the intended diff-cover surface after CI produces lcov.
- Test Coverage: `tests/unit/taskScoring.test.js`
- Expected Testable Evidence: tool `diff-cover` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 083: All-Defs Coverage %

- Metric ID: `083`
- Metric Name: All-Defs Coverage %
- Category: Data Flow Testing / All Definition Coverage / Variable Definition Detection
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 084: Data Path Correlation

- Metric ID: `084`
- Metric Name: Data Path Correlation
- Category: Data Flow Testing / All Definition Coverage / Definition-Use Mapping
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 085: DU-Path Validation

- Metric ID: `085`
- Metric Name: DU-Path Validation
- Category: Data Flow Testing / All Definition Coverage / Coverage Measurement
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 086: Dead Data Identification

- Metric ID: `086`
- Metric Name: Dead Data Identification
- Category: Data Flow Testing / All Definition Coverage / Uncovered Definition Detection
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 087: Null and Boundary Flow Analysis

- Metric ID: `087`
- Metric Name: Null and Boundary Flow Analysis
- Category: Data Flow Testing / All Definition Coverage / Edge Case Handling
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 088: Audit Trail Verification

- Metric ID: `088`
- Metric Name: Audit Trail Verification
- Category: Data Flow Testing / All Definition Coverage / Reporting Validation
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 089: Data Processing Validation

- Metric ID: `089`
- Metric Name: Data Processing Validation
- Category: Data Flow Testing / All Uses Coverage / Computational Use Detection (C-Use)
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 090: Logic Influence Assessment

- Metric ID: `090`
- Metric Name: Logic Influence Assessment
- Category: Data Flow Testing / All Uses Coverage / Predicate Use Detection (P-Use)
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 091: Path Correlation Mapping

- Metric ID: `091`
- Metric Name: Path Correlation Mapping
- Category: Data Flow Testing / All Uses Coverage / Definition-Use Pair Identification
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 092: Comprehensive Data Proofing

- Metric ID: `092`
- Metric Name: Comprehensive Data Proofing
- Category: Data Flow Testing / All Uses Coverage / All-Uses Coverage Verification
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 093: Data Flow Gap Analysis

- Metric ID: `093`
- Metric Name: Data Flow Gap Analysis
- Category: Data Flow Testing / All Uses Coverage / Partial Uses Coverage Detection
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 094: Ambiguity Resolution

- Metric ID: `094`
- Metric Name: Ambiguity Resolution
- Category: Data Flow Testing / All Uses Coverage / Multiple Definitions Handling
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 095: Inter-procedural Tracking

- Metric ID: `095`
- Metric Name: Inter-procedural Tracking
- Category: Data Flow Testing / All Uses Coverage / Cross-Function Use Detection
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 096: Ghost Use Identification

- Metric ID: `096`
- Metric Name: Ghost Use Identification
- Category: Data Flow Testing / All Uses Coverage / Unreachable Use Detection
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 097: Data Integrity Audit

- Metric ID: `097`
- Metric Name: Data Integrity Audit
- Category: Data Flow Testing / All Uses Coverage / Coverage Reporting Validation
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 098: All-Uses Coverage %

- Metric ID: `098`
- Metric Name: All-Uses Coverage %
- Category: Data Flow Testing / All Uses Coverage / Variable Use Detection
- Tool / Strategy: ESLint (eslint-scope) + nyc
- JavaScript/Node.js Version: JS V12-V26
- Source File: `src/services/projectService.js`
- Module: `ProjectService`
- Class/function: `riskForOwner`
- Configuration if applicable: `.eslintrc.js + .nycrc.json`
- Expected Behaviour: Uses of loaded tasks after listByProjectIds (no per-id query in loop); eslint-scope + nyc observe defs/uses.
- Test Coverage: `tests/integration/projectPersistence.test.js`
- Expected Testable Evidence: tool `ESLint (eslint-scope) + nyc` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 099: Code Churn Score

- Metric ID: `099`
- Metric Name: Code Churn Score
- Category: Development Process Analysis / Code Churn / Risk-Based Testing Prioritization
- Tool / Strategy: pydriller
- JavaScript/Node.js Version: process (not a Node runtime)
- Source File: `scripts/git_churn.py`
- Module: `git_churn`
- Class/function: `via_git`
- Configuration if applicable: `git log --numstat`
- Expected Behaviour: Commit churn is measurable from git history; pydriller is optional.
- Test Coverage: `scripts/git_churn.py`
- Expected Testable Evidence: tool `pydriller` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 100: Impact-Driven Verification

- Metric ID: `100`
- Metric Name: Impact-Driven Verification
- Category: Development Process Analysis / Code Churn / Regression Testing Focus
- Tool / Strategy: pydriller
- JavaScript/Node.js Version: process (not a Node runtime)
- Source File: `scripts/git_churn.py`
- Module: `git_churn`
- Class/function: `via_git`
- Configuration if applicable: `git log --numstat`
- Expected Behaviour: Commit churn is measurable from git history; pydriller is optional.
- Test Coverage: `scripts/git_churn.py`
- Expected Testable Evidence: tool `pydriller` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 101: Fault Probability Modeling

- Metric ID: `101`
- Metric Name: Fault Probability Modeling
- Category: Development Process Analysis / Code Churn / Defect Prediction
- Tool / Strategy: pydriller
- JavaScript/Node.js Version: process (not a Node runtime)
- Source File: `scripts/git_churn.py`
- Module: `git_churn`
- Class/function: `via_git`
- Configuration if applicable: `git log --numstat`
- Expected Behaviour: Commit churn is measurable from git history; pydriller is optional.
- Test Coverage: `scripts/git_churn.py`
- Expected Testable Evidence: tool `pydriller` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 102: Validation Suite Updates

- Metric ID: `102`
- Metric Name: Validation Suite Updates
- Category: Development Process Analysis / Code Churn / Test Case Maintenance Identification
- Tool / Strategy: pydriller
- JavaScript/Node.js Version: process (not a Node runtime)
- Source File: `scripts/git_churn.py`
- Module: `git_churn`
- Class/function: `via_git`
- Configuration if applicable: `git log --numstat`
- Expected Behaviour: Commit churn is measurable from git history; pydriller is optional.
- Test Coverage: `scripts/git_churn.py`
- Expected Testable Evidence: tool `pydriller` analyses the cited source/configuration and stores a genuine result in the Testable database.

## Metric 103: Side Effect Mapping

- Metric ID: `103`
- Metric Name: Side Effect Mapping
- Category: Development Process Analysis / Code Churn / Change Impact Analysis
- Tool / Strategy: pydriller
- JavaScript/Node.js Version: process (not a Node runtime)
- Source File: `scripts/git_churn.py`
- Module: `git_churn`
- Class/function: `via_git`
- Configuration if applicable: `git log --numstat`
- Expected Behaviour: Commit churn is measurable from git history; pydriller is optional.
- Test Coverage: `scripts/git_churn.py`
- Expected Testable Evidence: tool `pydriller` analyses the cited source/configuration and stores a genuine result in the Testable database.
