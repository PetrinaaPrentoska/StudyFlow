const Subject = require("../models/Subject");
const Task = require("../models/Task");
const Material = require("../models/Material");

const getStatistics = async (req, res) => {
  try {
    const owner = req.user._id;

    const [
      totalSubjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      totalMaterials,
      upcomingTasks,
    ] = await Promise.all([
      Subject.countDocuments({ owner }),
      Task.countDocuments({ owner }),
      Task.countDocuments({ owner, status: "completed" }),
      Task.countDocuments({ owner, status: "pending" }),
      Task.countDocuments({ owner, status: "in-progress" }),
      Material.countDocuments({ owner }),
      Task.find({
        owner,
        status: { $ne: "completed" },
        deadline: { $gte: new Date() },
      })
        .populate("subject", "name")
        .sort({ deadline: 1 })
        .limit(5),
    ]);

    const completionRate =
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    res.status(200).json({
      statistics: {
        totalSubjects,
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        totalMaterials,
        completionRate,
      },
      upcomingTasks,
    });
  } catch (error) {
    res.status(500).json({
      message: "Грешка при пресметување на статистиката.",
      error: error.message,
    });
  }
};

module.exports = { getStatistics };
