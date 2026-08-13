"use strict";

function pointsByStatus(loaded) {
  var totals = {};
  var i;
  var task;
  for (i = 0; i < loaded.length; i += 1) {
    task = loaded[i];
    if (!totals[task.status]) {
      totals[task.status] = 0;
    }
    totals[task.status] += task.storyPoints;
  }
  return totals;
}

module.exports = { pointsByStatus: pointsByStatus };
