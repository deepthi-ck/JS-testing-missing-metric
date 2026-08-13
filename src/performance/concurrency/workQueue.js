"use strict";

var Mutex = require("./mutex").Mutex;

function WorkQueue() {
  this.pending = [];
  this.processed = 0;
  this.mutex = new Mutex();
}

WorkQueue.prototype.submit = function (message) {
  var self = this;
  return this.mutex.acquire().then(function () {
    self.pending.push(message);
    self.mutex.release();
  });
};

WorkQueue.prototype.drain = function (max) {
  var self = this;
  return this.mutex.acquire().then(function () {
    var take = Math.max(max, 0);
    var out = self.pending.splice(0, take);
    self.processed += out.length;
    self.mutex.release();
    return out;
  });
};

WorkQueue.prototype.submitSync = function (message) {
  this.pending.push(message);
};

WorkQueue.prototype.drainSync = function (max) {
  var take = Math.max(max, 0);
  var out = this.pending.splice(0, take);
  this.processed += out.length;
  return out;
};

module.exports = { WorkQueue: WorkQueue };
