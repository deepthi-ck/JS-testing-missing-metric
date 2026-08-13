"use strict";

var createApp = require("./app").createApp;

var app = createApp({});
app.server.listen(app.port, function () {
  console.log("JS-Testing listening on " + app.port);
});
