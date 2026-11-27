const Task = require("../../models/Task");
const Subject = require("../../models/Subject");
const Comment = require("../../models/Comment");
// CREATE - Додавање задача
const createTask = async (req, res) => {
  try {
    const { title, description, subject, type, deadline, priority, status } =
      req.body;

    if (!title || !subject || !deadline) {
      return res.status(400).json({
        message: "Насловот, предметот и рокот се задолжителни.",
      });
    }

    // Проверка дали предметот му припаѓа на корисникот
    const existingSubject = await Subject.findOne({
      _id: subject,
      owner: req.user._id,
    });

    if (!existingSubject) {
      return res.status(404).json({
        message: "Предметот не е пронајден.",
      });
    }

    const task = await Task.create({
      title,
      description,
      subject,
      type,
      deadline,
      priority,
      status,
      owner: req.user._id,
    });

    return res.status(201).json({
      message: "Задачата е успешно додадена!",
      task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при додавање задача.",
      error: error.message,
    });
  }
};

// READ - Прикажување задачи
const getTasks = async (req, res) => {
  try {
    const filter = {
      owner: req.user._id,
    };

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    if (req.query.subject) {
      filter.subject = req.query.subject;
    }

    const tasks = await Task.find(filter)
      .populate("subject", "name code")
      .sort({ deadline: 1 });

    return res.status(200).json({
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при прикажување задачи.",
    });
  }
};

// UPDATE - Уредување задача
const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Задачата не е пронајдена.",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "type",
      "deadline",
      "priority",
      "status",
    ];

    if (req.body.subject) {
      const existingSubject = await Subject.findOne({
        _id: req.body.subject,
        owner: req.user._id,
      });

      if (!existingSubject) {
        return res.status(404).json({
          message: "Предметот не е пронајден.",
        });
      }

      task.subject = req.body.subject;
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    });

    await task.save();

    return res.status(200).json({
      message: "Задачата е успешно ажурирана!",
      task,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при ажурирање задача.",
      error: error.message,
    });
  }
};

// DELETE - Бришење задача

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Задачата не е пронајдена.",
      });
    }

    // Бришење на сите коментари поврзани со задачата
    await Comment.deleteMany({
      task: task._id,
    });

    // Бришење на задачата
    await Task.findByIdAndDelete(task._id);

    res.status(200).json({
      message: "Задачата и сите нејзини коментари се избришани.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при бришење на задачата.",
      error: error.message,
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};
