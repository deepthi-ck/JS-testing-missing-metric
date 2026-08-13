# Version compatibility

Source: `Testable_Language_Version_Matrix_Verbatim_Fixed.xlsx` → **Tool Matrix by Language** → JavaScript **Supported Version** cells (verbatim).

The matrix lists exactly these nine JavaScript / Node.js identifiers. They match the requested Testable labels **JS V12 … JS V26** without renaming.

| Testable Version | Actual Node.js Version | ECMAScript Support | Project/Source | Features |
|---|---|---|---|---|
| JS V12 | Node.js 12 | ES2019-era (async/await, classes, Map/Set) | `src/compat/node12.js` + Node-12-safe `src/` | CommonJS, callbacks, Promises, async/await, classes, iterators, template literals |
| JS V14 | Node.js 14 | Optional chaining / nullish coalescing | `src/compat/node14.js`, `src/compat/node14-optional.js` | `?.` / `??` isolated so Node 12 can still parse the primary tree |
| JS V16 | Node.js 16 | AbortController, timers/promises | `src/compat/node16.js` | timeout helper via `setTimeout` Promise |
| JS V18 | Node.js 18 | global `fetch`, test runner | `src/compat/node18.js`; CI matrix | `hasFetch` probe |
| JS V20 | Node.js 20 | current LTS | `src/compat/node20.js`, `.nvmrc` | primary local/CI runtime |
| JS V21 | Node.js 21 | current odd-line | `src/compat/node21.js` | jscpd / eslint-plugin-security / nyc+mocha matrix row |
| JS V22 | Node.js 22 | current | `src/compat/node22.js`; CI matrix | npm ls / npm audit matrix row |
| JS V24 | Node.js 24 | current | `src/compat/node24.js` | eslint / npm ls matrix row |
| JS V26 | Node.js 26 | current | `src/compat/node26.js` | jscpd / eslint / StrykerJS matrix row |

Mapping rule used: Testable **JS Vn** = matrix **Node.js n**. That mapping is taken from the matrix Supported Version cells, not assumed independently of the spreadsheet.

## Runtime this repository targets

| Constraint | Value |
|---|---|
| Primary application syntax | Node 12-safe CommonJS in `src/` (except `src/compat/`) |
| `.nvmrc` | `20` |
| `package.json` engines | `node >=12` |
| CI | Node 18, 20, 22 |
| Mocha 10 | runs on CI Node versions; not claimed as a Node 12 test runner |
| Isolated modern syntax | `src/compat/node14-optional.js` (`?.`, `??`) |

Primary source avoids optional chaining, nullish coalescing, and other post-Node-12 syntax so Lizard and older parsers can still analyse the application tree.
