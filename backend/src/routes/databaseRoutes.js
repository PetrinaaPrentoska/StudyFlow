const express = require("express");
const router = express.Router();

const { resetDatabase } = require("../controllers/databaseController");

/**
 * @swagger
 * tags:
 *   name: Database
 *   description: Управување со тест базата на податоци
 */

/**
 * @swagger
 * /db:
 *   post:
 *     summary: Ресетирање на базата и внесување демо-податоци
 *     tags: [Database]
 *     description: |
 *       Бришење на постоечките податоци и креирање демо-корисници,
 *       предмети, задачи, материјали и коментари.
 *       Достапно само во развојна околина.
 *     responses:
 *       200:
 *         description: Базата е успешно ресетирана
 *       403:
 *         description: Функционалноста не е достапна во продукција
 */
router.post(
  "/",
  async (req, res, next) => {
    if (process.env.NODE_ENV === "production") {
      return res.status(403).json({
        message: "Оваа функционалност не е достапна во продукциска околина.",
      });
    }

    next();
  },
  resetDatabase,
);

module.exports = router;
