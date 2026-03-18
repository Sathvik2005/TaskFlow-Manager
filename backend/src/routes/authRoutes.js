const express = require("express");
const { register, login, logout, me } = require("../controllers/authController");
const validationMiddleware = require("../middleware/validationMiddleware");
const { registerSchema, loginSchema } = require("../validators/authValidator");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", validationMiddleware(registerSchema), register);
router.post("/login", validationMiddleware(loginSchema), login);
router.post("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, me);

module.exports = router;
