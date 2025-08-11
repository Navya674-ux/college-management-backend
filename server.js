const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb://localhost:27017/collegeDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


const User = mongoose.model("User", {
  email: String,
  password: String,
  marks: Number,
  course: String,
  feesPaid: Boolean,
});


app.get("/students", async (req, res) => {
  try {
    const students = await User.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Error fetching students" });
  }
});


app.post("/students", async (req, res) => {
  try {
    const student = new User(req.body);
    await student.save();
    res.json({ message: "Student added successfully", student });
  } catch (error) {
    res.status(500).json({ error: "Error adding student" });
  }
});


const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
