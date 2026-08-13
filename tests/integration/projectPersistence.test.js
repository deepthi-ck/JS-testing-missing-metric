"use strict";

var assert = require("assert");
var db = require("../../src/config/database");
var UserRepository = require("../../src/repositories/userRepository").UserRepository;
var ProjectRepository = require("../../src/repositories/projectRepository").ProjectRepository;
var TaskRepository = require("../../src/repositories/taskRepository").TaskRepository;
var ProjectService = require("../../src/services/projectService").ProjectService;
var hasher = require("../../src/security/passwordHasher");
var agg = require("../../src/performance/database/taskQueryAggregator");

describe("project persistence", function () {
  it("creates a project and prefetches tasks", function () {
    var store = db.createStore();
    var users = new UserRepository(store);
    var projects = new ProjectRepository(store);
    var tasks = new TaskRepository(store);
    users.add({ username: "mgr-it", passwordHash: hasher.hashPassword("local-test"), role: "MANAGER", active: true });
    var service = new ProjectService(users, projects, tasks);
    var created = service.create("mgr-it", "Atlas", "Delivery");
    tasks.add({ projectId: created.id, title: "Write API", storyPoints: 5, priority: 2 });
    var loaded = tasks.listByProject(created.id);
    assert.strictEqual(loaded.length, 1);
    assert.ok(service.riskForOwner(created.ownerId) > 0);
    assert.strictEqual(agg.pointsByStatus(loaded).OPEN, 5);
  });
});
