"use strict";

var access = require("../security/accessGuard");
var logger = require("../utils/safeLogger");
var validator = require("../validators/taskRequestValidator");

function TaskService(users, projects, tasks, notifications) {
  this.users = users;
  this.projects = projects;
  this.tasks = tasks;
  this.notifications = notifications;
}

TaskService.prototype.create = function (actor, projectId, title, points, priority) {
  validator.validateTitle(title);
  validator.validatePriority(priority);
  var user = this.users.findByUsername(actor);
  if (!user) {
    throw new access.DomainError("unknown user", 401);
  }
  var project = this.projects.get(projectId);
  if (!project) {
    throw new access.DomainError("project not found", 404);
  }
  access.assertCanManageProject(user, project.ownerId);
  if (points < 1 || points > 21) {
    throw new access.DomainError("story points out of range", 400);
  }
  var task = this.tasks.add({
    projectId: projectId,
    title: title,
    storyPoints: points,
    priority: priority
  });
  this.notifications.submit("task-created:" + task.id);
  logger.info("task_created", { taskId: task.id, projectId: projectId });
  return task;
};

TaskService.prototype.listForProject = function (projectId) {
  return this.tasks.listByProject(projectId);
};

module.exports = { TaskService: TaskService };
