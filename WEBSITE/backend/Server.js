const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URL || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/todo-app';

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware for API requests (must come before routes)
app.use('/api/todos', (req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    console.log(`${req.method} /api/todos - Body:`, JSON.stringify(req.body, null, 2));
  }
  next();
});

// Define static root path for later use
const staticRoot = path.join(__dirname, '..');

// MongoDB connection
async function connectToMongo() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

// Todo Schema
const todoSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Name is required'],
    trim: true
  },
  mobile: { 
    type: String, 
    required: [true, 'Mobile number is required'],
    trim: true
  },
  text: { 
    type: String, 
    required: [true, 'Task text is required'],
    trim: true
  },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
}, {
  strict: true, // Only save fields defined in schema
  timestamps: false // We're using createdAt manually
});

// Ensure API always returns name and mobile fields even for legacy docs
todoSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.name = ret.name || '';
    ret.mobile = ret.mobile || '';
    return ret;
  },
});

const Todo = mongoose.model('Todo', todoSchema);

// Web routes
app.get('/', (req, res) => {
  res.sendFile(path.join(staticRoot, 'index.html'));
});

app.get('/todolist', (req, res) => {
  res.sendFile(path.join(staticRoot, 'todolist.html'));
});

// API routes
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    console.log('Fetched todos:', todos.length, 'items');
    // Log first todo to verify structure
    if (todos.length > 0) {
      console.log('Sample todo:', JSON.stringify(todos[0], null, 2));
    }
    res.json(todos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

app.post('/api/todos', async (req, res) => {
  try {
    const { name, mobile, text } = req.body;
    
    // Validate all required fields
    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!mobile || !mobile.trim()) {
      return res.status(400).json({ error: 'Mobile number is required' });
    }
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Task text is required' });
    }

    // Create and save todo with all fields
    const todo = new Todo({ 
      name: name.trim(), 
      mobile: mobile.trim(), 
      text: text.trim() 
    });
    
    const savedTodo = await todo.save();
    console.log('Todo saved successfully:', savedTodo);
    
    res.status(201).json(savedTodo);
  } catch (error) {
    console.error('Error creating todo:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create todo: ' + error.message });
  }
});

app.put('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed, name, mobile } = req.body;
    const update = {};
    if (typeof text === 'string' && text.trim()) update.text = text;
    if (typeof completed === 'boolean') update.completed = completed;
    if (typeof name === 'string' && name.trim()) update.name = name;
    if (typeof mobile === 'string' && mobile.trim()) update.mobile = mobile;
    const todo = await Todo.findByIdAndUpdate(id, update, { new: true });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

app.delete('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// Serve static files AFTER all API routes (so API routes take precedence)
app.use(express.static(staticRoot));

async function startServer() {
  await connectToMongo();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();


