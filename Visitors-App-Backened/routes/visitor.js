const express = require('express');
const router = express.Router();
const db = require('../db');
const jwt = require('jsonwebtoken');
const { authenticateToken } = require('../middleware/auth');
require('dotenv').config();

// Add visitor
router.post('/', authenticateToken, (req, res) => {
  const { name, contact_number, purpose, entry_time, day, address } = req.body;

  // Convert entry_time from ISO format to MySQL datetime format
  const mysqlEntryTime = new Date(entry_time).toISOString().slice(0, 19).replace('T', ' ');

  const query = `
    INSERT INTO visitors (name, contact_number, purpose, entry_time, day, address, status)
    VALUES (?, ?, ?, ?, ?, ?, 'active')
  `;

  db.query(query, [name, contact_number, purpose, mysqlEntryTime, day, address], (err, result) => {
    if (err) {
      console.error('Error adding visitor:', err);
      return res.status(500).json({
        message: 'Error adding visitor',
        error: err.sqlMessage || err.message
      });
    }

    res.json({ message: 'Visitor added successfully', visitorId: result.insertId });
  });
});

// Get all visitors
router.get('/', authenticateToken, (req, res) => {
  const query = 'SELECT * FROM visitors ORDER BY entry_time DESC';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching visitors:', err);
      return res.status(500).json({
        message: 'Error fetching visitors',
        error: err.sqlMessage || err.message
      });
    }
    res.json(results);
  });
});

// Update visitor exit time
router.put('/:id/exit', authenticateToken, (req, res) => {
  const visitorId = req.params.id;
  const now = new Date();
  const exitTime = now.toISOString().slice(0, 19).replace('T', ' ');

  const query = `
    UPDATE visitors 
    SET exit_time = ?, status = 'exited' 
    WHERE id = ? AND status = 'active'
  `;

  db.query(query, [exitTime, visitorId], (err, result) => {
    if (err) {
      console.error('Error updating visitor exit time:', err);
      return res.status(500).json({
        message: 'Error updating visitor exit time',
        error: err.sqlMessage || err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Visitor not found or already exited' });
    }

    res.json({ message: 'Visitor exit time recorded successfully' });
  });
});

// Update visitor details
router.put('/:id/details', authenticateToken, (req, res) => {
  const visitorId = req.params.id;
  const { name, contact_number, purpose, address } = req.body;

  const query = `
    UPDATE visitors
    SET name = ?, contact_number = ?, purpose = ?, address = ?
    WHERE id = ?
  `;

  db.query(query, [name, contact_number, purpose, address, visitorId], (err, result) => {
    if (err) {
      console.error('Error updating visitor:', err);
      return res.status(500).json({
        message: 'Error updating visitor',
        error: err.sqlMessage || err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Visitor not found' });
    }

    res.json({ message: 'Visitor updated successfully' });
  });
});

module.exports = router;
