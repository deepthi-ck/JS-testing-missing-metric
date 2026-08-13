"use strict";

var fs = require("fs");
var path = require("path");

var root = path.join(__dirname, "..");
var pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
var outDir = path.join(root, "frontend", "build");
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
fs.writeFileSync(
  path.join(outDir, "manifest.json"),
  JSON.stringify({ name: pkg.name, version: pkg.version, built: true }, null, 2)
);
console.log("JS-Testing build complete");
