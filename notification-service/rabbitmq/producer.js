const amqp = require("amqplib");

let channel;

async function connect() {
  while (true) {
    try {
      const conn = await amqp.connect("amqp://rabbitmq");
      channel = await conn.createChannel();
      await channel.assertQueue("notifications");

      console.log("Notification producer connected to RabbitMQ");
      return;
    } catch (err) {
      console.log("RabbitMQ not ready, retrying producer in 5s...");
      await new Promise((res) => setTimeout(res, 5000));
    }
  }
}

async function sendEvent(event) {
  if (!channel) await connect();
  channel.sendToQueue("notifications", Buffer.from(JSON.stringify(event)));
}

module.exports = { sendEvent };
