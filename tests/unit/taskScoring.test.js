"use strict";

var assert = require("assert");
var scoring = require("../../src/services/taskScoringService");

describe("taskScoringService", function () {
  it("empty backlog is zero", function () {
    assert.strictEqual(scoring.backlogRisk([]), 0);
  });

  it("open and blocked increase risk", function () {
    var tasks = [
      { status: "OPEN", storyPoints: 8, priority: 3 },
      { status: "BLOCKED", storyPoints: 1, priority: 1 }
    ];
    assert.strictEqual(scoring.backlogRisk(tasks), 8 + 5 + 2);
  });

  it("caps at 100", function () {
    assert.strictEqual(scoring.backlogRisk([{ status: "OPEN", storyPoints: 200, priority: 1 }]), 100);
  });

  it("covers SLA bands", function () {
    assert.strictEqual(scoring.slaBand(80, true, false), "P1");
    assert.strictEqual(scoring.slaBand(50, false, false), "P2");
    assert.strictEqual(scoring.slaBand(10, false, true), "P2");
    assert.strictEqual(scoring.slaBand(20, false, false), "P3");
    assert.strictEqual(scoring.slaBand(0, false, false), "P4");
  });
});
