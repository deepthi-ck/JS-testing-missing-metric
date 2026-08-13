"use strict";

var spawn = require("child_process").spawn;
var child = spawn("npx", ["mocha", "tests/**/*.test.js", "--timeout", "10000"], {
  stdio: "inherit",
  shell: true
});
child.on("exit", function (code) {
  process.exit(code || 0);
});
