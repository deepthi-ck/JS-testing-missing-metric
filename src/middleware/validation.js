"use strict";

function readJson(req, callback) {
  var chunks = [];
  req.on("data", function (chunk) {
    chunks.push(chunk);
  });
  req.on("end", function () {
    if (chunks.length === 0) {
      callback(null, {});
      return;
    }
    try {
      callback(null, JSON.parse(Buffer.concat(chunks).toString("utf8")));
    } catch (err) {
      callback(err);
    }
  });
}

module.exports = { readJson: readJson };
