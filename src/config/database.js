"use strict";

function createStore() {
  return {
    users: [],
    projects: [],
    tasks: [],
    nextUserId: 1,
    nextProjectId: 1,
    nextTaskId: 1
  };
}

module.exports = { createStore };
