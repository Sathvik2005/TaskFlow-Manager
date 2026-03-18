const Task = require("../models/Task");

const buildTaskQuery = ({ userId, status, search }) => {
  const query = { userId };
  if (status) {
    query.status = status;
  }
  if (search) {
    query.title = { $regex: search, $options: "i" };
  }
  return query;
};

const listTasks = async ({ userId, status, search, page = 1, limit = 10 }) => {
  const query = buildTaskQuery({ userId, status, search });
  const skip = (page - 1) * limit;
  const [tasks, total] = await Promise.all([
    Task.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Task.countDocuments(query),
  ]);
  return { tasks, total };
};

module.exports = { buildTaskQuery, listTasks };
