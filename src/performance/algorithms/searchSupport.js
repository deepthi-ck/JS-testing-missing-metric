"use strict";

function filterAndSort(titles, query) {
  return require("../../services/reportingService").filterAndSort(titles, query);
}

module.exports = { filterAndSort: filterAndSort };
