"use strict";

/** JS V14 / Node.js 14 — optional chaining and nullish coalescing. */
module.exports = {
  testableVersion: "JS V14",
  node: "14",
  label: function (task) {
    return (task && task.title) || "untitled";
  }
};
