"use strict";

var access = require("../security/accessGuard");

function validateTitle(title) {
  if (!title || String(title).trim() === "" || String(title).length > 200) {
    throw new access.DomainError("invalid title", 400);
  }
}

function validatePriority(priority) {
  if (priority < 1 || priority > 5) {
    throw new access.DomainError("priority out of range", 400);
  }
}

function sanitizeText(raw) {
  if (raw === null || raw === undefined) {
    throw new access.DomainError("missing text", 400);
  }
  var trimmed = String(raw).trim();
  if (trimmed.length === 0 || trimmed.length > 500 || trimmed.indexOf("<") !== -1 || trimmed.indexOf(">") !== -1) {
    throw new access.DomainError("invalid text", 400);
  }
  return trimmed;
}

module.exports = {
  validateTitle: validateTitle,
  validatePriority: validatePriority,
  sanitizeText: sanitizeText
};
