const express = require("express");
const app = express();

const housingRoutes = require("./routes/housing.routes");
const bookingRoutes = require("./routes/booking.routes");
const auth = require("./middleware/auth");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ service: "Housing Service", status: "running" });
});

app.use("/housing", auth, housingRoutes);
app.use("/bookings", auth, bookingRoutes);

app.listen(3002, () =>
  console.log("Housing Service running on port 3002")
);
