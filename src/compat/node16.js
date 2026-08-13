"use strict";

/** JS V16 / Node.js 16 — AbortController, timers/promises. */
module.exports = {
  testableVersion: "JS V16",
  node: "16",
  withTimeout: function (ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }
};
