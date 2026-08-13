"use strict";

function TaskModel(fields) {
  this.id = fields.id;
  this.projectId = fields.projectId;
  this.title = fields.title;
  this.status = fields.status || "OPEN";
  this.storyPoints = fields.storyPoints || 1;
  this.priority = fields.priority || 3;
}

module.exports = { TaskModel };
