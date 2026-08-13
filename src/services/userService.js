"use strict";

var hasher = require("../security/passwordHasher");

function UserService(users) {
  this.users = users;
}

UserService.prototype.register = function (username, passwordHash, role) {
  return this.users.add({
    username: username,
    passwordHash: passwordHash || hasher.hashPassword("unused"),
    role: role || "MEMBER",
    active: true
  });
};

module.exports = { UserService: UserService };
