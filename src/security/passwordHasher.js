"use strict";

var crypto = require("crypto");

function hashPassword(value) {
  return crypto.createHash("sha256").update(String(value), "utf8").digest("hex");
}

function equalsFixedTime(left, right) {
  var a = Buffer.from(String(left), "utf8");
  var b = Buffer.from(String(right), "utf8");
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(a, b);
}

module.exports = { hashPassword: hashPassword, equalsFixedTime: equalsFixedTime };
