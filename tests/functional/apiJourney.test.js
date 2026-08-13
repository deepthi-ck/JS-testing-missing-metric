"use strict";

var assert = require("assert");
var http = require("http");
var createApp = require("../../src/app").createApp;
var hasher = require("../../src/security/passwordHasher");

function basic(user, password) {
  return "Basic " + Buffer.from(user + ":" + password).toString("base64");
}

function request(port, method, path, headers, body) {
  return new Promise(function (resolve, reject) {
    var req = http.request({ hostname: "127.0.0.1", port: port, path: path, method: method, headers: headers || {} }, function (res) {
      var chunks = [];
      res.on("data", function (c) { chunks.push(c); });
      res.on("end", function () {
        resolve({ status: res.statusCode, body: JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}") });
      });
    });
    req.on("error", reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

describe("api journey", function () {
  var app;
  var port;

  before(function (done) {
    app = createApp({ port: 0 });
    app.users.add({ username: "fn-manager", passwordHash: hasher.hashPassword("local-test"), role: "MANAGER", active: true });
    app.server.listen(0, "127.0.0.1", function () {
      port = app.server.address().port;
      done();
    });
  });

  after(function (done) {
    app.server.close(done);
  });

  it("creates project then task then lists", function () {
    var headers = { Authorization: basic("fn-manager", "local-test"), "Content-Type": "application/json" };
    return request(port, "POST", "/api/projects", headers, { name: "Roadmap", description: "Q3" }).then(function (created) {
      assert.strictEqual(created.status, 200);
      return request(port, "POST", "/api/projects/" + created.body.id + "/tasks", headers, { title: "Design schema", storyPoints: 5, priority: 2 });
    }).then(function (task) {
      assert.strictEqual(task.status, 200);
      return request(port, "GET", "/api/projects/" + task.body.projectId + "/tasks", headers);
    }).then(function (listed) {
      assert.strictEqual(listed.status, 200);
      assert.strictEqual(listed.body[0].title, "Design schema");
    });
  });
});
