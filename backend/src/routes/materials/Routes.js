const express = require("express");
const router = express.Router();

const { protect } = require("../../middleware/Middleware");
const validateId = require("../../middleware/validateId");

const {
  createMaterial,
  getMaterials,
  updateMaterial,
  deleteMaterial,
} = require("../../controllers/materials/controllers");

/**
 * @swagger
 * tags:
 *   name: Materials
 *   description: Управување со материјали за учење
 */

/**
 * @swagger
 * /api/materials:
 *   post:
 *     summary: Додавање нов материјал
 *     tags: [Materials]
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
 *             properties:
 *               title:
 *                 type: string
 *                 example: Предавање 1
 *               description:
 *                 type: string
 *                 example: Основи на програмирање
 *               type:
 *                 type: string
 *                 enum: [pdf, presentation, link, note, book, other]
 *               url:
 *                 type: string
 *                 example: https://example.com/material.pdf
 *               fileName:
 *                 type: string
 *                 example: predavanje1.pdf
 *               subject:
 *                 type: string
 *                 example: 65a123456789abcdef123456
 *     responses:
 *       201:
 *         description: Материјалот е успешно додаден
 *       400:
 *         description: Невалидни податоци
 *       401:
 *         description: Неовластен пристап
 */
router.post("/", protect, createMaterial);

/**
 * @swagger
 * /api/materials:
 *   get:
 *     summary: Прикажување на материјалите
 *     tags: [Materials]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: subject
 *         schema:
 *           type: string
 *         description: Филтрирање според предмет
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *         description: Филтрирање според тип
 *     responses:
 *       200:
 *         description: Листа на материјали
 *       401:
 *         description: Неовластен пристап
 */
router.get("/", protect, getMaterials);

/**
 * @swagger
 * /api/materials/{id}:
 *   put:
 *     summary: Измена на материјал
 *     tags: [Materials]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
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
 *               type:
 *                 type: string
 *               url:
 *                 type: string
 *               fileName:
 *                 type: string
 *               subject:
 *                 type: string
 *     responses:
 *       200:
 *         description: Материјалот е успешно изменет
 *       404:
 *         description: Материјалот не е пронајден
 */
router.put("/:id", protect, validateId, updateMaterial);

/**
 * @swagger
 * /api/materials/{id}:
 *   delete:
 *     summary: Бришење материјал
 *     tags: [Materials]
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
 *         description: Материјалот е успешно избришан
 *       404:
 *         description: Материјалот не е пронајден
 */
router.delete("/:id", protect, validateId, deleteMaterial);

module.exports = router;
