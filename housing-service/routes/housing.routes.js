const express = require("express");
const router = express.Router();
const housings = require("../data/housings");
const roles = require("../middleware/roles");
const reviewService = require("../services/review.service");

/* List approved housings */
router.get("/", (req, res) => {
  res.json(housings.filter(h => h.status === "APPROVED"));
});

/* Get housing details + reviews */
router.get("/:id", async (req, res) => {
  const housing = housings.find(h => h.id == req.params.id);
  if (!housing) return res.status(404).json({ error: "Not found" });

  const reviews = await reviewService.getReviews(housing.id);
  res.json({ ...housing, reviews });
});

/* Create housing */
router.post("/", roles(["AL"]), (req, res) => {
  const housing = {
    id: housings.length + 1,
    ...req.body,
    ownerId: req.user.id,
    status: "DRAFT"
  };
  housings.push(housing);
  res.status(201).json(housing);
});

/* Submit for approval */
router.post("/:id/submit", roles(["AL"]), (req, res) => {
  const housing = housings.find(h => h.id == req.params.id);
  housing.status = "PENDING";
  res.json(housing);
});

/* Approve */
router.post("/:id/approve", roles(["ADMIN"]), (req, res) => {
  const housing = housings.find(h => h.id == req.params.id);
  housing.status = "APPROVED";
  res.json(housing);
});

/* Reject */
router.post("/:id/reject", roles(["ADMIN"]), (req, res) => {
  const housing = housings.find(h => h.id == req.params.id);
  housing.status = "REJECTED";
  res.json(housing);
});

module.exports = router;
