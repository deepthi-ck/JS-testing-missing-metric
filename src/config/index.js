"use strict";

module.exports = {
  port: Number(process.env.PORT || 3000),
  demoPassword: process.env.JS_TESTING_DEMO_PASSWORD || ""
};
