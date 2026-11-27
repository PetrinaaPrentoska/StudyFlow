const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Проверка дали корисникот е најавен
const protect = async (req, res, next) => {
  try {
    let token;

    // Проверка на Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "Немате дозвола. Потребна е најава.",
      });
    }

    // Проверка на токенот
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Пронаоѓање на корисникот
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        message: "Корисникот не постои.",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Неважечки или истечен токен.",
    });
  }
};

// Проверка дали корисникот е администратор
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    message: "Немате администраторски пристап.",
  });
};

module.exports = {
  protect,
  adminOnly,
};
