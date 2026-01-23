const express = require("express");
const router = express.Router();
const { sendEvent } = require("../rabbitmq/producer");

/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: Event receiver for RabbitMQ
 */

/**
 * @swagger
 * /events:
 *   post:
 *     summary: Recebe um evento HTTP e envia para RabbitMQ
 *     tags: [Notifications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *                 example: ACTIVITY_REGISTERED
 *               payload:
 *                 type: object
 *                 example:
 *                   userId: 12
 *                   activityId: 5
 *     responses:
 *       202:
 *         description: Evento recebido e enviado para RabbitMQ
 */
router.post("/events", async (req, res) => {
  await sendEvent(req.body);
  res.status(202).send();
});

module.exports = router;
