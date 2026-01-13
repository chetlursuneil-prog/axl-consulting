const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 8000;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'devtoken';
const DATA_FILE = path.join(__dirname, '..', 'data', 'content.json');

app.use(bodyParser.json());

// Serve client and admin static files
app.use('/admin', express.static(path.join(__dirname, '..', 'admin')));
app.use('/', express.static(path.join(__dirname, '..', 'client')));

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

app.listen(PORT, () => {
  console.log(`AXL Consulting server listening on http://localhost:${PORT}`);
});
