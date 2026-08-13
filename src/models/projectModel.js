"use strict";

function ProjectModel(fields) {
  this.id = fields.id;
  this.name = fields.name;
  this.description = fields.description || "";
  this.ownerId = fields.ownerId;
  this.status = fields.status || "ACTIVE";
}

module.exports = { ProjectModel };
