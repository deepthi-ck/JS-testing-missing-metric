"use strict";

var assert = require("assert");
var WorkQueue = require("../../src/performance/concurrency/workQueue").WorkQueue;
var memory = require("../../src/performance/memory/boundedProcessor");

describe("concurrency and memory", function () {
  it("mutex serializes queue mutations", function () {
    var queue = new WorkQueue();
    return Promise.all([
      queue.submit("a"),
      queue.submit("b"),
      queue.submit("c")
    ]).then(function () {
      return queue.drain(3);
    }).then(function (out) {
      assert.strictEqual(out.length, 3);
    });
  });

  it("bounded map stays small", function () {
    assert.deepStrictEqual(memory.boundedMap([1, 2, 3, 4], 2, function (n) { return n * 2; }), [2, 4]);
  });
});
