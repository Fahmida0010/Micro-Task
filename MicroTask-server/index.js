
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection with clean DB name "Micro-Task"
const uri = "mongodb+srv://Micro-Task:RDIBxpIbYz8aBgKU@cluster0.dtpqtsr.mongodb.net/Micro-Task?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri)
  .then(() => console.log('✅ Connected to MongoDB: Micro-Task'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// --- Schemas & Models ---
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  photoUrl: String,
  password: { type: String, required: true },
  role: { type: String, enum: ['worker', 'buyer', 'admin'], default: 'worker' },
  coins: { type: Number, default: 10 }
});
const User = mongoose.model('User', userSchema);

const taskSchema = new mongoose.Schema({
  title: String,
  detail: String,
  required_workers: Number,
  payable_amount: Number,
  completion_date: String,
  submission_info: String,
  image_url: String,
  buyer_name: String,
  buyer_email: String,
  status: { type: String, default: 'active' }
});
const Task = mongoose.model('Task', taskSchema);

// --- API Routes ---

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, photoUrl, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists with this email!' });

    const coins = role === 'buyer' ? 50 : 10;
    const user = new User({ name, email, photoUrl, password, role, coins });
    await user.save();
    console.log(`👤 New user registered: ${email}`);
    res.status(201).json({ token: `token-${user._id}`, user });
  } catch (err) { 
    console.error("Register Error:", err);
    res.status(500).json({ message: err.message }); 
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: `token-${user._id}`, user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/users/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    res.json(user);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
