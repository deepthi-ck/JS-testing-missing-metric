"use strict";

function UserModel(fields) {
  this.id = fields.id;
  this.username = fields.username;
  this.passwordHash = fields.passwordHash;
  this.role = fields.role || "MEMBER";
  this.active = fields.active !== false;
}

module.exports = { UserModel };
