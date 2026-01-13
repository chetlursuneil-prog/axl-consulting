const express = require('express');
const fs = require('fs');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 8000;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'devtoken';
const DATA_FILE = path.join(__dirname, '..', 'data', 'content.json');

// Security & performance middleware
app.use(helmet());
app.use(compression());
app.use(express.json());

// Basic rate limiter to reduce abuse
app.use(rateLimit({ windowMs: 60 * 1000, max: 200 }));

// Serve client and admin static files with sensible caching for assets
const clientDir = path.join(__dirname, '..', 'client');
const adminDir = path.join(__dirname, '..', 'admin');
app.use('/assets', express.static(path.join(clientDir, 'assets'), { maxAge: '7d' }));
app.use('/admin', express.static(adminDir, { index: 'index.html' }));
app.use('/', express.static(clientDir, { index: 'index.html' }));

// API: get content
app.get('/api/content', (req, res) => {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Failed to read content' });
    try {
      const obj = JSON.parse(data);
      res.json(obj);
    } catch (e) {
      res.status(500).json({ error: 'Invalid content format' });
    }
  });
});

// API: update content (admin only)
app.post('/api/content', (req, res) => {
  const token = req.header('x-admin-token') || req.query.token;
  if (token !== ADMIN_TOKEN) return res.status(401).json({ error: 'Unauthorized' });
  const newContent = req.body;
  fs.writeFile(DATA_FILE, JSON.stringify(newContent, null, 2), 'utf8', (err) => {
    if (err) return res.status(500).json({ error: 'Failed to write content' });
    res.json({ status: 'ok' });
  });
});

// Fallback: serve index for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(clientDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AXL Consulting server listening on http://localhost:${PORT}`);
});
