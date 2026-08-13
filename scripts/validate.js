"use strict";

var fs = require("fs");
var path = require("path");

var root = path.join(__dirname, "..");
var required = [
  "package.json",
  "package-lock.json",
  ".nvmrc",
  "src/app.js",
  "src/server.js",
  "docs/metric-coverage.md",
  "docs/tool-coverage.md",
  "docs/version-compatibility.md",
  "docs/confidence-engine-coverage.md",
  "docs/security-coverage.md",
  "docs/testable-execution.md",
  "infrastructure/terraform/main.tf",
  ".github/workflows/ci.yml"
];
var missing = [];
var i;
for (i = 0; i < required.length; i += 1) {
  if (!fs.existsSync(path.join(root, required[i]))) {
    missing.push(required[i]);
  }
}
if (missing.length > 0) {
  console.error("Missing required files:\n" + missing.join("\n"));
  process.exit(1);
}
console.log("JS-Testing validate: " + required.length + " required files present");
