const User = require("../../models/User");
const Subject = require("../../models/Subject");
const Task = require("../../models/Task");
const Material = require("../../models/Material");
const Comment = require("../../models/Comment");

// GET ALL USERS
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });

    res.status(200).json({
      total: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при прикажување корисници.",
      error: error.message,
    });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({
        message: "Администраторот не може да го избрише сопствениот профил.",
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Корисникот не е пронајден.",
      });
    }

    // Бришење на податоците поврзани со корисникот
    await Comment.deleteMany({ author: user._id });

    const userTasks = await Task.find({ owner: user._id });
    const taskIds = userTasks.map((task) => task._id);

    await Comment.deleteMany({ task: { $in: taskIds } });
    await Task.deleteMany({ owner: user._id });
    await Material.deleteMany({ owner: user._id });
    await Subject.deleteMany({ owner: user._id });
    await User.findByIdAndDelete(user._id);

    res.status(200).json({
      message: "Корисникот и неговите податоци се избришани.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при бришење корисник.",
      error: error.message,
    });
  }
};

// GET SYSTEM STATISTICS
const getAdminStatistics = async (req, res) => {
  try {
    const [users, subjects, tasks, materials, comments] = await Promise.all([
      User.countDocuments(),
      Subject.countDocuments(),
      Task.countDocuments(),
      Material.countDocuments(),
      Comment.countDocuments(),
    ]);

    res.status(200).json({
      users,
      subjects,
      tasks,
      materials,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при прикажување статистика.",
      error: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  deleteUser,
  getAdminStatistics,
};
