const express = require("express");
const router = express.Router();

const { protect } = require("../../middleware/Middleware");
const validateId = require("../../middleware/validateId");

const {
  createSubject,
  getSubjects,
  updateSubject,
  deleteSubject,
} = require("../../controllers/subjects/controllers");

/**
 * @swagger
 * tags:
 *   name: Subjects
 *   description: Управување со предмети
 */

/**
 * @swagger
 * /api/subjects:
 *   post:
 *     summary: Креирање нов предмет
 *     tags: [Subjects]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Вештачка интелигенција
 *               code:
 *                 type: string
 *                 example: CS301
 *               professor:
 *                 type: string
 *                 example: Иван Иванов
 *               semester:
 *                 type: string
 *                 example: Зимски
 *               ects:
 *                 type: number
 *                 example: 6
 *               year:
 *                 type: number
 *                 example: 3
 *               category:
 *                 type: string
 *                 example: Компјутерски науки
 *               description:
 *                 type: string
 *                 example: Основи на вештачка интелигенција
 *     responses:
 *       201:
 *         description: Предметот е успешно креиран
 *       401:
 *         description: Неовластен пристап
 */
router.post("/", protect, createSubject);

/**
 * @swagger
 * /api/subjects:
 *   get:
 *     summary: Прикажување на предметите на најавениот корисник
 *     tags: [Subjects]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Листа на предмети
 *       401:
 *         description: Неовластен пристап
 */
router.get("/", protect, getSubjects);

/**
 * @swagger
 * /api/subjects/{id}:
 *   put:
 *     summary: Измена на постоечки предмет
 *     tags: [Subjects]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID на предметот
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               code:
 *                 type: string
 *               professor:
 *                 type: string
 *               semester:
 *                 type: string
 *               ects:
 *                 type: number
 *               year:
 *                 type: number
 *               category:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Предметот е успешно изменет
 *       404:
 *         description: Предметот не е пронајден
 */
router.put("/:id", protect, validateId, updateSubject);

/**
 * @swagger
 * /api/subjects/{id}:
 *   delete:
 *     summary: Бришење предмет
 *     tags: [Subjects]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Предметот и поврзаните податоци се избришани
 *       404:
 *         description: Предметот не е пронајден
 */
router.delete("/:id", protect, validateId, deleteSubject);

module.exports = router;
