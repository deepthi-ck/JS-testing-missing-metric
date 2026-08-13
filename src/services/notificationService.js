"use strict";

function NotificationService(queue) {
  this.queue = queue;
}

NotificationService.prototype.submit = function (message) {
  this.queue.submitSync(message);
};

NotificationService.prototype.drain = function (max) {
  return this.queue.drainSync(max);
};

module.exports = { NotificationService: NotificationService };
