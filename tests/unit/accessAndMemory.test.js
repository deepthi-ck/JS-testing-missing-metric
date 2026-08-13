"use strict";

var assert = require("assert");
var access = require("../../src/security/accessGuard");
var validator = require("../../src/validators/taskRequestValidator");
var memory = require("../../src/performance/memory/boundedProcessor");
var search = require("../../src/performance/algorithms/searchSupport");

describe("access and validation", function () {
  it("admin can manage any project", function () {
    assert.strictEqual(access.canManageProject({ id: 1, role: "ADMIN", active: true }, 99), true);
  });

  it("rejects inactive users", function () {
    assert.throws(function () {
      access.requireActive(null);
    });
  });

  it("sanitizer rejects markup", function () {
    assert.strictEqual(validator.sanitizeText(" backlog "), "backlog");
    assert.throws(function () {
      validator.sanitizeText("<script>");
    });
  });
});

describe("memory and search", function () {
  it("bounds streamed rows", function () {
    assert.deepStrictEqual(memory.streamRows("a\nb\nc\n", 2), ["a", "b"]);
  });

  it("filters linearly", function () {
    assert.deepStrictEqual(search.filterAndSort(["Beta", "Alpha", "Gamma"], "lph"), ["Alpha"]);
  });
});
