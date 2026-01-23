const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const ctrl = require("../controllers/registration.controller");

/**
 * @swagger
 * tags:
 *   name: Registrations
 *   description: Activity registration management
 */

/**
 * @swagger
 * /api/activity/registrations:
 *   get:
 *     summary: Get my registrations
 *     tags: [Registrations]
 *     security:
 *       - bearerAuth: []
 */
router.get("/registrations", auth, ctrl.myRegistrations);

/**
 * @swagger
 * /api/activity/registrations:
 *   post:
 *     summary: Register in an activity
 *     tags: [Registrations]
 *     security:
 *       - bearerAuth: []
 */
router.post("/registrations", auth, ctrl.register);

/**
 * @swagger
 * /api/activity/registrations/{id}:
 *   delete:
 *     summary: Cancel registration
 *     tags: [Registrations]
 *     security:
 *       - bearerAuth: []
 */
router.delete("/registrations/:id", auth, ctrl.cancel);

module.exports = router;
