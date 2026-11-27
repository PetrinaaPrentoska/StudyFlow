const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/Middleware");
const { getBooks } = require("../controllers/openLibraryController");

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Пребарување книги преку Open Library
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Пребарување книги од Open Library
 *     tags: [Books]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         description: Наслов или автор на книгата
 *         example: JavaScript
 *     responses:
 *       200:
 *         description: Резултати од Open Library
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 books:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       title:
 *                         type: string
 *                       author:
 *                         type: string
 *                       year:
 *                         type: integer
 *                       cover:
 *                         type: string
 *                       key:
 *                         type: string
 *       401:
 *         description: Неовластен пристап
 *       502:
 *         description: Грешка при комуникација со Open Library
 */
router.get("/", protect, getBooks);

module.exports = router;
