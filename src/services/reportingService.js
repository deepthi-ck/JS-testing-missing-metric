"use strict";

function filterAndSort(titles, query) {
  var needle = query ? String(query).toLowerCase() : "";
  var matches = [];
  var i;
  var title;
  for (i = 0; i < titles.length; i += 1) {
    title = titles[i];
    if (title && title.toLowerCase().indexOf(needle) !== -1) {
      matches.push(title);
    }
  }
  matches.sort();
  return matches;
}

module.exports = { filterAndSort: filterAndSort };
