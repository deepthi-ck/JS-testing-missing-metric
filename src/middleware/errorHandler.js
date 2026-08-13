"use strict";

var access = require("../security/accessGuard");

function sendJson(res, statusCode, body) {
  var payload = JSON.stringify(body);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(payload);
}

function handleError(res, err) {
  if (err && err.name === "DomainError") {
    sendJson(res, err.statusCode || 400, { error: err.message });
    return;
  }
  sendJson(res, 500, { error: "internal" });
}

module.exports = { sendJson: sendJson, handleError: handleError, DomainError: access.DomainError };
