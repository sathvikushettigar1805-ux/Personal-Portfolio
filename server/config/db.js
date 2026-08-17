const mongoose = require('mongoose');

// Connects to MongoDB using the URI from environment variables.
// Never hardcode the connection string here.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Exit the process if we can't connect — no point running a server
    // that can't reach its database.
    process.exit(1);
  }
};

module.exports = connectDB;