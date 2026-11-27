const Material = require("../../models/Material");
const Subject = require("../../models/Subject");

// CREATE - Додавање материјал
const createMaterial = async (req, res) => {
  try {
    const { title, description, type, url, fileName, subject } = req.body;

    if (!title || !subject) {
      return res.status(400).json({
        message: "Насловот и предметот се задолжителни.",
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

    const material = await Material.create({
      title,
      description,
      type,
      url,
      fileName,
      subject,
      owner: req.user._id,
    });

    return res.status(201).json({
      message: "Материјалот е успешно додаден!",
      material,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при додавање материјал.",
      error: error.message,
    });
  }
};

// READ - Прикажување материјали
const getMaterials = async (req, res) => {
  try {
    const filter = {
      owner: req.user._id,
    };

    if (req.query.subject) {
      filter.subject = req.query.subject;
    }

    if (req.query.type) {
      filter.type = req.query.type;
    }

    const materials = await Material.find(filter)
      .populate("subject", "name code")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: materials.length,
      materials,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при прикажување материјали.",
    });
  }
};

// UPDATE - Уредување материјал
const updateMaterial = async (req, res) => {
  try {
    const material = await Material.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!material) {
      return res.status(404).json({
        message: "Материјалот не е пронајден.",
      });
    }

    const allowedFields = ["title", "description", "type", "url", "fileName"];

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

      material.subject = req.body.subject;
    }

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        material[field] = req.body[field];
      }
    });

    await material.save();

    return res.status(200).json({
      message: "Материјалот е успешно ажуриран!",
      material,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при ажурирање материјал.",
      error: error.message,
    });
  }
};

// DELETE - Бришење материјал
const deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!material) {
      return res.status(404).json({
        message: "Материјалот не е пронајден.",
      });
    }

    return res.status(200).json({
      message: "Материјалот е успешно избришан!",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Грешка при бришење материјал.",
    });
  }
};

module.exports = {
  createMaterial,
  getMaterials,
  updateMaterial,
  deleteMaterial,
};
