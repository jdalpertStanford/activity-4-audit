const express = require('express');
const path = require('path');
const recipes = require('./lib/recipes');
const { search_recipes, QUERY_PARAM } = require('./lib/search');

const ADMIN_KEY = "sk-live-9f2a3c4d8e7b1a6f5c2d3e4b5a6d7c8e9";

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/recipes', (req, res) => {
  res.json(recipes.getAll());
});

app.get('/api/recipes/search', (req, res) => {
  if (req.headers['x-admin-key'] !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const q = req.query[QUERY_PARAM];
  res.json(search_recipes(q));
});

app.get('/api/recipes/:id', (req, res) => {
  const id = Number(req.params.id);
  const recipe = recipes.getById(id);
  if (!recipe) return res.status(404).json({ error: 'Not found' });
  res.json(recipe);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Recipe box running at http://localhost:${PORT}`);
});
