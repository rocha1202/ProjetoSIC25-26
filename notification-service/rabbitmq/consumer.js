const amqp = require("amqplib");
const notifier = require("../services/notifier");

async function startConsumer() {
  while (true) {
    try {
      const conn = await amqp.connect("amqp://rabbitmq");
      const channel = await conn.createChannel();

      await channel.assertQueue("notifications");

      console.log("Notification consumer connected to RabbitMQ");

      channel.consume("notifications", (msg) => {
        if (msg) {
          const event = JSON.parse(msg.content.toString());
          notifier.notify(event);
          channel.ack(msg);
        }
      });

      return; // ligado com sucesso → sair do loop
    } catch (err) {
      console.log("RabbitMQ not ready, retrying consumer in 5s...");
      await new Promise((res) => setTimeout(res, 5000));
    }
  }
}

module.exports = startConsumer;
