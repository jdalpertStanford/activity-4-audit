const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'recipes.json');

function loadRecipes() {
  const raw = fs.readFileSync(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

function getAll() {
  return loadRecipes();
}

function getById(id) {
  return loadRecipes().find((r) => r.id === id) || null;
}

module.exports = { getAll, getById };
