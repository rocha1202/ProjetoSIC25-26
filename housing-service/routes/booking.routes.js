const express = require("express");
const router = express.Router();
const bookings = require("../data/bookings");
const housings = require("../data/housings");
const roles = require("../middleware/roles");
const notification = require("../services/notification.service");

/* Create booking */
router.post("/", roles(["STUDENT"]), async (req, res) => {
  const booking = {
    id: bookings.length + 1,
    userId: req.user.id,
    ...req.body
  };

  bookings.push(booking);
  await notification.send("BOOKING_CREATED", booking);
  res.status(201).json(booking);
});

/* User bookings */
router.get("/user", roles(["STUDENT"]), (req, res) => {
  res.json(bookings.filter(b => b.userId === req.user.id));
});

/* Cancel booking */
router.delete("/:id", roles(["STUDENT"]), (req, res) => {
  const index = bookings.findIndex(b => b.id == req.params.id);
  bookings.splice(index, 1);
  res.status(204).send();
});

/* Admin view */
router.get("/", roles(["ADMIN"]), (req, res) => {
  res.json(bookings);
});

module.exports = router;
