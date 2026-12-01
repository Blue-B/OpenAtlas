/*!
 * OpenAtlas data registry.
 * Load order: _core.js → categories.js → <category>.js files → app.js
 * Every data file calls OpenAtlas.add(categoryId, items).
 */
(function (root) {
  'use strict';
  var atlas = root.OpenAtlas || {};
  atlas.version = '1.0.0';
  atlas.categories = atlas.categories || [];
  atlas.items = atlas.items || {};

  atlas.defineCategories = function (list) {
    atlas.categories = list;
    list.forEach(function (c) { atlas.items[c.id] = atlas.items[c.id] || []; });
  };

  atlas.add = function (categoryId, list) {
    if (!atlas.items[categoryId]) atlas.items[categoryId] = [];
    list.forEach(function (item) {
      item.category = categoryId;
      atlas.items[categoryId].push(item);
    });
  };

  atlas.all = function () {
    return atlas.categories.reduce(function (acc, c) {
      return acc.concat(atlas.items[c.id] || []);
    }, []);
  };

  root.OpenAtlas = atlas;
})(typeof window !== 'undefined' ? window : globalThis);
