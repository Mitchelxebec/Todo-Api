const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Todo = require("./models/Todo");

dotenv.config({ path: "./config/.env" });
const app = express();
app.use(express.json());

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("📝 Welcome to the To-Do API!");
});

// ➕ CREATE a Todo
app.post("/api/todos", async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    res.status(201).json({ message: "✅ Todo created", todo });
  } catch (err) {
    res.status(500).json({ message: "⚠️ Server error", error: err.message });
  }
});

// 📖 READ all Todos
app.get("/api/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json({
      message: "✅ Todo gotten",
      taskNumber: todos.length,
      todos,
    });
  } catch (err) {
    res.status(500).json({ message: "⚠️ Server error", error: err.message });
  }
});

// ✏️ UPDATE a Todo (mark done, rename, etc.)
app.put("/api/todos/:id", async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    // If user does not exist
    if (!updated) return res.status(404).json({ message: "❌ Todo not found" });

    res.json({ message: "✅ Todo updated", updated });
  } catch (err) {
    res.status(500).json({ message: "⚠️ Server error", error: err.message });
  }
});

// 🗑️ DELETE a Todo
app.delete("/api/todos/:id", async (req, res) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);

    // If user does not exist
    if (!deleted) return res.status(404).json({ message: "❌ Todo not found" });

    res.json({ message: "✅ Todo deleted", deleted });
  } catch (err) {
    res.status(500).json({ message: "⚠️ Server error", error: err.message });
  }
});

// Start the server
const PORT = process.env.PORT || 5010;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
