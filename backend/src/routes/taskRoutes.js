const express = require("express");
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");
const validationMiddleware = require("../middleware/validationMiddleware");
const { taskSchema } = require("../validators/taskValidator");

const router = express.Router();

router.use(authMiddleware);

router.post("/", validationMiddleware(taskSchema), createTask);
router.get("/", getTasks);
router.get("/:id", getTask);
router.put("/:id", validationMiddleware(taskSchema), updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
