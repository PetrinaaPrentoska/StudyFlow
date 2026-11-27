const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const path = require("path");
const Routes = require("./src/routes/Routes");
const subjetRoutes = require("./src/routes/subjects/subjectRoutes");
const taskRoutes = require("./src/routes/tasks/Routes");
const materialRoutes = require("./src/routes/materials/Routes");
const searchRoutes = require("./src/routes/searchRoutes");
const commentRoutes = require("./src/routes/comments/Routes");
const adminRoutes = require("./src/routes/admin/Routes");
const statisticsRoutes = require("./src/routes/statisticsRoutes");
const booksRoutes = require("./src/routes/booksRoutes");
const databaseRoutes = require("./src/routes/databaseRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./src/config/swagger");
const errorHandler = require("./src/middleware/ErrorHandler");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

dotenv.config();

const app = express();

// Достапност на статичките HTML, CSS и JavaScript датотеки
app.use(express.static(path.join(__dirname, "..", "part1")));

// Основни безбедносни поставки
app.use(helmet());

// Ограничување на бројот на барања за најава и регистрација
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    message: "Испратени се премногу барања. Обидете се повторно по 15 минути.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/auth", authLimiter);

// Middleware
// CORS конфигурација
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5000",
      "https://studyflow-frontend-1hwu.onrender.com",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Authentication routes
app.use("/api/auth", Routes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/materials", materialRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/statistics", statisticsRoutes);
app.use("/api/books", booksRoutes);

// Centralized Error Handler
app.use(errorHandler);

app.use("/db", databaseRoutes);

// Swagger API Documentation
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      persistAuthorization: true,
    },
    customSiteTitle: "StudyFlow API Documentation",
  }),
);

// Обработка на непостоечки рути
app.use((req, res, next) => {
  const error = new Error(`Рутата ${req.originalUrl} не постои.`);
  res.status(404);
  next(error);
});

app.use(errorHandler);

// Swagger JSON документација
app.get("/api/swagger.json", (req, res) => {
  res.json(swaggerSpec);
});

// Test API route
app.get("/api", (req, res) => {
  res.status(200).json({
    message: "StudyFlow REST API is running!",
    status: "success",
  });
});

// Home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "part1", "index.html"));
});

// Server port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB successfully!");

    app.listen(PORT, () => {
      console.log(`StudyFlow server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

startServer();
