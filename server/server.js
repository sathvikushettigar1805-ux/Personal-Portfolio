const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const projectRoutes = require('./routes/projectRoutes');
const contactRoutes = require('./routes/contactRoutes');

// Load environment variables from .env
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware: parse incoming JSON request bodies
app.use(express.json());

// Middleware: allow only our frontend's origin to call this API
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  })
);

// Health-check route — confirms the server is alive and reachable
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portfolio API is running',
  });
});

// Project routes
app.use('/api/projects', projectRoutes);

// Contact routes
app.use('/api/contact', contactRoutes);

// Centralized error handler — must be added AFTER all routes
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});