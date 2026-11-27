const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../../middleware/Middleware");

const {
  getAllUsers,
  deleteUser,
  getAdminStatistics,
} = require("../../controllers/admin/controllers");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Административни функционалности
 */

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Прикажување на сите корисници
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Листа на корисници
 *       401:
 *         description: Неовластен пристап
 *       403:
 *         description: Потребни се администраторски привилегии
 */
router.get("/users", protect, adminOnly, getAllUsers);

/**
 * @swagger
 * /api/admin/users/{id}:
 *   delete:
 *     summary: Бришење корисник
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID на корисникот
 *     responses:
 *       200:
 *         description: Корисникот е успешно избришан
 *       403:
 *         description: Нема администраторски пристап
 *       404:
 *         description: Корисникот не е пронајден
 */
router.delete("/users/:id", protect, adminOnly, deleteUser);

/**
 * @swagger
 * /api/admin/statistics:
 *   get:
 *     summary: Прикажување на статистиките на системот
 *     tags: [Admin]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Административни статистики
 *       403:
 *         description: Нема администраторски пристап
 */
router.get("/statistics", protect, adminOnly, getAdminStatistics);

module.exports = router;
