"use strict";

var UserModel = require("../models/userModel").UserModel;

function UserRepository(store) {
  this.store = store;
}

UserRepository.prototype.findByUsername = function (username) {
  var i;
  for (i = 0; i < this.store.users.length; i += 1) {
    if (this.store.users[i].username === username) {
      return this.store.users[i];
    }
  }
  return null;
};

UserRepository.prototype.add = function (fields) {
  var user = new UserModel({
    id: this.store.nextUserId,
    username: fields.username,
    passwordHash: fields.passwordHash,
    role: fields.role,
    active: fields.active
  });
  this.store.nextUserId += 1;
  this.store.users.push(user);
  return user;
};

module.exports = { UserRepository };
