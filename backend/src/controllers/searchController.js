const Subject = require("../models/Subject");
const Task = require("../models/Task");
const Material = require("../models/Material");

const searchAll = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Внесете збор за пребарување.",
      });
    }

    const searchRegex = new RegExp(q.trim(), "i");

    const [subjects, tasks, materials] = await Promise.all([
      Subject.find({
        owner: req.user._id,
        $or: [
          { name: searchRegex },
          { code: searchRegex },
          { professor: searchRegex },
        ],
      }),

      Task.find({
        owner: req.user._id,
        $or: [{ title: searchRegex }, { description: searchRegex }],
      }).populate("subject", "name code"),

      Material.find({
        owner: req.user._id,
        $or: [{ title: searchRegex }, { description: searchRegex }],
      }).populate("subject", "name code"),
    ]);

    res.status(200).json({
      message: "Пребарувањето е успешно.",
      results: {
        subjects,
        tasks,
        materials,
      },
      total: subjects.length + tasks.length + materials.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при пребарувањето.",
      error: error.message,
    });
  }
};

module.exports = { searchAll };
