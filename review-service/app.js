const express = require("express");
const app = express();

const auth = require("./middleware/auth.js");
const reviewRoutes = require("./routes/review.routes.js");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ service: "Review Service", status: "running" });
});

app.use("/reviews", auth, reviewRoutes);

app.listen(3004, () =>
  console.log("Review Service running on port 3004")
);
