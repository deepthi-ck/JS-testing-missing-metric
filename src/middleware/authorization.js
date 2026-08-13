"use strict";

function requireRole(user, role) {
  return user && user.role === role;
}

module.exports = { requireRole: requireRole };
