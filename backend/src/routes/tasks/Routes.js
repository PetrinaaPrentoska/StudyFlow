const express = require("express");
const router = express.Router();

const { protect } = require("../../middleware/Middleware");
const validateId = require("../../middleware/validateId");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../../controllers/tasks/controllers");

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Управување со задачи и рокови
 */

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Креирање нова задача
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - subject
 *               - deadline
 *             properties:
 *               title:
 *                 type: string
 *                 example: Подготовка за испит
 *               description:
 *                 type: string
 *                 example: Повторување на материјалот
 *               subject:
 *                 type: string
 *                 example: 65a123456789abcdef123456
 *               type:
 *                 type: string
 *                 enum: [homework, exam, project, seminar, other]
 *               deadline:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-12-15T10:00:00.000Z"
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, completed]
 *     responses:
 *       201:
 *         description: Задачата е успешно креирана
 *       400:
 *         description: Невалидни податоци
 *       401:
 *         description: Неовластен пристап
 */
router.post("/", protect, createTask);

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Прикажување на задачите на корисникот
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Филтрирање според статус
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *         description: Филтрирање според приоритет
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *         description: Филтрирање според предмет
 *     responses:
 *       200:
 *         description: Листа на задачи
 *       401:
 *         description: Неовластен пристап
 */
router.get("/", protect, getTasks);

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Измена на задача
 *     tags: [Tasks]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID на задачата
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               subject:
 *                 type: string
 *               type:
 *                 type: string
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               priority:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Задачата е успешно изменета
 *       404:
 *         description: Задачата не е пронајдена
 */
router.put("/:id", protect, validateId, updateTask);

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Бришење задача
 *     tags: [Tasks]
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
 *         description: Задачата и поврзаните коментари се избришани
 *       404:
 *         description: Задачата не е пронајдена
 */
router.delete("/:id", protect, validateId, deleteTask);

module.exports = router;
