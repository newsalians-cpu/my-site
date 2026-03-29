require('dotenv').config();
const express = require('express');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = process.env.PORT || 3000;

// Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── /api/* — dynamically load handlers from api/ directory
const API_DIR = path.join(__dirname, 'api');

app.all('/api/:handler', async (req, res) => {
  const handlerPath = path.join(API_DIR, `${req.params.handler}.js`);

  if (!fs.existsSync(handlerPath)) {
    return res.status(404).json({ error: `No handler found for /api/${req.params.handler}` });
  }

  try {
    // Clear require cache so edits are picked up on each request
    delete require.cache[require.resolve(handlerPath)];
    const handler = require(handlerPath);
    const fn = handler.default || handler;
    await fn(req, res);
  } catch (err) {
    console.error(`[/api/${req.params.handler}]`, err);
    res.status(500).json({ error: 'Handler error', detail: err.message });
  }
});

// ── Static files — serve everything in my-site/
app.use(express.static(__dirname, {
  index: 'index.html',
  extensions: ['html'],
}));

// ── Fallback — SPA-style: serve index.html for unknown routes
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  logisticsguru.ai dev server`);
  console.log(`  → http://localhost:${PORT}\n`);
});
