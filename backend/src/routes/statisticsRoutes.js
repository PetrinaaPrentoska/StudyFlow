const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/Middleware");
const { getStatistics } = require("../controllers/statisticsController");

/**
 * @swagger
 * tags:
 *   name: Statistics
 *   description: Статистики и напредок на корисникот
 */

/**
 * @swagger
 * /api/statistics:
 *   get:
 *     summary: Преземање статистики за учењето
 *     tags: [Statistics]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Статистики за предмети, задачи и материјали
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalSubjects:
 *                   type: number
 *                   example: 5
 *                 totalTasks:
 *                   type: number
 *                   example: 12
 *                 completedTasks:
 *                   type: number
 *                   example: 7
 *                 pendingTasks:
 *                   type: number
 *                   example: 3
 *                 inProgressTasks:
 *                   type: number
 *                   example: 2
 *                 totalMaterials:
 *                   type: number
 *                   example: 8
 *                 completionRate:
 *                   type: number
 *                   example: 58.33
 *       401:
 *         description: Неовластен пристап
 */
router.get("/", protect, getStatistics);

module.exports = router;
