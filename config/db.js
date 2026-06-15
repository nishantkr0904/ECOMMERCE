const mongoose = require("mongoose");

// Connect MongoDB using the URI from the environment file
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("Database connection failed: ", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
