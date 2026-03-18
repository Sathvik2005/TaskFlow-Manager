const mongoose = require("mongoose");
const logger = require("../utils/logger");

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) return;
  
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      connectTimeoutMS: 5000,
      serverSelectionTimeoutMS: 5000,
    });
    
    // Only disable operation buffering AFTER successful connection
    mongoose.set("bufferCommands", false);
    logger.info(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      throw err;
    }
    logger.error(`MongoDB connection failed: ${err.message}`);
    logger.error(
      `Please set up MongoDB. Options:\n` +
      `  1. Local: Install MongoDB and run 'mongod'\n` +
      `  2. Atlas: Get a connection string from mongodb.com/cloud/atlas and update MONGO_URI in .env\n` +
      `  Current MONGO_URI: ${process.env.MONGO_URI}`
    );
  }
};

module.exports = connectDB;
