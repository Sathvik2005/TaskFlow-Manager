const mongoose = require("mongoose");
const User = require("../models/User");
const logger = require("../utils/logger");

const ensureDevTestUser = async () => {
  if (process.env.NODE_ENV === "production") return;

  // Check if database is actually connected
  if (mongoose.connection.readyState !== 1) {
    logger.error(`Cannot seed test user: MongoDB not connected (readyState: ${mongoose.connection.readyState})`);
    return;
  }

  try {
    const email = (process.env.TEST_USER_EMAIL || "assessor@taskflow.dev").toLowerCase();
    const password = process.env.TEST_USER_PASSWORD || "Test@12345";
    const name = process.env.TEST_USER_NAME || "Assessment User";

    const existing = await User.findOne({ email });
    if (existing) {
      logger.info(`Dev test user already exists: ${email}`);
      return;
    }

    await User.create({ name, email, password });
    logger.info(`Dev test user created: ${email}`);
  } catch (err) {
    logger.error(`Could not seed test user: ${err.message}`);
  }
};

module.exports = { ensureDevTestUser };
