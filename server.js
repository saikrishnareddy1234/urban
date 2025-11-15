const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // serve uploaded resumes

// ================== CONNECT TO MONGO ==================
mongoose.connect("mongodb://127.0.0.1:27017/hi", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ Mongo Error:", err));

// ================== MULTER SETUP ==================
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// ================== USER SCHEMA ==================
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// ================== SIGNUP ==================
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const newUser = new User({ name, email, password });
    await newUser.save();
    res.json({ message: "Signup successful" });
  } catch (error) {
    res.status(500).json({ message: "Signup failed", error });
  }
});

// ================== LOGIN ==================
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    res.json({ message: "Login successful", userId: user._id });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error });
  }
});

// ================== RESET PASSWORD ==================
app.post("/api/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    user.password = newPassword;
    await user.save();
    res.json({ message: "Password reset successful" });
  } catch (error) {
    res.status(500).json({ message: "Password reset failed", error });
  }
});

// ================== DAILY WAGE WORKER SCHEMA ==================
const DailyWageSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  contact: String,
  address: String,
  availability: String,
  job: String,
  userEmail: String,
  status: { type: String, default: "Pending" },
  appliedAt: { type: Date, default: Date.now }
});
const DailyWage = mongoose.model("DailyWage", DailyWageSchema);

// ================== DAILY WAGE ROUTE ==================
app.post("/api/daily-wage", async (req, res) => {
  try {
    const newWorker = new DailyWage(req.body);
    await newWorker.save();
    res.json({ message: "Daily wage application submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit application", error });
  }
});

// ================== SALARIED WORKER SCHEMA ==================
const SalariedSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  address: String,
  resume: String,
  job: String,
  status: { type: String, default: "Pending" },
  appliedAt: { type: Date, default: Date.now }
});
const Salaried = mongoose.model("Salaried", SalariedSchema);

// ================== SALARIED ROUTE (WITH FILE UPLOAD) ==================
app.post("/api/salaried", upload.single('resume'), async (req, res) => {
  try {
    const { name, email, age, address, job } = req.body;
    const resume = req.file ? req.file.filename : '';
    const newApplicant = new Salaried({ name, email, age, address, job, resume });
    await newApplicant.save();
    res.json({ message: "Salaried worker application submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit application", error });
  }
});

// ================== SELF-EMPLOYED SCHEMA ==================
const SelfEmployedSchema = new mongoose.Schema({
  name: String,
  contact: String,
  email: String,
  address: String,
  business: String,
  status: { type: String, default: "Pending" },
  appliedAt: { type: Date, default: Date.now }
});
const SelfEmployed = mongoose.model("SelfEmployed", SelfEmployedSchema);

// ================== SELF-EMPLOYED ROUTE ==================
app.post("/api/self-employed", async (req, res) => {
  try {
    const newApplicant = new SelfEmployed(req.body);
    await newApplicant.save();
    res.json({ message: "Self-employed application submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit application", error });
  }
});

// ================== GIG WORKER SCHEMA ==================
const GigWorkerSchema = new mongoose.Schema({
  name: String,
  contact: String,
  email: String,
  address: String,
  aadhar: String,
  license: String,
  gig: String,
  status: { type: String, default: "Pending" },
  appliedAt: { type: Date, default: Date.now }
});
const GigWorker = mongoose.model("GigWorker", GigWorkerSchema);

// ================== GIG WORKER ROUTE ==================
app.post("/api/gig-worker", async (req, res) => {
  try {
    const newGig = new GigWorker(req.body);
    await newGig.save();
    res.json({ message: "Gig worker application submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to submit application", error });
  }
});

// ================== ADMIN: GET ALL JOB APPLICATIONS ==================
app.get("/api/get-all-jobs", async (req, res) => {
  try {
    const allJobs = [
      ...(await DailyWage.find()),
      ...(await Salaried.find()),
      ...(await SelfEmployed.find()),
      ...(await GigWorker.find())
    ];
    res.json(allJobs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch jobs", error });
  }
});

// ================== ADMIN: UPDATE STATUS ==================
app.put("/api/update-status/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const id = req.params.id;

    const models = [DailyWage, Salaried, SelfEmployed, GigWorker];
    let updated = null;

    for (let model of models) {
      updated = await model.findByIdAndUpdate(id, { status }, { new: true });
      if (updated) break;
    }

    if (!updated) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Status updated successfully", updated });
  } catch (error) {
    res.status(500).json({ message: "Failed to update status", error });
  }
});

// ================== START SERVER ==================
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
