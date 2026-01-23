const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const roles = require("../middleware/roles");
const ctrl = require("../controllers/activity.controller");

/**
 * @swagger
 * tags:
 *   name: Activities
 *   description: Activity management
 */

/**
 * @swagger
 * /api/activity/activities:
 *   get:
 *     summary: List approved activities
 *     tags: [Activities]
 *     responses:
 *       200:
 *         description: List of activities
 */
router.get("/activities", ctrl.getActivities);

/**
 * @swagger
 * /api/activity/activities/{id}:
 *   get:
 *     summary: Get activity details
 *     tags: [Activities]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Activity details
 */
router.get("/activities/:id", ctrl.getActivity);

/**
 * @swagger
 * /api/activity/activities:
 *   post:
 *     summary: Create a new activity
 *     tags: [Activities]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               date: { type: string }
 *               capacity: { type: number }
 *     responses:
 *       201:
 *         description: Activity created
 */
router.post("/activities", auth, roles("AT"), ctrl.createActivity);

/**
 * @swagger
 * /api/activity/activities/{id}/submit:
 *   post:
 *     summary: Submit activity for approval
 *     tags: [Activities]
 *     security:
 *       - bearerAuth: []
 */
router.post("/activities/:id/submit", auth, roles("AT"), ctrl.submitActivity);

/**
 * @swagger
 * /api/activity/activities/{id}/approve:
 *   post:
 *     summary: Approve activity
 *     tags: [Activities]
 *     security:
 *       - bearerAuth: []
 */
router.post("/activities/:id/approve", auth, roles("ADMIN"), ctrl.approveActivity);

module.exports = router;
