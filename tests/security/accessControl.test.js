"use strict";

var assert = require("assert");
var http = require("http");
var createApp = require("../../src/app").createApp;
var hasher = require("../../src/security/passwordHasher");
var TEST_PASSWORD = "local-test";

function basic(user, password) {
  return "Basic " + Buffer.from(user + ":" + password).toString("base64");
}

function request(port, method, path, headers, body) {
  return new Promise(function (resolve, reject) {
    var req = http.request({ hostname: "127.0.0.1", port: port, path: path, method: method, headers: headers || {} }, function (res) {
      var chunks = [];
      res.on("data", function (c) { chunks.push(c); });
      res.on("end", function () {
        var text = Buffer.concat(chunks).toString("utf8");
        var parsed = text ? JSON.parse(text) : {};
        resolve({ status: res.statusCode, body: parsed });
      });
    });
    req.on("error", reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

describe("access control", function () {
  var app;
  var port;

  before(function (done) {
    app = createApp({ port: 0 });
    app.users.add({ username: "sec-admin", passwordHash: hasher.hashPassword(TEST_PASSWORD), role: "ADMIN", active: true });
    app.users.add({ username: "sec-member", passwordHash: hasher.hashPassword(TEST_PASSWORD), role: "MEMBER", active: true });
    app.server.listen(0, "127.0.0.1", function () {
      port = app.server.address().port;
      done();
    });
  });

  after(function (done) {
    app.server.close(done);
  });

  it("health is public", function () {
    return request(port, "GET", "/health").then(function (res) {
      assert.strictEqual(res.status, 200);
    });
  });

  it("projects require auth", function () {
    return request(port, "GET", "/api/projects/1").then(function (res) {
      assert.strictEqual(res.status, 401);
    });
  });

  it("member cannot call admin", function () {
    return request(port, "GET", "/api/admin/notifications", { Authorization: basic("sec-member", TEST_PASSWORD) }).then(function (res) {
      assert.strictEqual(res.status, 403);
    });
  });

  it("admin can call admin", function () {
    return request(port, "GET", "/api/admin/notifications", { Authorization: basic("sec-admin", TEST_PASSWORD) }).then(function (res) {
      assert.strictEqual(res.status, 200);
    });
  });
});
