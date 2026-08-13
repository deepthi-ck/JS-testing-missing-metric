"use strict";

var BLOCKED = {
  email: true,
  ssn: true,
  password: true,
  pan: true,
  dob: true,
  secret: true,
  token: true,
  apikey: true
};

function info(eventName, fields) {
  var parts = [eventName];
  var key;
  var compact;
  for (key in fields) {
    if (Object.prototype.hasOwnProperty.call(fields, key)) {
      compact = key.replace(/_/g, "").toLowerCase();
      if (BLOCKED[compact] || BLOCKED[key.toLowerCase()]) {
        continue;
      }
      parts.push(key + "=" + fields[key]);
    }
  }
  console.log(parts.join(" "));
}

module.exports = { info: info };
