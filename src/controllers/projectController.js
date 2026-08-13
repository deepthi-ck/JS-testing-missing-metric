"use strict";

var auth = require("../middleware/authentication");
var errors = require("../middleware/errorHandler");
var validator = require("../validators/taskRequestValidator");

function ProjectController(projects) {
  this.projects = projects;
}

ProjectController.prototype.create = function (req, res, users) {
  var self = this;
  var user = auth.authenticate(users, req.headers.authorization);
  if (!user) {
    errors.sendJson(res, 401, { error: "unauthorized" });
    return;
  }
  require("../middleware/validation").readJson(req, function (err, body) {
    if (err) {
      errors.sendJson(res, 400, { error: "invalid json" });
      return;
    }
    try {
      var name = validator.sanitizeText(body.name);
      var project = self.projects.create(user.username, name, body.description || "");
      errors.sendJson(res, 200, {
        id: project.id,
        name: project.name,
        status: project.status,
        ownerId: project.ownerId
      });
    } catch (ex) {
      errors.handleError(res, ex);
    }
  });
};

ProjectController.prototype.get = function (req, res, users, id) {
  var user = auth.authenticate(users, req.headers.authorization);
  if (!user) {
    errors.sendJson(res, 401, { error: "unauthorized" });
    return;
  }
  try {
    var project = this.projects.get(id);
    errors.sendJson(res, 200, {
      id: project.id,
      name: project.name,
      status: project.status,
      ownerId: project.ownerId
    });
  } catch (ex) {
    errors.handleError(res, ex);
  }
};

module.exports = { ProjectController: ProjectController };
