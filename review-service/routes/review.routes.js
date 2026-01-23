const express = require("express");
const router = express.Router();
const reviews = require("../data/reviews.js");
const roles = require("../middleware/role.js");
const notification = require("./notification.service.js");

/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Review management
 */

/**
 * @swagger
 * /reviews:
 *   post:
 *     summary: Create a new review
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               targetType:
 *                 type: string
 *                 example: HOUSING
 *               targetId:
 *                 type: integer
 *                 example: 101
 *               rating:
 *                 type: integer
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: "Excelente alojamento!"
 *     responses:
 *       201:
 *         description: Review created successfully
 */
router.post("/", roles(["STUDENT"]), async (req, res) => {
  const { targetType, targetId, rating, comment } = req.body;

  const review = {
    id: reviews.length + 1,
    targetType,
    targetId,
    rating,
    comment,
    userId: req.user.id,
    status: "ACTIVE"
  };

  reviews.push(review);
  await notification.send("REVIEW_CREATED", review);
  res.status(201).json(review);
});

/**
 * @swagger
 * /reviews/housing/{id}:
 *   get:
 *     summary: Get reviews for a housing
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of reviews
 */
router.get("/housing/:id", (req, res) => {
  res.json(
    reviews.filter(
      r => r.targetType === "HOUSING" && r.targetId == req.params.id
    )
  );
});

/**
 * @swagger
 * /reviews/activity/{id}:
 *   get:
 *     summary: Get reviews for an activity
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of reviews
 */
router.get("/activity/:id", (req, res) => {
  res.json(
    reviews.filter(
      r => r.targetType === "ACTIVITY" && r.targetId == req.params.id
    )
  );
});

/**
 * @swagger
 * /reviews/{id}:
 *   put:
 *     summary: Update a review
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Review updated
 */
router.put("/:id", roles(["STUDENT", "ADMIN"]), (req, res) => {
  const review = reviews.find(r => r.id == req.params.id);
  if (!review) return res.status(404).json({ error: "Not found" });

  if (review.userId !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden" });
  }

  Object.assign(review, req.body);
  res.json(review);
});

/**
 * @swagger
 * /reviews/{id}:
 *   delete:
 *     summary: Delete a review
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Review deleted
 */
router.delete("/:id", roles(["STUDENT", "ADMIN"]), async (req, res) => {
  const index = reviews.findIndex(r => r.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  const review = reviews[index];
  reviews.splice(index, 1);

  await notification.send("REVIEW_DELETED", review);
  res.status(204).send();
});

module.exports = router;
