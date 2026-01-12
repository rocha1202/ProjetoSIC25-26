const express = require("express");
const startConsumer = require("./rabbitmq/consumer");
const { sendEvent } = require("./rabbitmq/producer");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ service: "Notification Service", status: "running" });
});

/* Endpoint para receber eventos HTTP */
app.post("/events", async (req, res) => {
  await sendEvent(req.body);
  res.status(202).send();
});

startConsumer();

app.listen(3005, () =>
  console.log("Notification Service running on port 3005")
);
