const amqp = require("amqplib");
const notifier = require("../services/notifier");

async function startConsumer() {
  const conn = await amqp.connect("amqp://rabbitmq");
  const channel = await conn.createChannel();

  await channel.assertQueue("notifications");

  channel.consume("notifications", (msg) => {
    if (msg) {
      const event = JSON.parse(msg.content.toString());
      notifier.notify(event);
      channel.ack(msg);
    }
  });
}

module.exports = startConsumer;
