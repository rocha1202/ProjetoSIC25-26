const express = require("express");
const router = express.Router();
const reviews = require("../data/reviews.js");
const roles = require("../middleware/role.js");
const notification = require("./notification.service.js");

/* Create review */
router.post("/", roles(["STUDENT"]), async (req, res) => {
  const { targetType, targetId, rating, comment } = req.body;

  const review = {
    id: reviews.length + 1,
    targetType, // HOUSING | ACTIVITY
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

/* Get reviews by housing */
router.get("/housing/:id", (req, res) => {
  res.json(
    reviews.filter(
      r => r.targetType === "HOUSING" && r.targetId == req.params.id
    )
  );
});

/* Get reviews by activity */
router.get("/activity/:id", (req, res) => {
  res.json(
    reviews.filter(
      r => r.targetType === "ACTIVITY" && r.targetId == req.params.id
    )
  );
});

/* Update review */
router.put("/:id", roles(["STUDENT", "ADMIN"]), (req, res) => {
  const review = reviews.find(r => r.id == req.params.id);
  if (!review) return res.status(404).json({ error: "Not found" });

  if (review.userId !== req.user.id && req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden" });
  }

  Object.assign(review, req.body);
  res.json(review);
});

/* Delete review */
router.delete("/:id", roles(["STUDENT", "ADMIN"]), async (req, res) => {
  const index = reviews.findIndex(r => r.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: "Not found" });

  const review = reviews[index];
  reviews.splice(index, 1);

  await notification.send("REVIEW_DELETED", review);
  res.status(204).send();
});

module.exports = router;
