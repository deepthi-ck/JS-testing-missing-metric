"use strict";

var hasher = require("../security/passwordHasher");

function parseBasicAuth(header) {
  if (!header || header.indexOf("Basic ") !== 0) {
    return null;
  }
  var encoded = header.slice(6);
  var decoded = Buffer.from(encoded, "base64").toString("utf8");
  var idx = decoded.indexOf(":");
  if (idx === -1) {
    return null;
  }
  return { username: decoded.slice(0, idx), password: decoded.slice(idx + 1) };
}

function authenticate(users, header) {
  var parsed = parseBasicAuth(header);
  if (!parsed) {
    return null;
  }
  var user = users.findByUsername(parsed.username);
  if (!user || !user.active) {
    return null;
  }
  var expected = hasher.hashPassword(parsed.password);
  if (!hasher.equalsFixedTime(expected, user.passwordHash)) {
    return null;
  }
  return user;
}

module.exports = { authenticate: authenticate, parseBasicAuth: parseBasicAuth };
