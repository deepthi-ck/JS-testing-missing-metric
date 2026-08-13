"use strict";

/**
 * Shared-state mutations go through this mutex so concurrency analysis sees a lock.
 */
function Mutex() {
  this.locked = false;
  this.waiters = [];
}

Mutex.prototype.acquire = function () {
  var self = this;
  return new Promise(function (resolve) {
    if (!self.locked) {
      self.locked = true;
      resolve();
      return;
    }
    self.waiters.push(resolve);
  });
};

Mutex.prototype.release = function () {
  if (this.waiters.length > 0) {
    var next = this.waiters.shift();
    next();
    return;
  }
  this.locked = false;
};

module.exports = { Mutex: Mutex };
