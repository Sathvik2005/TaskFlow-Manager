const Joi = require("joi");

const taskSchema = Joi.object({
  title: Joi.string().min(3).max(120).required(),
  description: Joi.string().allow("", null).max(500),
  status: Joi.string().valid("pending", "in-progress", "completed").required(),
});

module.exports = { taskSchema };
