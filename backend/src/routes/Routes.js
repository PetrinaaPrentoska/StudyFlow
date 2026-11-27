const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/controller");

const { protect } = require("../middleware/Middleware");

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Регистрација, најава и кориснички профил
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Регистрација на нов корисник
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Marko
 *               lastName:
 *                 type: string
 *                 example: Krstev
 *               email:
 *                 type: string
 *                 example: marko@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       201:
 *         description: Корисникот е успешно регистриран
 *       400:
 *         description: Невалидни податоци
 *       409:
 *         description: Корисникот веќе постои
 */
router.post("/register", registerUser);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Најава на корисник
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: marko@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Успешна најава
 *       401:
 *         description: Неточни податоци за најава
 */
router.post("/login", loginUser);

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: Прикажување на профилот на најавениот корисник
 *     tags: [Authentication]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Успешно преземен профил
 *       401:
 *         description: Неовластен пристап
 */
router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Успешно пристапивте до вашиот профил!",
    user: req.user,
  });
});

module.exports = router;
