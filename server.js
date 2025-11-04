const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/formDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

// Schema & Model
const formSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String
});

const Form = mongoose.model("Form", formSchema);

// Serve HTML form
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "form.html"));
});

// Handle form submission
app.post("/submit", async (req, res) => {
  try {
    const formData = new Form(req.body);
    await formData.save();
    console.log("✅ Data saved:", formData);
    res.send("Form data saved successfully!");
  } catch (error) {
    console.error("❌ Error saving data:", error);
    res.status(500).send("Error saving form data");
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
