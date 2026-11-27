const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/Middleware");
const { searchAll } = require("../controllers/searchController");

/**
 * @swagger
 * tags:
 *   name: Search
 *   description: Пребарување низ StudyFlow
 */

/**
 * @swagger
 * /api/search:
 *   get:
 *     summary: Пребарување предмети, задачи и материјали
 *     tags: [Search]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         description: Текст за пребарување
 *         example: програмирање
 *     responses:
 *       200:
 *         description: Резултати од пребарувањето
 *       400:
 *         description: Не е внесен текст за пребарување
 *       401:
 *         description: Неовластен пристап
 */
router.get("/", protect, searchAll);

module.exports = router;
