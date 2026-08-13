"use strict";

var auth = require("../middleware/authentication");
var errors = require("../middleware/errorHandler");
var validation = require("../middleware/validation");

function TaskController(tasks) {
  this.tasks = tasks;
}

TaskController.prototype.create = function (req, res, users, projectId) {
  var self = this;
  var user = auth.authenticate(users, req.headers.authorization);
  if (!user) {
    errors.sendJson(res, 401, { error: "unauthorized" });
    return;
  }
  validation.readJson(req, function (err, body) {
    if (err) {
      errors.sendJson(res, 400, { error: "invalid json" });
      return;
    }
    try {
      var task = self.tasks.create(
        user.username,
        projectId,
        body.title,
        body.storyPoints || 1,
        body.priority || 3
      );
      errors.sendJson(res, 200, {
        id: task.id,
        projectId: task.projectId,
        title: task.title,
        status: task.status,
        storyPoints: task.storyPoints,
        priority: task.priority
      });
    } catch (ex) {
      errors.handleError(res, ex);
    }
  });
};

TaskController.prototype.list = function (req, res, users, projectId) {
  var user = auth.authenticate(users, req.headers.authorization);
  if (!user) {
    errors.sendJson(res, 401, { error: "unauthorized" });
    return;
  }
  var rows = this.tasks.listForProject(projectId);
  var out = [];
  var i;
  for (i = 0; i < rows.length; i += 1) {
    out.push({
      id: rows[i].id,
      projectId: rows[i].projectId,
      title: rows[i].title,
      status: rows[i].status,
      storyPoints: rows[i].storyPoints,
      priority: rows[i].priority
    });
  }
  errors.sendJson(res, 200, out);
};

module.exports = { TaskController: TaskController };
