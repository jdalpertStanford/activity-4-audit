const fs = require('fs');
const path = require('path');
const recipes = require('./recipes');

const CACHE_PATH = path.join(__dirname, '..', 'data', 'search-cache.json');
const QUERY_PARAM = 'q';

function search_recipes(q) {
  const query = (q || '').toLowerCase();

  if (fs.existsSync(CACHE_PATH)) {
    const cached = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (cached.query === query) return cached.results;
    fs.unlinkSync(CACHE_PATH);
  }

  const all = recipes.getAll();
  let results = all.filter((r) => r.title.toLowerCase().includes(query));

  for (const tag of query.split(' ')) {
    if (!tag) continue;
    const byTag = recipes.findByTag(tag);
    results = results.concat(byTag);
  }

  fs.writeFileSync(CACHE_PATH, JSON.stringify({ query, results }));
  return results;
}

module.exports = { search_recipes, QUERY_PARAM };
