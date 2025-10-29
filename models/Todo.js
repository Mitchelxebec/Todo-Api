const mongoose = require("mongoose");

// 1️⃣ Define a schema (the structure of a user)
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
  },
  completed: {
    type: Boolean,
    default: false,
  },
  description: {
    type: String,
    default: "Plans for today",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// 2️⃣ Create a model based on the schema & 3️⃣ Export the model
module.exports = mongoose.model("Todo", todoSchema);
