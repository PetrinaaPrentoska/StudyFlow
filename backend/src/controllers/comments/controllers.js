const Comment = require("../../models/Comment");
const Task = require("../../models/Task");

// CREATE COMMENT
const createComment = async (req, res) => {
  try {
    const { text, task } = req.body;

    if (!text || !task) {
      return res.status(400).json({
        message: "Коментарот и задачата се задолжителни.",
      });
    }

    const existingTask = await Task.findOne({
      _id: task,
      owner: req.user._id,
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Задачата не е пронајдена.",
      });
    }

    const comment = await Comment.create({
      text,
      task,
      author: req.user._id,
    });

    res.status(201).json({
      message: "Коментарот е успешно додаден.",
      comment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при додавање коментар.",
      error: error.message,
    });
  }
};

// GET COMMENTS FOR A TASK
const getComments = async (req, res) => {
  try {
    const existingTask = await Task.findOne({
      _id: req.params.taskId,
      owner: req.user._id,
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Задачата не е пронајдена.",
      });
    }

    const comments = await Comment.find({
      task: req.params.taskId,
    })
      .populate("author", "firstName lastName")
      .sort({ createdAt: -1 });

    res.status(200).json({
      comments,
      total: comments.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при прикажување коментари.",
      error: error.message,
    });
  }
};

// DELETE OWN COMMENT
const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findOneAndDelete({
      _id: req.params.id,
      author: req.user._id,
    });

    if (!comment) {
      return res.status(404).json({
        message: "Коментарот не е пронајден или не е ваш.",
      });
    }

    res.status(200).json({
      message: "Коментарот е успешно избришан.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при бришење коментар.",
      error: error.message,
    });
  }
};

module.exports = {
  createComment,
  getComments,
  deleteComment,
};
