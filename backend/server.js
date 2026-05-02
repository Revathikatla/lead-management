// ============================================
// EXPRESS SERVER - server.js
// ============================================
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// ROOT ROUTE
// ============================================

// GET / - Root route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is running' });
});

// ============================================
// REST API ENDPOINTS
// ============================================

// POST /leads - Add a new lead
app.post('/leads', async (req, res) => {
  try {
    const { name, phone, source } = req.body;

    // Validation
    if (!name || !phone || !source) {
      return res.status(400).json({ 
        error: 'Name, phone, and source are required' 
      });
    }

    const query = `
      INSERT INTO leads (name, phone, source, status) 
      VALUES ($1, $2, $3, 'Interested')
      RETURNING *
    `;

    const result = await pool.query(query, [name, phone, source]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /leads - Fetch all leads (latest first)
app.get('/leads', async (req, res) => {
  try {
    const query = 'SELECT * FROM leads ORDER BY id DESC';
    const result = await pool.query(query);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /leads/:id - Update lead status
app.put('/leads/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validation
    const validStatuses = ['Interested', 'Not Interested', 'Converted'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status. Must be: Interested, Not Interested, or Converted' 
      });
    }

    const query = `
      UPDATE leads 
      SET status = $1 
      WHERE id = $2 
      RETURNING *
    `;

    const result = await pool.query(query, [status, id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /leads/:id - Delete a lead
app.delete('/leads/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const query = 'DELETE FROM leads WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    res.status(200).json({ 
      message: 'Lead deleted successfully',
      lead: result.rows[0]
    });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
