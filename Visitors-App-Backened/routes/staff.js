const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');
require('dotenv').config();

// Register staff (used to create staff accounts)
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'INSERT INTO staff (name, email, password) VALUES (?, ?, ?)';
        db.query(query, [name, email, hashedPassword], (err, result) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).json({ message: 'Error registering staff', error: err });
            }
            res.json({ message: 'Staff registered successfully' });
        });
    } catch (error) {
        console.error('Hashing error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Staff login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const query = 'SELECT id, name, email, password FROM staff WHERE email = ?';
        db.query(query, [email], async (err, results) => {
            if (err) {
                console.error('DB error:', err);
                return res.status(500).json({ message: 'Database error', error: err });
            }

            if (results.length === 0) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            const staff = results[0];
            const isValidPassword = await bcrypt.compare(password, staff.password);

            if (!isValidPassword) {
                return res.status(401).json({ message: 'Invalid email or password' });
            }

            // Create JWT token
            const token = jwt.sign(
                { id: staff.id, email: staff.email, name: staff.name },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );

            res.json({
                message: 'Login successful',
                token,
                staff: {
                    id: staff.id,
                    name: staff.name,
                    email: staff.email
                }
            });
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all staff
router.get('/', authenticateToken, (req, res) => {
    const query = 'SELECT id, name, email, created_at FROM staff ORDER BY created_at DESC';
    db.query(query, (err, results) => {
        if (err) {
            console.error('DB error:', err);
            return res.status(500).json({ message: 'Database error', error: err });
        }
        res.json(results);
    });
});

// Get single staff member
router.get('/:id', authenticateToken, (req, res) => {
    const staffId = req.params.id;
    const query = 'SELECT id, name, email, created_at FROM staff WHERE id = ?';

    db.query(query, [staffId], (err, results) => {
        if (err) {
            console.error('DB error:', err);
            return res.status(500).json({ message: 'Database error', error: err });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: 'Staff member not found' });
        }

        res.json(results[0]);
    });
});

// Update staff member
router.put('/:id', authenticateToken, (req, res) => {
    const staffId = req.params.id;
    const { name, email, password } = req.body;

    let query, params;

    if (password) {
        // Update with password (hash it)
        bcrypt.hash(password, 10, (err, hashedPassword) => {
            if (err) {
                return res.status(500).json({ message: 'Error hashing password' });
            }

            query = 'UPDATE staff SET name = ?, email = ?, password = ? WHERE id = ?';
            params = [name, email, hashedPassword, staffId];

            db.query(query, params, (err, result) => {
                if (err) {
                    console.error('Error updating staff:', err);
                    return res.status(500).json({
                        message: 'Error updating staff',
                        error: err.sqlMessage || err.message
                    });
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: 'Staff member not found' });
                }

                res.json({ message: 'Staff member updated successfully' });
            });
        });
    } else {
        // Update without password
        query = 'UPDATE staff SET name = ?, email = ? WHERE id = ?';
        params = [name, email, staffId];

        db.query(query, params, (err, result) => {
            if (err) {
                console.error('Error updating staff:', err);
                return res.status(500).json({
                    message: 'Error updating staff',
                    error: err.sqlMessage || err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Staff member not found' });
            }

            res.json({ message: 'Staff member updated successfully' });
        });
    }
});

// Delete staff member
router.delete('/:id', authenticateToken, (req, res) => {
    const staffId = req.params.id;

    const query = 'DELETE FROM staff WHERE id = ?';
    db.query(query, [staffId], (err, result) => {
        if (err) {
            console.error('Error deleting staff:', err);
            return res.status(500).json({
                message: 'Error deleting staff',
                error: err.sqlMessage || err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Staff member not found' });
        }

        res.json({ message: 'Staff member deleted successfully' });
    });
});

module.exports = router;
