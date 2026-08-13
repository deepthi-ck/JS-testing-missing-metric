"use strict";

function DomainError(message, statusCode) {
  this.message = message;
  this.statusCode = statusCode || 400;
  this.name = "DomainError";
}

function requireActive(user) {
  if (!user || !user.active) {
    throw new DomainError("inactive user", 403);
  }
}

function canManageProject(user, ownerId) {
  requireActive(user);
  if (user.role === "ADMIN") {
    return true;
  }
  return user.role === "MANAGER" && user.id === ownerId;
}

function assertCanManageProject(user, ownerId) {
  if (!canManageProject(user, ownerId)) {
    throw new DomainError("not allowed to manage this project", 403);
  }
}

module.exports = {
  DomainError: DomainError,
  requireActive: requireActive,
  canManageProject: canManageProject,
  assertCanManageProject: assertCanManageProject
};
