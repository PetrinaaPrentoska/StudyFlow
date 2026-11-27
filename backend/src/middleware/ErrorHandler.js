const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  let message = err.message || "Настана неочекувана грешка.";

  // Невалиден MongoDB ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Невалиден идентификатор.";
  }

  // Дупликат вредност, на пример email
  if (err.code === 11000) {
    statusCode = 409;
    message = "Овој податок веќе постои.";
  }

  // Грешка при валидација на Mongoose
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" && {
      stack: err.stack,
    }),
  });
};

module.exports = errorHandler;
