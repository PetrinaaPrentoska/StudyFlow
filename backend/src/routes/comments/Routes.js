const validateId = require("../../middleware/validateId");
const express = require("express");
const router = express.Router();

const { protect } = require("../../middleware/Middleware");

const {
  createComment,
  getComments,
  deleteComment,
} = require("../../controllers/comments/controllers");

/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Коментари поврзани со задачи
 */

/**
 * @swagger
 * /api/comments:
 *   post:
 *     summary: Додавање коментар на задача
 *     tags: [Comments]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - text
 *               - task
 *             properties:
 *               text:
 *                 type: string
 *                 example: Треба да го завршам овој дел до петок.
 *               task:
 *                 type: string
 *                 example: 65a123456789abcdef123456
 *     responses:
 *       201:
 *         description: Коментарот е успешно додаден
 *       400:
 *         description: Невалидни податоци
 *       401:
 *         description: Неовластен пристап
 */
router.post("/", protect, createComment);

/**
 * @swagger
 * /api/comments/{taskId}:
 *   get:
 *     summary: Прикажување на коментарите за одредена задача
 *     tags: [Comments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID на задачата
 *     responses:
 *       200:
 *         description: Листа на коментари
 *       404:
 *         description: Задачата не е пронајдена
 */
router.get("/:taskId", protect, getComments);

/**
 * @swagger
 * /api/comments/{id}:
 *   delete:
 *     summary: Бришење сопствен коментар
 *     tags: [Comments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID на коментарот
 *     responses:
 *       200:
 *         description: Коментарот е успешно избришан
 *       404:
 *         description: Коментарот не е пронајден
 */
router.delete("/:id", protect, validateId, deleteComment);

module.exports = router;
