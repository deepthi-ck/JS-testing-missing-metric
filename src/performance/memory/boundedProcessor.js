"use strict";

function streamRows(payload, maxRows) {
  var rows = [];
  var lines = String(payload).split(/\r?\n/);
  var i;
  var line;
  for (i = 0; i < lines.length && rows.length < maxRows; i += 1) {
    line = lines[i].replace(/^\s+|\s+$/g, "");
    if (line) {
      rows.push(line);
    }
  }
  return rows;
}

function boundedMap(input, max, mapper) {
  var limit = Math.min(input.length, max);
  var out = [];
  var i;
  for (i = 0; i < limit; i += 1) {
    out.push(mapper(input[i]));
  }
  return out;
}

module.exports = { streamRows: streamRows, boundedMap: boundedMap };
