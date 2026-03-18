const crypto = require("crypto");

const algorithm = "aes-256-cbc";
let key = null;
let iv = null;

const initKey = () => {
  if (key) return;
  const secret = process.env.AES_SECRET_KEY;
  if (!secret) {
    throw new Error("AES_SECRET_KEY environment variable is required");
  }
  key = crypto.scryptSync(secret, "salt", 32);
  iv = Buffer.alloc(16, 0);
};

const encryptPayload = (text) => {
  initKey();
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
};

module.exports = encryptPayload;
