const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all students
router.get("/", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// POST a new student
router.post("/", (req, res) => {
    const { name, email, course, age } = req.body;

    const sql = "INSERT INTO students (name, email, course, age) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, course, age], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student added successfully", id: result.insertId });
    });
});

// PUT update student
router.put("/:id", (req, res) => {
    const { name, email, course, age } = req.body;
    const { id } = req.params;

    const sql = "UPDATE students SET name=?, email=?, course=?, age=? WHERE id=?";

    db.query(sql, [name, email, course, age, id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student updated successfully" });
    });
});

// DELETE student
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully" });
    });
});

module.exports = router;