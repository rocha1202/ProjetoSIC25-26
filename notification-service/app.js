const express = require("express");
const startConsumer = require("./rabbitmq/consumer");
const notificationRoutes = require("./routes/notification.routes");
const setupSwagger = require("./config/swagger");

const app = express();
app.use(express.json());

// Swagger
setupSwagger(app);

app.get("/", (req, res) => {
  res.json({ service: "Notification Service", status: "running" });
});

// Rotas
app.use("/", notificationRoutes);

// RabbitMQ consumer
startConsumer();

app.listen(3005, () =>
  console.log("Notification Service running on port 3005")
);
