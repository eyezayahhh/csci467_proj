// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { query, run } = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Quick check that the server and DB are both up
app.get('/api/health', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false });
  }
});

// List all quotes
app.get('/api/quotes', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM quotes ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Get one quote
app.get('/api/quotes/:id', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM quotes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// Create a quote
app.post('/api/quotes', async (req, res) => {
  try {
    const { customer, total } = req.body;
    if (!customer || total == null) {
      return res.status(400).json({ error: 'customer and total are required' });
    }
    const result = await run(
      'INSERT INTO quotes (customer, total) VALUES (?, ?)',
      [customer, total]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});