"use strict";

/** JS V12 / Node.js 12 — matrix verbatim. Features: async/await, classes, Map/Set. */
module.exports = {
  testableVersion: "JS V12",
  node: "12",
  score: function (openPoints, blocked) {
    var risk = openPoints + blocked * 5;
    if (risk > 100) {
      return 100;
    }
    return risk < 0 ? 0 : risk;
  }
};
