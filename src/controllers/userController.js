"use strict";

var auth = require("../middleware/authentication");
var roles = require("../middleware/authorization");
var errors = require("../middleware/errorHandler");

function UserController(notifications) {
  this.notifications = notifications;
}

UserController.prototype.adminNotifications = function (req, res, users) {
  var user = auth.authenticate(users, req.headers.authorization);
  if (!user) {
    errors.sendJson(res, 401, { error: "unauthorized" });
    return;
  }
  if (!roles.requireRole(user, "ADMIN")) {
    errors.sendJson(res, 403, { error: "forbidden" });
    return;
  }
  errors.sendJson(res, 200, { events: this.notifications.drain(50) });
};

module.exports = { UserController: UserController };
