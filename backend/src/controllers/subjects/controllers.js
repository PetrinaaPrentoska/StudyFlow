const Subject = require("../../models/Subject");
const Task = require("../../models/Task");
const Material = require("../../models/Material");
const Comment = require("../../models/Comment");

// CREATE - Додавање предмет
const createSubject = async (req, res) => {
  try {
    const {
      name,
      code,
      professor,
      semester,
      ects,
      year,
      category,
      description,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Името на предметот е задолжително.",
      });
    }

    const subject = await Subject.create({
      name,
      code,
      professor,
      semester,
      ects,
      year,
      category,
      description,
      owner: req.user._id,
    });

    return res.status(201).json({
      message: "Предметот е успешно додаден!",
      subject,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при додавање предмет.",
      error: error.message,
    });
  }
};

// READ - Прикажување на предметите на корисникот
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: subjects.length,
      subjects,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при прикажување на предметите.",
    });
  }
};

// UPDATE - Уредување предмет
const updateSubject = async (req, res) => {
  try {
    const subject = await Subject.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!subject) {
      return res.status(404).json({
        message: "Предметот не е пронајден.",
      });
    }

    const allowedFields = [
      "name",
      "code",
      "professor",
      "semester",
      "ects",
      "year",
      "category",
      "description",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        subject[field] = req.body[field];
      }
    });

    await subject.save();

    return res.status(200).json({
      message: "Предметот е успешно ажуриран!",
      subject,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при ажурирање на предметот.",
      error: error.message,
    });
  }
};

// DELETE - Бришење предмет

const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!subject) {
      return res.status(404).json({
        message: "Предметот не е пронајден.",
      });
    }

    // Пронаоѓање на сите задачи од предметот
    const tasks = await Task.find({
      subject: subject._id,
      owner: req.user._id,
    });

    const taskIds = tasks.map((task) => task._id);

    // Бришење на коментарите од задачите
    await Comment.deleteMany({
      task: { $in: taskIds },
    });

    // Бришење на задачите
    await Task.deleteMany({
      subject: subject._id,
      owner: req.user._id,
    });

    // Бришење на материјалите
    await Material.deleteMany({
      subject: subject._id,
      owner: req.user._id,
    });

    // Бришење на предметот
    await Subject.findByIdAndDelete(subject._id);

    res.status(200).json({
      message: "Предметот и сите поврзани податоци се избришани.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при бришење на предметот.",
      error: error.message,
    });
  }
};

module.exports = {
  createSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
};
