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

const decryptPayload = (encrypted) => {
  initKey();
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
};

module.exports = decryptPayload;
