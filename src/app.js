const express = require('express');
const { pool } = require('./db');

const app = express();
app.use(express.json());

// Register a new user
app.post('/users', async (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email',
      [name, email]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    // 23505 = unique violation
    if (err.code === '23505') {
      return res.status(409).json({ error: 'email already registered' });
    }
    console.error(err);
    return res.status(500).json({ error: 'internal server error' });
  }
});

module.exports = app;
