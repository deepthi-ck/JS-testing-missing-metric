"use strict";

var TaskModel = require("../models/taskModel").TaskModel;

function TaskRepository(store) {
  this.store = store;
}

TaskRepository.prototype.add = function (fields) {
  var task = new TaskModel({
    id: this.store.nextTaskId,
    projectId: fields.projectId,
    title: fields.title,
    storyPoints: fields.storyPoints,
    priority: fields.priority,
    status: fields.status
  });
  this.store.nextTaskId += 1;
  this.store.tasks.push(task);
  return task;
};

TaskRepository.prototype.listByProject = function (projectId) {
  var out = [];
  var i;
  for (i = 0; i < this.store.tasks.length; i += 1) {
    if (this.store.tasks[i].projectId === projectId) {
      out.push(this.store.tasks[i]);
    }
  }
  return out;
};

TaskRepository.prototype.listByProjectIds = function (projectIds) {
  var idSet = {};
  var i;
  var out = [];
  for (i = 0; i < projectIds.length; i += 1) {
    idSet[projectIds[i]] = true;
  }
  for (i = 0; i < this.store.tasks.length; i += 1) {
    if (idSet[this.store.tasks[i].projectId]) {
      out.push(this.store.tasks[i]);
    }
  }
  return out;
};

module.exports = { TaskRepository };
