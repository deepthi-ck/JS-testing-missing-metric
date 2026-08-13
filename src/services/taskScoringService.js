"use strict";

/**
 * Linear O(n) scoring. One loop, cyclomatic complexity well under 15 (lizard gate).
 */
function backlogRisk(tasks) {
  if (!tasks || tasks.length === 0) {
    return 0;
  }
  var openPoints = 0;
  var blocked = 0;
  var highPriority = 0;
  var i;
  var task;
  for (i = 0; i < tasks.length; i += 1) {
    task = tasks[i];
    if (task.status === "OPEN" || task.status === "IN_PROGRESS") {
      openPoints += task.storyPoints;
    }
    if (task.status === "BLOCKED") {
      blocked += 1;
    }
    if (task.priority <= 2) {
      highPriority += 1;
    }
  }
  var risk = openPoints + blocked * 5 + highPriority * 2;
  if (risk > 100) {
    return 100;
  }
  return Math.max(risk, 0);
}

function slaBand(risk, criticalProject, executiveSponsor) {
  if (risk >= 80 && criticalProject) {
    return "P1";
  }
  if (risk >= 50 || executiveSponsor) {
    return "P2";
  }
  if (risk >= 20) {
    return "P3";
  }
  return "P4";
}

module.exports = { backlogRisk: backlogRisk, slaBand: slaBand };
