// Import required packages
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

// Create express app
const app = express();

// Use middlewares
app.use(cors());          // Allow cross-origin requests
app.use(express.json());  // Parse JSON data

// Connect to MySQL database
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "63618MK*",
  database: "todo"
});

// Check connection
db.connect((err) => {
  if (err) {
    console.log("Error connecting to DB:", err);
  } else {
    console.log("Database connected successfully!");
  }
});

// -------------------- ROUTES --------------------

// Get all todos
app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todoItems", (err, result) => {
    if (err) {
      res.status(500).send("Error getting todos");
    } else {
      res.json(result);
    }
  });
});

// Add a new todo
app.post("/todos", (req, res) => {
  const { text } = req.body;

  db.query(
    "INSERT INTO todoItems (itemDescription) VALUES (?)",
    [text],
    (err, result) => {
      if (err) {
        res.status(500).send("Error adding todo");
      } else {
        res.json({
          id: result.insertId,
          text: text,
          completed: false
        });
      }
    }
  );
});

// Update a todo
app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { text } = req.body;

  db.query(
    "UPDATE todoItems SET itemDescription = ? WHERE ID = ?",
    [text, id],
    (err) => {
      if (err) {
        res.status(500).send("Error updating todo");
      } else {
        res.send("Todo updated successfully");
      }
    }
  );
});

// Delete a todo
app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM todoItems WHERE ID = ?", [id], (err) => {
    if (err) {
      res.status(500).send("Error deleting todo");
    } else {
      res.send("Todo deleted successfully");
    }
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
