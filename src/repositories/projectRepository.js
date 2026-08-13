"use strict";

var ProjectModel = require("../models/projectModel").ProjectModel;

function ProjectRepository(store) {
  this.store = store;
}

ProjectRepository.prototype.add = function (fields) {
  var project = new ProjectModel({
    id: this.store.nextProjectId,
    name: fields.name,
    description: fields.description,
    ownerId: fields.ownerId
  });
  this.store.nextProjectId += 1;
  this.store.projects.push(project);
  return project;
};

ProjectRepository.prototype.get = function (id) {
  var i;
  for (i = 0; i < this.store.projects.length; i += 1) {
    if (this.store.projects[i].id === id) {
      return this.store.projects[i];
    }
  }
  return null;
};

ProjectRepository.prototype.listByOwner = function (ownerId) {
  var out = [];
  var i;
  for (i = 0; i < this.store.projects.length; i += 1) {
    if (this.store.projects[i].ownerId === ownerId) {
      out.push(this.store.projects[i]);
    }
  }
  return out;
};

module.exports = { ProjectRepository };
