"use strict";

var access = require("../security/accessGuard");
var logger = require("../utils/safeLogger");
var scoring = require("./taskScoringService");

function ProjectService(users, projects, tasks) {
  this.users = users;
  this.projects = projects;
  this.tasks = tasks;
}

ProjectService.prototype.create = function (actor, name, description) {
  var user = this.users.findByUsername(actor);
  access.requireActive(user);
  var project = this.projects.add({ name: name, description: description, ownerId: user.id });
  logger.info("project_created", { projectId: project.id });
  return project;
};

ProjectService.prototype.get = function (id) {
  var project = this.projects.get(id);
  if (!project) {
    throw new access.DomainError("project not found", 404);
  }
  return project;
};

ProjectService.prototype.riskForOwner = function (ownerId) {
  var owned = this.projects.listByOwner(ownerId);
  var ids = [];
  var i;
  for (i = 0; i < owned.length; i += 1) {
    ids.push(owned[i].id);
  }
  if (ids.length === 0) {
    return 0;
  }
  var loaded = this.tasks.listByProjectIds(ids);
  return scoring.backlogRisk(loaded);
};

module.exports = { ProjectService: ProjectService };
