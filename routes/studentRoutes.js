
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Retrieve all students
router.get('/', (req, res) => {
    db.query('SELECT * FROM students', (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// GET - Retrieve student by ID
router.get('/:id', (req, res) => {
    db.query(
        'SELECT * FROM students WHERE id = ?',
        [req.params.id],
        (err, results) => {
            if (err) {
                return res.status(500).json(err);
            }
            if (results.length === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json(results[0]);
        }
    );
});

// POST - Add a new student
router.post('/', (req, res) => {
    const { name, email, course, age } = req.body;

    if (!name || !email || !course || age === undefined) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const sql = 'INSERT INTO students (name, email, course, age) VALUES (?, ?, ?, ?)';

    db.query(sql, [name, email, course, age], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: 'Student added successfully!',
            id: result.insertId
        });
    });
});

// PUT - Update student details
router.put('/:id', (req, res) => {
    const { name, email, course, age } = req.body;

    const sql = 'UPDATE students SET name = ?, email = ?, course = ?, age = ? WHERE id = ?';

    db.query(sql, [name, email, course, age, req.params.id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student updated successfully!' });
    });
});

// DELETE - Delete a student
router.delete('/:id', (req, res) => {
    db.query(
        'DELETE FROM students WHERE id = ?',
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }

            res.json({ message: 'Student deleted successfully!' });
        }
    );
});

module.exports = router;
