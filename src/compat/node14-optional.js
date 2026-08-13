"use strict";

/**
 * Isolated JS V14 / Node.js 14 syntax evidence.
 * Optional chaining and nullish coalescing are not used in src/ application
 * code so Node 12 can still parse the primary tree.
 */
module.exports = {
  testableVersion: "JS V14",
  node: "14",
  label: function (task) {
    return task?.title ?? "untitled";
  }
};
